const LOCALIZED_EMOJI_LOCALES = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    english: 'Inglés',
    download: 'Descargar y copiar',
    symbol: 'Símbolo',
    category: 'Categoría',
    catalogTitle: count => `${count} emojis en el catálogo`,
    catalogSub: 'Apple, Google y Microsoft. Busca en español.',
    openCatalog: 'Abrir el catálogo',
    faqTitle: 'Preguntas frecuentes',
    faq: (name, char, formats) => [
      {
        q: `¿Cómo copio el emoji «${name}»?`,
        a: `Pulsa «Copiar emoji» y pega ${char} en tu mensaje o documento.`,
      },
      {
        q: `¿Qué versiones del emoji «${name}» puedo descargar?`,
        a: `Puedes descargar ${formats} gratis y sin registrarte.`,
      },
    ],
  },
  'pt-br': {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    english: 'Inglês',
    download: 'Baixar e copiar',
    symbol: 'Símbolo',
    category: 'Categoria',
    catalogTitle: count => `${count} emojis no catálogo`,
    catalogSub: 'Apple, Google e Microsoft. Busque em português.',
    openCatalog: 'Abrir o catálogo',
    faqTitle: 'Perguntas frequentes',
    faq: (name, char, formats) => [
      {
        q: `Como copiar o emoji “${name}”?`,
        a: `Clique em “Copiar emoji” e cole ${char} na sua mensagem ou no seu documento.`,
      },
      {
        q: `Quais versões do emoji “${name}” posso baixar?`,
        a: `Você pode baixar ${formats} gratuitamente e sem cadastro.`,
      },
    ],
  },
};

module.exports = { LOCALIZED_EMOJI_LOCALES };
