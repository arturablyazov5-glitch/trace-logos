/* Legacy downloads use the shared checkout. Inactive products remain unavailable. */
(function () {
  'use strict';

  var PAYWALL_DECOY_STORY_BEFORE_LINK =
    'Драсте. Ты чего сюда залез? Висит же замочек)) Это не случайность — сюда специально не кладут настоящий код, иначе замок был бы просто декором. Разглядывать через блюр тоже можно, но это уже спорт не из олимпийской программы. А если так так сильно хочется — тыкни на кнопку выше и получи скрипт.\n\n' +
    'Вообще на самом деле скрипт огонь. Помогает в работе мне каждый день. Тебе я уверен тоже спасет часы жизни и нервов. Та и цена совсем символическая. 100 рублей всего то. Жалко что-ли) Так еще ты сможешь сам доработать его под свои задачи. Круто же? Не используются какие-то супер сложные механики, весь код легко читаемый — разберется любой. Скачай и пользуйся сколько хочешь без интернета.\n\n' +
    'Все, давай. Обнял, приподнял. ';

  const copy = {
    ru: ['Купить за', 'Пока недоступно', 'Копировать', 'Скачать'],
    en: ['Buy for', 'Unavailable for now', 'Copy', 'Download'],
    es: ['Comprar por', 'No disponible por ahora', 'Copiar', 'Descargar'],
    'pt-br': ['Comprar por', 'Indisponível no momento', 'Copiar', 'Baixar'],
  };
  const labels = copy[document.documentElement.lang.toLowerCase()] || copy.ru;
  const registry = fetch('/products.json').then(r => {
    if (!r.ok) throw Error('Product registry unavailable');
    return r.json();
  }).catch(() => ({ products: [] }));

  function icon(name) {
    const i = document.createElement('i');
    i.dataset.lucide = name;
    i.setAttribute('aria-hidden', 'true');
    i.style.cssText = 'width:13px;height:13px;stroke-width:2';
    return i;
  }

  function productFor(key, data) {
    const id = typeof APP_CONFIG !== 'undefined' && APP_CONFIG.LEGACY_PRODUCTS?.[key];
    return data.products?.find(p => p.id === id && p.active !== false
      && Number.isFinite(p.fixedAmount) && p.fixedAmount > 0);
  }

  function checkoutButton(product, className, label, iconName) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    if (product) button.dataset.pwyw = product.id;
    else button.disabled = true;
    if (iconName) button.append(icon(iconName));
    button.append(document.createTextNode(product ? label || `${labels[0]} ${product.fixedAmount} ₽` : labels[1]));
    return button;
  }

  function initPaywallDecoyPres(data) {
    document.querySelectorAll('pre[data-paywall-decoy-pre]:not([data-paywall-decoy-done])').forEach(el => {
      const product = productFor(el.dataset.paywallDecoyConfig, data);
      el.dataset.paywallDecoyDone = '1';
      el.setAttribute('aria-hidden', 'true');
      el.textContent = PAYWALL_DECOY_STORY_BEFORE_LINK;
    });
  }

  function initPaywallToolbars(data) {
    document.querySelectorAll('[data-paywall-toolbar]:not([data-paywall-toolbar-done])').forEach(el => {
      const product = productFor(el.dataset.paywallConfig, data);
      el.dataset.paywallToolbarDone = '1';
      el.replaceChildren();
      el.append(checkoutButton(product, 'btn btn-ghost', labels[2], 'copy'));
      const primary = checkoutButton(product, 'btn btn-primary', labels[3], 'download');
      if (el.dataset.paywallPrimary === 'disabled') primary.disabled = true;
      el.append(primary);
    });
  }

  function initPaywallBlocks(data) {
    document.querySelectorAll('[data-paywall]:not([data-paywall-rendered])').forEach(el => {
      const product = productFor(el.dataset.paywallConfig, data);
      el.dataset.paywallRendered = '1';
      const overlay = document.createElement('div');
      overlay.className = 'paywall-overlay';
      overlay.style.display = 'flex';
      if (/^[a-zA-Z][\w-]*$/.test(el.dataset.paywallSectionId || '')) overlay.id = el.dataset.paywallSectionId;
      overlay.append(icon('lock'));
      const button = checkoutButton(product, 'btn btn-primary paywall-cta');
      if (/^[a-zA-Z][\w-]*$/.test(el.dataset.paywallCtaId || '')) button.id = el.dataset.paywallCtaId;
      overlay.append(button);
      el.replaceWith(overlay);
    });
  }

  async function bootPaywall() {
    const data = await registry;
    initPaywallDecoyPres(data);
    initPaywallToolbars(data);
    initPaywallBlocks(data);
    window.lucide?.createIcons?.();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootPaywall, { once: true });
  else bootPaywall();
})();
