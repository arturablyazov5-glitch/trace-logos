const plans = require('../../mcp/plans.json');

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function pricing(copy, providers = null) {
  const cards = Object.entries(plans).map(([theme, { name, price, previousPrice, limit }], tier) => {
    const features = [copy.pricingLimit.replace('{limit}', new Intl.NumberFormat(copy.pricingLocale).format(limit))];
    if (tier > 0) features.push(copy.pricingIncludes[tier - 1]);
    features.push(...copy.pricingFeatures[tier]);
    const items = features.map((feature, index) => {
      const [label, details] = Array.isArray(feature) ? feature : [feature];
      const id = `mcp-plan-tip-${theme}-${index}`;
      const help = details ? `<span class="mcp-plan-help"><button type="button" aria-label="${escape(label)}" aria-describedby="${id}">?</button><span id="${id}" role="tooltip">${escape(details)}</span></span>` : '';
      return `<li><span>${escape(label)}</span>${help}</li>`;
    }).join('');
    const action = providers === null ? '' : tier === 0
      ? `<a class="mcp-plan-action" href="#connect">${escape(copy.pricingConnect)}${providers}</a>`
      : `<a class="mcp-plan-action" href="/mcp/account/?plan=${theme}">${escape(copy.pricingChoose)} ${name}</a>`;
    const card = `<article class="mcp-plan mcp-plan-${theme}">
      <h3>${name}</h3>
      <p class="mcp-plan-price">${previousPrice ? `<s><span data-mcp-count="${previousPrice}" style="min-width:${String(previousPrice).length}ch">${previousPrice}</span> ₽</s>` : ''}<strong><span data-mcp-count="${price}" style="min-width:${String(price).length}ch">${price}</span> ₽</strong><span>${escape(copy.pricingPeriod)}</span></p>
      <p class="mcp-plan-description">${escape(copy.pricingDescriptions[tier])}</p>
      <ul class="mcp-plan-features">${items}</ul>
      ${action}
    </article>`;
    return providers === null ? `<template id="checkout-${theme}">${card}</template>` : card;
  }).join('');
  return providers === null ? `<script type="application/json" id="mcp-plan-data">${JSON.stringify(plans)}</script>${cards}` : `<div class="mcp-plans">${cards}</div>`;
}

module.exports = { pricing, escape };
