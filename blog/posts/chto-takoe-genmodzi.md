---
title: Что такое Genmoji — эмодзи, которые генерирует нейросеть
title_en: What Are Genmoji — the AI-Generated Emoji Explained
description: Genmoji в iPhone простыми словами: как создать свой эмодзи по описанию, на каких устройствах работает, что видят собеседники на Android и чем это отличается от обычных эмодзи
description_en: Genmoji on iPhone explained: how to create an emoji from a description, which devices support it, what Android users see, and how it differs from real emoji.
date: 2026-07-22
slug: chto-takoe-genmodzi
tags: Эмодзи, Apple, Нейросети
tags_en: Emoji, Apple, AI
---

Полвека эмодзи были «закрытым клубом»: новые символы утверждает консорциум Юникод, процесс занимает годы, а хотелки вроде «капибара в шляпе» не пройдут никогда. В 2024 году [Apple](../../logos/tech/apple/) сломала эту монополию: функция **Genmoji** генерирует персональный эмодзи по текстовому описанию прямо на телефоне. Разбираем, как это работает, в чём подвох совместимости и что Genmoji значат для будущего эмодзи вообще.

:::note Коротко
**Genmoji** — функция Apple Intelligence (iOS 18.2+): описываете картинку словами («динозавр на скейте», «смеющийся авокадо») — нейросеть на устройстве генерирует эмодзи‑подобную картинку в стиле фирменных эмодзи Apple. Технически это **не эмодзи, а стикер‑изображение**: в Юникод он не входит, на старых устройствах и Android приходит картинкой, а не символом. Требуются совместимые устройства (iPhone 15 Pro и новее).
:::

## Как создать Genmoji

1. Откройте клавиатуру эмодзи в любом поле ввода (Сообщения, заметки и т. д.) на iPhone с iOS 18.2+ и включённым Apple Intelligence.
2. В строке поиска эмодзи наберите описание — например, «кот в костюме космонавта» — и нажмите «Создать Genmoji».
3. Нейросеть предложит несколько вариантов; листайте и выбирайте. Можно уточнять описание — «рыжий кот», «улыбается».
4. Genmoji можно строить и на основе фото людей из вашей галереи — получится персонаж «в стиле эмодзи», похожий на конкретного человека (эта механика — родственник Memoji).
5. Готовый Genmoji вставляется в текст, работает как реакция-«тапбэк» и сохраняется в разделе стикеров — та же логика, что у стикеров Telegram.

Генерация происходит на устройстве (on‑device), без отправки описаний в облако — поэтому и список поддерживаемых устройств ограничен «прошками» и новее: нейросети нужна производительность.

## Главный подвох: это не эмодзи

Настоящий эмодзи — это **символ Юникода**: у 😊 есть код, одинаковый на всех устройствах планеты, а картинку каждый вендор рисует свою — [как это устроено](../pochemu-emodzi-otobrazhayutsya-po-raznomu/), мы объясняли отдельно. Genmoji в Юникоде нет и не будет — это изображение, которое Apple упаковывает в текст особым способом:

| | Обычный эмодзи | Genmoji |
| --- | --- | --- |
| Что это технически | символ Юникода | сгенерированная картинка |
| На новых iPhone | символ в строке | «как эмодзи» в строке |
| На старых iPhone/Mac | символ | картинка или текст с вложением |
| На Android/Windows | символ (своя отрисовка) | обычное изображение‑вложение |
| В поиске, копировании | полноценный текст | изображение |

Практическое следствие: в переписке iPhone ↔iPhone (на свежих версиях) Genmoji выглядит волшебно — встраивается в строку как настоящий эмодзи. В смешанных чатах он приходит собеседникам **картинкой**: не в строке, а отдельным вложением. Для личных чатов это мелочь, а вот [этикет деловой переписки](../emodzi-v-delovoj-perepiske/) — повод не злоупотреблять.

## Зачем это Apple и что это меняет

Genmoji — часть большой стратегии Apple Intelligence, но у него есть и отдельный смысл для мира эмодзи. Полвека выразительность переписки ограничивал комитет: тысячи людей просили эмодзи капибары годами. Генерация снимает ограничение полностью — любой каприз за секунды. Это две философии:

- **Юникод** — общий язык: медленный, зато 😊 понимают все устройства мира одинаково (насколько «одинаково» — [отдельный разговор](../pochemu-emodzi-otobrazhayutsya-po-raznomu/)).
- **Генерация** — личная речь: мгновенная и безграничная, но существующая только внутри одной экосистемы.

Скорее всего, они разделят роли: базовые эмоции останутся за стандартом (никто не будет генерировать «лайк»), а длинный хвост ситуативных картинок заберут генераторы — как это уже произошло со стикерами.

## Ограничения и правила

