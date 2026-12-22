---
title: Как скачать логотип с любого сайта в SVG или PNG
title_en: How to Download a Logo from Any Website as an SVG or PNG
description: Вставьте адрес сайта в Trace Logos, выберите знак или полную версию и скачайте SVG или PNG. Пример с Авиасейлс и четыре способа найти файл вручную.
description_en: Paste a URL into Trace Logos, choose the icon or full logo and download an SVG or PNG. Follow the Aviasales example or try four manual methods.
date: 2026-06-21
updated: 2026-12-22
slug: kak-skachat-logotip-s-sajta
tags: Логотипы, Инструкции, Инструменты
tags_en: Logos, How-to, Tools
---

Чтобы скачать логотип с сайта, откройте [«Логотип по ссылке» в Trace Logos](../../tools/logo-finder/), вставьте адрес страницы и нажмите «Найти логотип». Под нужной версией выберите «Скачать SVG» или «Скачать PNG». Поиск бесплатный, регистрироваться не нужно.

## Способ 1. Найти логотип по ссылке в Trace Logos

Допустим, вы готовите слайд о расходах на командировки. Рядом с суммой за авиабилеты нужен маленький значок, а на обложке отчёта читатели должны увидеть название сервиса. У [Авиасейлс](../../logos/travel/aviasales/) есть обе версии. Чтобы получить их за один поиск, достаточно знать адрес сайта.

1. **Введите адрес.** Скопируйте его из адресной строки браузера или наберите `aviasales.ru`. Можно опустить `https://`. Чтобы повторить пример, нажмите на название сервиса под строкой поиска. Поиск запустится сразу.
2. **Выберите версию.** В карточке «Знак» вы увидите белый билет на синем квадрате. Это вариант для строки с расходами. В карточке «Полная версия» рядом с синим билетом стоит название. Для обложки скачайте эту версию.
3. **Проверьте фон.** Над карточками нажмите «Тёмный фон». На тёмном поле видны белые детали и края изображения. Чтобы вернуться, нажмите «Светлый фон». Если под логотипом есть миниатюры, переключайте их и сравнивайте варианты на том фоне, который будет в отчёте.
4. **Сохраните файл.** Нажмите «Скачать PNG», чтобы добавить картинку на слайд. Если будете менять размер логотипа в макете, выберите «Скачать SVG», когда эта кнопка доступна. Кнопки в каждой карточке относятся к выбранному в ней варианту.

![Результат поиска по адресу aviasales.ru. Слева знак, справа полная версия с названием. У каждой версии свои кнопки скачивания.](/assets/blog/logo-finder/ru.webp)

### Как вставить логотип в макет без скачивания

В карточке с векторной версией нажмите «Скопировать SVG». Откройте макет в [Figma](../../logos/design/figma/), щёлкните по свободному месту на холсте и нажмите Ctrl+V или ⌘V на Mac. Если курсор остался в текстовом слое, вместо рисунка вы можете получить строки кода. Отмените вставку, выйдите из режима редактирования текста и вставьте ещё раз.

Если макет собирает коллега, отправьте ему файл. Если рядом есть «Скопировать ссылку», можно отправить и ссылку на выбранный вариант. Чтобы сохранить именно ту версию, которую согласовали для отчёта, положите скачанный файл в папку проекта.

### Почему в карточке 141 × 26, а в файле 2048 × 378

В примере выше размеры 141 × 26 указаны для исходного SVG с названием. Билет и буквы в нём нарисованы контурами. Когда вы растягиваете такой логотип на всю ширину слайда, программа заново рисует контуры в нужном размере.

При скачивании PNG из SVG сервис создаёт изображение с длинной стороной 2048 пикселей и сохраняет пропорции. Мы скачали полную версию из примера и получили файл 2048 × 378 пикселей. По этим размерам уже можно судить, хватит ли картинки для конкретного места на слайде.

Если на сайте нашлась только маленькая картинка PNG, повторное сохранение в том же формате не добавит ей деталей. Для крупного размещения поищите другую версию. Разницу между форматами можно проверить на [образцах SVG и PNG](../../tools/logo-finder/#lf-which).

## Как Trace Logos находит логотип по адресу сайта

Сначала [Trace Logos](../../tools/logo-finder/) проверяет адрес в своём каталоге. При этом учитывает и домен, и путь к странице. Например, по адресу `yandex.ru` можно найти [Яндекс](../../logos/search/yandex/), а по `yandex.ru/pogoda/ru` — [Яндекс Погоду](../../logos/reviews/yandexweather/). Если вам нужен логотип отдельного продукта, скопируйте ссылку с его страницы. По адресу главной страницы сервис может вернуть общий логотип компании.

Если из каталога удалось загрузить обе версии, сервис показывает их сразу. В нашем примере под обеими картинками стоит пометка «Из каталога Trace Logos». Для такого результата сервису даже не пришлось загружать страницу сервиса бронирования.

Когда готовой пары нет, сервис запрашивает открытую страницу. Он ищет изображения и встроенные SVG в шапке, смотрит, куда ведёт ссылка с картинки, проверяет иконки сайта и данные, которые компания указала в коде страницы. Например, у логотипа в шапке ссылка часто ведёт на главную. У соседнего значка корзины она ведёт к заказу. Это помогает отличить один от другого.

Иногда изображение появляется только после загрузки страницы. Тогда сервис может открыть её в браузере и проверить видимые элементы шапки. Так он находит и рисунки, которые сайт задаёт через стили. Если полной версии по‑прежнему нет, он может проверить ссылку на бренд‑кит. Если одна версия уже нашлась на сайте, сервис может добавить недостающую из каталога. У каждой картинки будет своя подпись с источником.

**Сколько времени занимает поиск?** Готовые файлы из каталога можно получить за несколько секунд. Если сервису приходится загружать страницы, время зависит от скорости ответа сайта. Поиск может занять больше трёх секунд.

### Что означают подписи под логотипом

- **«Файл с сайта».** Сервис нашёл отдельную картинку. Сравните её с логотипом в шапке, особенно если на странице есть список партнёров.
- **«Из кода страницы».** Разработчик мог вставить рисунок прямо в HTML. У такого SVG бывает кнопка скачивания в результатах поиска, хотя в контекстном меню сайта нет пункта «Сохранить изображение».
- **«Из двух частей».** Знак и название хранились отдельно. Сервис собрал их вместе. Сверьте шрифт, расстояние между частями и положение надписи с оригиналом в шапке.
- **«Иконка сайта».** Это может быть картинка, которую вы видите на вкладке браузера. По ней удобно узнать сайт, но в ней часто нет названия компании.

## Что делать, если нашёлся только знак или чужой логотип

Сначала откройте ту же ссылку в окне без авторизации. Если вы видите форму входа, у сервиса тоже может не быть доступа к странице с нужным логотипом. Попробуйте публичную страницу продукта, раздел «О компании» или страницу с контактами. Не отправляйте ссылки для входа в личный кабинет.

Если результат похож на логотип партнёра, сравните адрес над карточками с тем, который вы ввели. Стрелка между доменами показывает, куда сайт перенаправил запрос. Вернитесь на страницу нужного бренда и проверьте, остался ли её адрес в строке браузера после загрузки.

Под ошибочным результатом нажмите «Логотип распознался неверно?». Команда получит адрес для проверки. Если файл нужен прямо сейчас, попробуйте поиск по названию.

## Способ 2. Найти нужную версию в каталоге по названию

Откройте [каталог логотипов](../../logos/) и введите название продукта. Это выручает, когда несколько сервисов используют один домен или когда у вас есть только список партнёров из письма.

Откройте карточку бренда и сравните варианты. Для списка с подписями подойдут отдельные знаки. Если названий под картинками нет, выбирайте полные версии. Так читатель увидит, кому принадлежит каждый знак, даже если встретил его впервые.

Для отчёта иногда нужна особая версия, например белая надпись на тёмно‑синей обложке. Прежде чем перекрашивать файл, проверьте, как сама компания оформляет логотип на тёмном фоне.

## Способ 3. Скачать официальный вариант из пресс‑кита

Внизу сайта компании поищите ссылки «Для прессы», «Брендбук», «Медиа» или «Brand assets». В этом разделе могут лежать архив с файлами и инструкция по их применению. Если у компании несколько продуктов, проверьте название папки внутри архива.

В одном комплекте часто встречаются файлы с похожими названиями. Слова `horizontal` и `vertical` подсказывают, как расположены знак и надпись. Пометка `mono` обычно обозначает одноцветный вариант. Откройте файл и сравните его с примером из руководства. У белого логотипа на белой странице просмотрщика видимых деталей может совсем не оказаться.

Если партнёр прислал свой комплект для проекта, уточните у него, какой вариант поставить на обложку. Так вы заодно сможете согласовать отступы и фон. Когда задача состоит в том, чтобы повторить конкретную версию с сайта, можно сохранить её прямо со страницы.

## Способ 4. Сохранить изображение через меню браузера

Щёлкните по логотипу правой кнопкой мыши и выберите «Открыть изображение в новой вкладке». На телефоне удерживайте палец на картинке до появления меню. Названия команд зависят от браузера.

Посмотрите, что открылось в новой вкладке. Если там виден весь логотип, сохраните изображение. Если остался только знак, название могло быть обычным текстом рядом с ним. А если браузер предлагает лишь открыть ссылку, вы попали на область, которая ведёт на главную. Узнать, из чего состоит логотип внутри неё, поможет код страницы.

## Способ 5. Найти исходный SVG или PNG в коде страницы

В [Chrome](../../logos/search/chrome/) щёлкните по логотипу правой кнопкой и выберите «Просмотреть код» (Inspect). На вкладке Elements браузер выделит элемент под указателем. Если выделилась ссылка `<a>`, раскройте её и посмотрите, что внутри.

**Видите тег `<img>`.** Наведите указатель на адрес в `src` и проверьте картинку. У одного изображения может быть несколько размеров в `srcset`. Чтобы увидеть, какой файл браузер загрузил для вашего экрана, откройте вкладку Network, выберите фильтр Img и перезагрузите страницу. Ищите нужное изображение по миниатюре на вкладке Preview. [Справка по фильтрам Network](https://developer.chrome.com/docs/devtools/network/reference/#filter-by-type).

**Видите тег `<svg>`.** Выделите весь элемент от открывающего тега до `</svg>`. В контекстном меню выберите Copy → Copy element. Вставьте код в текстовый редактор и сохраните его в обычном текстовом файле с расширением `.svg`. Проверьте, что у корневого тега есть атрибут `xmlns="http://www.w3.org/2000/svg"`. Откройте файл в отдельной вкладке.

**Файл открылся пустым.** Проверьте, есть ли внутри `<use href="#logo">`. Такая запись ссылается на фигуру, которая может остаться на исходной странице. Найдите `id="logo"` в Elements. Если внутри лежит сложный набор фигур, масок и стилей, для отчёта проще запросить самостоятельный SVG у компании. Как устроены ссылки внутри SVG.

**Внутри ссылки нет картинки.** На панели Styles проверьте свойства `background-image` и `mask-image`. Если в них есть `url(...)`, откройте указанный файл. Маска может содержать только силуэт. Цвет в этом случае задаёт сама страница.

## Как проверить логотип перед отправкой

Вставьте файл в отчёт на то место, где его увидит читатель. Уменьшите слайд до размера экрана и проверьте, читается ли название. Если мелкие буквы сливаются, выделите логотипу больше места или поставьте рядом со знаком текстовую подпись.

Затем смените фон слайда. Если за знаком остался белый прямоугольник, он может быть частью самого файла. Смена фона в окне поиска влияет только на просмотр. Найдите версию с прозрачным фоном или посмотрите, как [проверить фон логотипа](../logotip-s-prozrachnym-fonom/).

Наконец, откройте экспортированный отчёт на другом устройстве. Проверьте, что буквы остались на месте и знак виден целиком. Сохраните рядом с исходником адрес страницы, с которой вы его взяли. Если партнёр попросит заменить версию, вы сразу будете знать, где искать.

---EN---

To download a logo from a website, open the [Trace Logos finder](../../tools/logo-finder/), paste the page URL and click "Find logo". Choose "Download SVG" or "Download PNG" under the version you want. The tool is free and works without an account.

## Method 1. Find a logo by URL with Trace Logos

Say you are putting together a report on business travel. You need a small icon next to the airfare total and a logo that spells out the name of the booking service on the cover. [Aviasales](../../logos/travel/aviasales/) has both. You can get them in one search with just the website address.

1. **Enter the address.** Copy the URL from your browser or type `aviasales.ru`. You can leave out `https://`. To follow along with this example, click the name of the service below the search field. That starts the search for you.
2. **Choose a version.** The "Icon" card shows a white ticket on a blue square. That fits next to the expense total. The "Full logo" card shows a blue ticket followed by the name of the service. Pick that one for the cover.
3. **Check the background.** Click "Dark background" above the results. Look for white lettering or edges that were hard to see on a light surface. Click "Light background" to switch back. If a card has thumbnails, click through them to compare the versions against the color you plan to use in the report.
4. **Save the file.** Choose "Download PNG" to insert an image into a slide. If you need to resize the logo for several layouts, choose "Download SVG" when available. Each set of buttons applies to the selected version in that card.

![Results for aviasales.ru. The icon is on the left and the full logo is on the right. Each has its own download buttons.](/assets/blog/logo-finder/en.webp)

### How to paste the logo straight into a design

Click "Copy SVG" on the card with the vector artwork. Open your design in [Figma](../../logos/design/figma/), click an empty spot on the canvas and press Ctrl+V or Command+V on a Mac. If you see lines of code, you may still have the cursor in a text layer. Undo the paste, leave text editing mode and paste again.

If a colleague is assembling the slides, send them the file. When the card offers "Copy link", you can also share the link to the selected version. Keep a copy of the approved file in the project folder so the team can use the same artwork in later revisions.

### Why the card says 141 × 26 and the download is 2048 × 378

The dimensions on the full logo card refer to the original SVG. In this example, the ticket and the letters are paths. The original drawing measures 141 × 26 units, but your design app can redraw those paths at the size you choose for the cover.

When you download a PNG from an SVG, the finder renders an image with 2048 pixels on the longer side and keeps the original proportions. We downloaded the full logo above and got a 2048 × 378 pixel file. Use those pixel dimensions to decide whether the image is large enough for the space on your slide.

If the website only supplies a tiny PNG, saving it again cannot recover missing detail. Look for another version before using it on a cover. You can compare [sample SVG and PNG files](../../tools/logo-finder/#lf-which) in the finder.

## How Trace Logos finds the right logo for a URL

[Trace Logos](../../tools/logo-finder/) checks its catalog first. It considers both the domain and the path. For example, `yandex.ru` identifies [Yandex](../../logos/search/yandex/), while `yandex.ru/pogoda/ru` identifies [Yandex Weather](../../logos/reviews/yandexweather/). When you need the logo of a particular product, copy the URL of its page. Trimming it to the domain can remove the part that identifies the product.

If both versions are available in the catalog and load successfully, the finder displays them right away. In our example both cards say "Trace Logos catalog". The finder could return both files without fetching the booking website.

When the catalog cannot supply the pair, the finder requests the public page. It looks at images and inline SVGs in the header, checks the destinations of links around them and considers the site icons and organization details in the markup. A logo often links to the home page. A shopping cart icon beside it might link to checkout. The destinations help distinguish the two.

Some images appear only after the page loads. The finder can render the page in a browser to check what is visible in the header, including artwork applied through styles. If the full logo is still missing, it can follow a link to a brand kit. If the site supplies one version, the finder can fill in the missing one from the catalog. Check the source on each card.

**How long does a search take?** Catalog files can be ready in seconds. When the finder needs to load pages, the response time depends on the website. A search can take longer than three seconds.

### What the labels under the previews tell you

- **"Website file"** means the finder located a separate image. Compare it with the header, particularly on a page that lists other companies.
- **"From page markup"** means the drawing may be embedded directly in the HTML. You can sometimes download an SVG from this card even when the website has no "Save image" command.
- **"Two parts combined"** means the finder joined a separate icon and name. Check the lettering, the gap between the two parts and the alignment against the original header.
- **"Site icon"** can be the small image you see on a browser tab. It helps identify the website, but it may leave out the company name.

## What to do if you only get an icon or the wrong brand

Open the same address in a browser window where you are signed out. If you get a login screen, the finder may have the same problem reaching the logo. Try a public product page, the company profile or a contact page. Keep private sign-in links out of the search field.

If the result looks like a different company, compare the domain above the cards with the one you entered. An arrow between two domains shows where the site redirected the request. Visit the product page and check the URL that remains in your address bar once it finishes loading.

Click "Wrong logo?" under an incorrect result to send the address to the team for review. If you need the file for a deadline, try searching by name.

## Method 2. Search the catalog by product name

Open the [logo catalog](../../logos/) and type the name of the product. This helps when several services share one domain or when all you have is a list of partners in an email.

Open the brand page and compare the available versions. Individual icons work well in a list that already includes names. If the artwork must stand on its own, a full logo helps readers identify a company they have never encountered before.

Your report might need a particular color treatment, such as white lettering on a navy cover. Before recoloring the artwork, check how the company itself uses the logo on a dark background.

## Method 3. Download the official version from a press kit

Look for "Press", "Media", "Brand assets" or "Brand guidelines" in the website footer. These pages can include an archive of logos and instructions for using them. If the company has several products, check the folder names inside the archive.

Several versions can have similar filenames. Look for `horizontal` or `vertical` to see how the symbol and name fit together. A file marked `mono` usually contains a single-color design. Compare the artwork with the example in the guidelines. A white logo can appear blank in a viewer with a white background.

If a partner sent files specifically for your report, ask which version to use on the cover. This is a good time to confirm spacing and background color. If the brief calls for the exact version in the website header, try saving it directly from the page.

## Method 4. Save the image from the browser menu

Right-click the logo and choose "Open image in new tab". On a phone, press and hold the image to bring up the menu. The wording varies by browser.

Look at what opens in the new tab. If you see the entire logo, save the image. If you see just the symbol, the website may be displaying the name as text beside it. If the menu only offers to open a link, you may have selected the link to the home page. Inspect the element inside that link to find the artwork.

## Method 5. Find the original SVG or PNG in the page code

In [Chrome](../../logos/search/chrome/), right-click the logo and choose "Inspect". The Elements panel highlights the item under the pointer. If the browser selected an `<a>` link, expand it to see what it contains.

**An `<img>` element.** Hover over the URL in `src` to preview the image. The site may offer several resolutions in `srcset`. To see which file the browser loaded for your screen, open Network, select the Img filter and reload the page. Select a request and look at the Preview tab to identify the logo. See the [Network filter reference](https://developer.chrome.com/docs/devtools/network/reference/#filter-by-type).

**An `<svg>` element.** Select the entire element, including the opening tag and the closing `</svg>`. Right-click it and choose Copy → Copy element. Paste the result into a plain text editor and save the file with the `.svg` extension. Check that the root element includes `xmlns="http://www.w3.org/2000/svg"`. Open the saved file in a separate tab.

**The saved file looks empty.** Look for a reference like `<use href="#logo">`. The shape it points to might still be on the original page. Search Elements for `id="logo"`. If the drawing depends on many shapes, masks and styles, asking the company for a standalone SVG can save time. Read more about references inside an SVG.

**The link contains no image.** In Styles, check `background-image` and `mask-image`. If either contains a `url(...)` value, open the file it names. A mask may contain only the silhouette, with the color supplied by the page.

## How to check the logo before sending your report

Place the logo exactly where the reader will see it. View the slide at presentation size. Can you still read the name? If the letters run together, give the logo more room or add a text label next to the icon.

Change the slide background. A white rectangle around the symbol may be part of the image. Switching backgrounds in the finder changes only the preview. Look for a transparent version or learn how to [check the background of a logo](../logotip-s-prozrachnym-fonom/).

Finally, open the exported report on a different device. Check that the lettering is in place and the whole symbol is visible. Save the source URL alongside the file so you know where to look if a partner asks for a different version.