- **Контент‑фильтры.** Genmoji отказывается генерировать насилие, известных людей и защищённых персонажей — та же логика запретов, что у заявок в Юникод: никаких брендов и конкретных лиц (кроме людей из вашей галереи с их «согласия» через Memoji‑механику).
- **Стиль фиксирован.** Все Genmoji рисуются «под Apple‑эмодзи» — глянцевые, объёмные, на прозрачном фоне. Сгенерировать «в стиле Google» нельзя; сравнить фирменные стили вендоров можно в нашем [каталоге](../../emoji/).
- **Права.** Сгенерированные картинки — для личного общения; использовать их как логотип или коммерческий стикерпак не стоит и юридически мутно — [как нейросети рисуют логотипы и что с правами](../logotip-nejrosetyu/), мы разбирали отдельно.

:::tip Аналоги вне Apple
Идея быстро расходится по индустрии: собственные генераторы эмодзи‑стикеров появились в клавиатурах и мессенджерах на Android, а кастомные эмодзи в Telegram закрывали ту же потребность ещё раньше — правда, требуя готовую картинку вместо текстового описания. Если нужен «свой эмодзи» для бренда или канала — путь через Telegram остаётся самым практичным.
:::

## Итог

Genmoji — самое большое изменение в мире эмодзи со времён их попадания в Юникод: выразительность перестала зависеть от комитета. Но фундамент не отменён: универсальным языком остаются стандартные эмодзи — их 1900+ штук, у каждого свои [значения](../znachenie-populyarnyh-emodzi/) и своя история, и все они, с картинками Apple и Google, собраны в нашем [каталоге эмодзи](../../emoji/).

---EN---

Genmoji creates a custom, emoji-sized image from a description in Apple Intelligence. You might ask for a cat in a spacesuit or start with a person from your photo library. An ordinary emoji such as 😊 travels as a standardized Unicode character. A Genmoji travels as an image that compatible apps can display inline with text.

## How to create a Genmoji

1. Open the emoji keyboard in a supported app such as Messages on an iPhone with Apple Intelligence turned on.
2. Tap the Genmoji button and describe the image you want, for example “a cat in a spacesuit.”
3. Swipe through the results and tap Add when you find one you like.

Check the device, software, language and region requirements in [Apple Support](https://support.apple.com/en-us/121115). Apple’s [iPhone guide](https://support.apple.com/guide/iphone/create-your-own-emoji-with-genmoji-iph4e76f5667/27/ios/27) shows the creation steps.

## How Genmoji displays in other apps

With Unicode emoji, each platform draws the same character in its own style. A Genmoji has its own artwork, so the receiving app needs to handle that image. Supporting apps can place it inline. Other apps may show it as an image, display its description or omit it, depending on how they handle the message. Apple explains these fallback options in [its guide for app developers](https://developer.apple.com/videos/play/wwdc2024/10220/).

## Why Apple did it and what it changes

Genmoji is part of the larger Apple Intelligence strategy, but it carries its own meaning for the emoji world. For half a century expressiveness was capped by a committee: thousands of people petitioned for a capybara emoji for years. Generation removes the cap entirely — any whim in seconds. Two philosophies:

- **Unicode** — the common language: slow, but 😊 is understood by every device on Earth identically (how "identically" is [its own conversation](../pochemu-emodzi-otobrazhayutsya-po-raznomu/)).
- **Generation** — personal speech: instant and boundless, but existing inside one ecosystem only.

Most likely they'll split roles: base emotions stay with the standard (nobody will generate a "thumbs up"), while the long tail of situational pictures goes to generators — as already happened with stickers.

## Limits and rules

- **Content filters.** Genmoji refuses violence, famous people and protected characters — the same ban logic as Unicode proposals: no brands, no specific persons (except people from your own library via the Memoji mechanic).
- **The style is fixed.** All Genmoji render "Apple-emoji style" — glossy, dimensional, transparent background. You can't generate "Google style"; compare vendor styles in our [catalog](../../emoji/).
- **Rights.** Generated images are for personal communication; using them as a logo or a commercial sticker pack is unwise and legally murky — we cover [how AI draws logos and where the rights stand](../logotip-nejrosetyu/) separately.

:::tip Non-Apple counterparts
The idea is spreading fast: emoji-sticker generators appeared in Android keyboards and messengers, and Telegram's custom emoji served the same need even earlier — though requiring a ready image instead of a text prompt. If you need "your own emoji" for a brand or channel, the Telegram route remains the most practical.
:::

## The takeaway

Genmoji is the biggest change in the emoji world since they entered Unicode: expressiveness no longer depends on a committee. But the foundation stands: the universal language is still the standard emoji — 1,900+ of them, each with its [meanings](../znachenie-populyarnyh-emodzi/) and history, all collected with Apple and Google artwork in our [emoji catalog](../../emoji/).
