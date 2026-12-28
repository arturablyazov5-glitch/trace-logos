---
title: Почему фавикон виден во вкладке, но пропал из поиска
title_en: Why your favicon appears in a browser tab but disappears from search
description: Как проверить фавикон в Google, Яндексе и списке источников у ИИ. Размеры, адрес файла и пример поиска старой иконки после смены логотипа.
description_en: Troubleshoot missing or outdated favicons in Google, Yandex and AI source lists. Check sizes, file URLs and a worked example after a rebrand.
date: 2026-07-23
updated: 2026-12-27
slug: favicon-v-poiske-i-nejrosetyah
tags: Фавикон, SEO, Поиск
tags_en: Favicon, SEO, Search
figure: example.webp 1440x810
---

Во вкладке уже месяц новая иконка, а рядом со ссылкой в поиске до сих пор старая. Вы обновляете страницу на телефоне, просите коллегу посмотреть с другого компьютера и получаете третий вариант, серый значок без логотипа. Какую из трёх картинок теперь исправлять?

Сначала найдите, откуда взялась каждая. **Фавикон** служит маленькой меткой сайта во вкладках и закладках. Поисковики тоже могут показать его рядом со ссылкой. Но браузер и поисковый робот способны выбрать разные файлы и загружают их в разное время. Для списка источников в ответе нейросети придётся проверить ещё и адрес, который она цитирует.

## Где именно вы видите старый знак

Откройте страницу из поиска и скопируйте её адрес после загрузки. Сравните с адресом главной, на которой вы проверяли новую картинку. Особенно внимательно прочитайте часть между двумя косыми чертами и первой одиночной чертой. Магазин, журнал и справочный центр одной компании могут жить на разных поддоменах.

Пусть у нас есть сайт фотошколы `example.org`, раздел с уроками `example.org/lessons/` и отдельное расписание `classes.example.org`. Все три страницы оформлены одинаково. Для посетителя это одна школа. Для поиска у первых двух страниц общее имя хоста, у третьей своё.

В [правилах показа фавиконов](https://developers.google.com/search/docs/appearance/favicon-in-search) поисковик [Google](../../logos/search/google/) привязывает значок к имени хоста. У двух разделов в разных папках одного хоста в выдаче будет один значок, если поисковик его покажет. У расписания на отдельном поддомене может быть свой.

Если вы заменили иконку только в шаблоне урока, во вкладке с уроком появится новый знак. Поисковый робот ищет указание на значок на главной странице соответствующего хоста. Поэтому первая проверка начинается с главной, даже когда из поиска посетители попадают сразу на урок.

| Где заметили проблему | Какой адрес открыть для проверки |
| --- | --- |
| Во вкладке с уроком | Сам урок и указанные в его коде картинки |
| В выдаче рядом с уроком | Главную страницу школы и указанные на ней картинки |
| Рядом со ссылкой на расписание | Главную страницу поддомена расписания |
| В списке источников у ИИ | Полную ссылку, которую дал сервис, и конечный адрес после перехода |

Сделайте снимок каждой проблемной строки вместе с названием страницы. Через несколько дней по одному вырезанному значку уже трудно вспомнить, относился он к уроку или к расписанию. Дата, адрес и название сервиса помогут отличить повторную ошибку от старого снимка.

## Как найти все файлы, из которых выбирает браузер

На главной странице откройте исходный код через меню браузера. Найдите слово `icon` и просмотрите строки с тегом `link` в начале документа. В записи `<link rel="icon" href="/school.png" sizes="120x120">` вас интересуют путь `href` и заявленный размер `sizes`.

Путь с косой чертой в начале отсчитывается от корня сайта. Для главной страницы нашей школы это `https://example.org/school.png`. Откройте такой адрес в отдельной вкладке и посмотрите, какой рисунок отдаёт сервер. Повторите для каждой найденной иконки, включая `apple-touch-icon`. Выпишите отдельно, что лежит по привычному адресу `/favicon.ico`.

Важна и сама косая черта. Если на странице `https://example.org/lessons/` в коде указано `school.png` и базовый адрес документа не переопределён, браузер запросит `https://example.org/lessons/school.png`. На главной та же запись ведёт к `https://example.org/school.png`. Один и тот же кусок шаблона дал два адреса. У разработчика может быть только один файл.

Если адрес ведёт на страницу входа или показывает обычную главную с меню, это ещё не успех. Сайт мог подставить её вместо отсутствующей картинки. Во вкладке сетевых запросов проверьте тип ответа и содержимое. Для PNG вы ожидаете `image/png` и сам рисунок. Ответ с кодом 200 и текстом главной страницы такого файла не заменяет.

## Как у школы остались три разные иконки

Представим, что школа сменила знак. Вместо чёрной камеры в круге дизайнер нарисовал красную диафрагму. Он подготовил SVG для шапки и несколько картинок для маленьких размеров. Разработчик обновил верхнюю часть сайта. После описанной проверки получилась такая ведомость.

| Файл | Что открылось | Где нашли ссылку |
| --- | --- | --- |
| `/mark.svg` | Красная диафрагма | Главная и уроки |
| `/favicon.ico` | Чёрная камера | Старый шаблон главной |
| `/school-120.png` | Страница с меню | Главная |
| `/apple-touch-icon.png` | Чёрная камера | Главная и уроки |
| `https://classes.example.org/favicon.ico` | Синий календарь | Расписание |

Теперь у трёх наблюдений есть объяснение, которое можно проверить. Браузер умеет показывать новый рисунок. На главной остались два старых. А растровая версия размером 120 пикселей вообще не открывается. По одной выдаче нельзя доказать, какой файл выбрал робот, но мы уже знаем, какие копии нужно заменить.

![Диафрагма, старая камера и страница меню по трём адресам иконок](/assets/blog/favicon-v-poiske-i-nejrosetyah/example.webp "Откройте каждый адрес отдельно. В примере ссылка с окончанием .png возвращает страницу сайта.")

Отдельно решим судьбу календаря. Если расписание ведёт школа и у неё есть доступ к шаблону поддомена, поставим туда ту же диафрагму. Если запись на урок идёт через чужой сайт, сначала узнаем, кому принадлежит страница. Подменить значок сторонней площадки правкой школьного сайта не получится.

Для собственного домена заново выгрузим весь набор из одного рисунка. Вернём PNG по указанному адресу. Откроем каждую ссылку ещё раз и проверим содержимое на светлом и тёмном фоне. В список исправлений запишем, какие файлы сохранили свои имена и когда в них появилась новая картинка. Эта дата пригодится при проверке повторного обхода.

## Какие размеры подготовить для поиска

У [Google](../../logos/search/google/) минимальный размер квадратного изображения составляет 8 × 8 пикселей. В документации рекомендуют использовать картинку крупнее 48 × 48. Среди поддерживаемых поиском форматов есть PNG и ICO. Если в браузере работает SVG, всё равно дайте роботу подходящую растровую версию.

[Яндекс](../../logos/search/yandex/) в [справке для владельцев сайтов](https://yandex.ru/support/webmaster/ru/search-results/favicon) перечисляет размеры 120 × 120, 32 × 32 и 16 × 16 пикселей. Для чёткого отображения в сервисах поисковика подойдёт крупный вариант или SVG. Там же есть важное для нашей школы уточнение. Робот может выбрать любую подходящую иконку из нескольких и даже взять её из `apple-touch-icon`.

Квадратный PNG со стороной 120 пикселей удовлетворяет рекомендациям по размеру для обеих систем. Полезно иметь его даже тогда, когда дизайнер предпочитает [хранить оригинал в векторе](../svg-ili-png-dlya-logotipa/). Уберите устаревшие дубли из разметки и убедитесь, что все оставшиеся размеры показывают один и тот же знак.

:::tip Где посмотреть результат до публикации
В [генераторе фавиконок](../../tools/favicon-generator/) можно загрузить свой рисунок, посмотреть его во вкладке, сравнить размеры 16, 32 и 48 пикселей и скачать комплект файлов. Как связать их со страницей, объясняем в [инструкции по установке фавикона](../kak-sdelat-favicon/).
:::

## Что останется от знака в 16 пикселях

У красной диафрагмы шесть лепестков и полоска белого фона между ними. На холсте шириной 120 пикселей полоска занимает три. При уменьшении до 16 её расчётная ширина составит 0,4 пикселя. Вместо белой линии получится светло‑красный край. Если все шесть линий исчезнут, на вкладке останется красный кружок.

Сделайте второй вариант с более широким отверстием в центре и увеличенными промежутками между лепестками. Положите обе копии среди иконок других [образовательных сервисов](../logotipy-obrazovatelnyh-servisov/). Посмотрите на них при обычном масштабе страницы. Получается ли сразу найти диафрагму, когда рядом есть ещё три красных кружка?

Если знак всё ещё сливается, попробуйте оставить один характерный вырез или [монограмму](../chto-takoe-monogramma/). Выберите деталь, которая встречается и в полном логотипе. Когда человек вернётся со страницы поиска на сайт, он должен узнать ту же школу. Это один из поводов подготовить [адаптивный логотип](../adaptivnyj-logotip/) ещё до разработки сайта.

Посмотрите на рисунок на тёмной подложке. Прозрачная середина диафрагмы теперь станет тёмной, белая останется белой. Решите, какой эффект вам нужен. Если в [тёмной теме](../logotip-dlya-temnoj-temy/) край значка исчезает, попробуйте сплошную подложку или измените контраст самой формы. Проверьте и самый простой PNG, который может попасть в выдачу независимо от темы браузера.

### Как сравнить значок во вкладке, закладке и на домашнем экране

Проверку разных вариантов удобно провести на одной странице. Выберите урок, который ученики будут часто открывать с телефона, и подготовьте рядом все файлы, указанные в его разметке. Откройте страницу урока среди нескольких других страниц. Сохраните её в закладках. Добавьте сайт на домашний экран тестового телефона, если этой возможностью пользуются ваши ученики. Сравните результаты с исходниками. На телефоне вокруг диафрагмы может оказаться больше свободного места, чем во вкладке. Для ярлыка на экране предусмотрены свои варианты иконок.

Допустим, в закладках и на телефоне знак получился разным. Откройте в редакторе обе версии в одинаковом размере и временно сделайте их чёрно‑белыми. Сравните количество лепестков, положение центрального отверстия и направление, в котором они закручиваются. При разном цвете подложки эти особенности помогут узнать одну школу. Если в одной версии отверстие круглое, а в другой шестиугольное, проверьте, какой вариант утвердил дизайнер.

Не пытайтесь любой ценой добиться совпадения всех внешних полей. У [иконки приложения](../ikonka-prilozheniya/) нужно оставить место на случай обрезки углов. Во вкладке эти же поля отнимут у рисунка несколько ценных пикселей. Сохраните общее очертание и назначьте отступы для каждого размера отдельно.

В конце попросите ученика найти среди открытых вкладок сайт школы и вернуться к уроку. Если у всех уроков один значок, различить конкретные страницы помогут их заголовки. Начните заголовок со слов «Ночная съёмка» или «Свет в студии». Когда название школы стоит первым на каждой странице, во вкладках видно одно и то же начало. Дорисовывать для этого отдельный комплект иконок к каждому уроку не придётся.

## Что увидит поисковый робот

Откройте главную и адрес картинки в окне, где вы не вошли в кабинет сайта. Убедитесь, что для просмотра не нужна авторизация. Затем проверьте правила `robots.txt` на хосте главной страницы и на хосте файла, если изображение хранится отдельно. Одного удачного просмотра со своего компьютера для проверки доступа робота мало.

Для поиска [Google](../../logos/search/google/) главная должна открываться роботу Googlebot, а сам файл нужен Googlebot‑Image. Поисковик рекомендует сохранять стабильный адрес иконки. После замены можно запросить повторную индексацию главной через инструмент проверки URL. Даже при соблюдении всех требований сервис оставляет за собой решение, показывать ли значок.

У [Яндекса](../../logos/search/yandex/) посмотрите раздел диагностики сайта в кабинете вебмастера. В справке указан срок до двух недель после загрузки фавиконки роботом. Считайте его от события на стороне поисковика. День, когда дизайнер передал архив разработчику, ничего не говорит о дате обхода.

Если значок сменился во вкладке и на главной, адрес открывается и робот забрал новый файл, дайте выдаче обновиться. Ежедневная смена имени картинки затруднит проверку. В журнале запросов будет непонятно, какую из пяти версий искать.

## Почему в ответе нейросети может быть другая иконка

Возьмём вопрос «Где записаться на вечерний курс фотографии?». В ответе могут встретиться название школы, выдержка из обзора и ссылка на форму записи. Прежде чем разбирать значок, раскройте список источников. Какая страница стоит рядом с ним? Если обзор вышел в городском журнале, к ссылке на обзор вполне подходит знак редакции.

Даже если в ответе упомянут правильный сайт, ссылка может вести сразу к расписанию. Тогда снова проверьте имя хоста. Если совпадает и оно, запишите дату, запрос, сервис и полный адрес. Сравните значок со всеми версиями из своей ведомости. Иногда одного этого сравнения достаточно, чтобы узнать забытый файл со старой камерой.

Правила конкретного поисковика нельзя автоматически переносить на все сервисы с ответами ИИ. В одном представлении есть маленькая картинка, в другом виден только домен. По значку нельзя установить, почему система выбрала именно эту страницу для ответа. Как подготовить сам материал для цитирования, разбираем в статье о [сайте для нейросетей](../sajt-dlya-nejrosetej-geo/).

Запишите адрес страницы, на которую ведёт результат. Если он открывает поддомен школы, повторите проверку на главной странице этого поддомена. У него может быть своя иконка, хотя расписание выглядит точно так же.

## Что приложить к заявке разработчику

Для школы заявка может звучать так. «На главной и в уроках во вкладке видна красная диафрагма. В поиске рядом с уроком остаётся чёрная камера. В исходном коде главной есть ссылки на две старые картинки, а по адресу школьного PNG открывается меню. Прилагаю таблицу адресов, снимок выдачи и архив с новой диафрагмой. Расписание находится на другом хосте, его проверяем отдельно».

После исправления добавьте в таблицу дату проверки каждой ссылки и дату следующего обхода. Тогда на вопрос «Почему во вкладке уже новая, а там ещё старая?» можно ответить точно. Либо на сайте осталась конкретная старая картинка, либо следующий шаг уже зависит от сервиса, который показывает ссылку.

---EN---

Your browser tab has shown the new icon for a month. Search results still show the old one. A colleague checks on a different computer and sends a screenshot with a third version, a generic gray symbol. Which of the three should you fix?

First find out where each image came from. A **favicon** identifies a site in browser tabs and bookmarks. Search engines can also display it next to a link. The browser and the search crawler may choose different files and retrieve them at different times. With a list of sources in an AI answer, there is one more thing to check before you touch the artwork. Where does the citation actually lead?

## Find the page that still has the old mark

Open the result and copy the address once the page has loaded. Compare it with the address of the homepage where you checked the new design. Pay particular attention to the part between the double slash and the next single slash. A store, a magazine and a help center for the same company can all use different subdomains.

Imagine a photography school at `example.org`, a collection of lessons at `example.org/lessons/` and a timetable at `classes.example.org`. All three pages share a layout. To a student, they belong to the same school. The first two share a hostname. The timetable has a hostname of its own.

In its [favicon guidelines](https://developers.google.com/search/docs/appearance/favicon-in-search), [Google](../../logos/search/google/) associates a single icon with each hostname. Two directories on that host share a favicon in search results if the engine displays one. The timetable on its separate subdomain can have a different icon.

Suppose you updated the lesson template alone. The new artwork appears in the tab when you open a lesson. The crawler looks for a favicon reference on the homepage of that host. So start there, even if most visitors land directly on individual lessons.

| Where the problem appears | What to inspect |
| --- | --- |
| Browser tab for a lesson | That lesson and the images referenced in its source |
| Search result for the lesson | The school homepage and the files it references |
| Link to the timetable | The homepage of the timetable subdomain |
| Source in an AI answer | The citation URL and the final address after redirects |

Save a screenshot of each affected result with the page title visible. A few days from now a tiny crop of the icon alone will tell you little about whether it came from a lesson or the timetable. Record the date, address and service so you can distinguish a new observation from an old screenshot.

## Find all the files the browser can choose from

Open the homepage source using your browser menu. Find `icon` and look through the `link` elements near the beginning of the document. In `<link rel="icon" href="/school.png" sizes="120x120">`, the useful pieces are the file path in `href` and the declared dimensions in `sizes`.

A path beginning with a slash starts at the site root. For our school that means `https://example.org/school.png`. Open the address in a new tab to see the image the server returns. Repeat for every icon you find, including `apple-touch-icon`. Record what you get at the conventional address `/favicon.ico` as well.

That first slash makes a difference. If the page at `https://example.org/lessons/` references `school.png` and the document has no special base URL, the browser requests `https://example.org/lessons/school.png`. On the homepage the very same reference resolves to `https://example.org/school.png`. One line in a shared template has produced two addresses. The developer may only have uploaded one file.

An address that brings up a login screen or the homepage menu still needs attention. The site may have returned a web page in place of a missing image. Look at the content type and response body in the network panel. For a PNG, expect `image/png` and the image itself. A successful response with status 200 and a page of text will leave you without the picture.

## How a school ended up with three icons

The school used to have a black camera inside a circle. A designer created a red aperture, prepared an SVG for the header and exported several small images. A developer updated the top of the site. Here is what our investigation might turn up.

| File | What opened | Where the reference appeared |
| --- | --- | --- |
| `/mark.svg` | Red aperture | Homepage and lessons |
| `/favicon.ico` | Black camera | Old homepage template |
| `/school-120.png` | Page with a menu | Homepage |
| `/apple-touch-icon.png` | Black camera | Homepage and lessons |
| `https://classes.example.org/favicon.ico` | Blue calendar | Timetable |

We now have an explanation worth testing. A browser can display the new design. The homepage still references two old copies. The 120-pixel raster file fails to open altogether. The search result alone cannot tell us which file the crawler picked, but the list already tells us which copies need replacing.

![A new aperture, an old camera and a menu at three icon URLs](/assets/blog/favicon-v-poiske-i-nejrosetyah/example.webp "Open each URL separately. In this example the address ending in .png returns a web page.")

Consider the calendar separately. If the school runs the timetable and controls the subdomain template, give it the same aperture. If an outside provider handles bookings, find out who owns the page first. Editing the school homepage cannot change the artwork of another company's website.

On the school's domain, export the full set from the same drawing. Restore the PNG at its declared address. Visit each URL again and check the contents against light and dark backgrounds. Record which files kept their names and when the new artwork became available. That date will be helpful when you review the next crawl.

## Which sizes to prepare for search

[Google](../../logos/search/google/) requires a square image of at least 8 × 8 pixels. Its documentation recommends a file larger than 48 × 48. The supported formats for search include PNG and ICO. Even if your browser displays an SVG, give the crawler a suitable raster option too.

[Yandex](../../logos/search/yandex/) lists 120 × 120, 32 × 32 and 16 × 16 pixels in its [guide for site owners](https://yandex.ru/support/webmaster/ru/search-results/favicon). The larger size or an SVG can improve definition across its services. The same guide explains something particularly relevant to the school. A crawler can select any suitable file from several options, including the image specified as `apple-touch-icon`.

A square PNG measuring 120 pixels per side meets both size recommendations. It makes a useful export even if the designer keeps a [vector master](../svg-ili-png-dlya-logotipa/). Remove obsolete duplicate references and make sure every remaining size shows the same mark.

:::tip Check the result before publishing
The [favicon generator](../../tools/favicon-generator/) accepts your artwork, previews it in a tab and shows 16, 32 and 48 pixel versions side by side. Download the package and follow our [installation guide](../kak-sdelat-favicon/) to connect the files to your pages.
:::

## What survives at 16 pixels?

The red aperture has six blades separated by narrow white gaps. In a 120-pixel square each gap measures three pixels. Scale the image to 16 pixels and the calculated width falls to 0.4 pixels. A white line may become a pale red edge. Lose all six lines and the tab contains a red dot.

Make another version with a wider central opening and more room between the blades. Place both versions among the icons of other [education services](../logotipy-obrazovatelnyh-servisov/). View the page at normal zoom. Can you pick out the aperture when there are three more red circles nearby?

If the image still blends in, keep a distinctive cutout or try a [monogram](../chto-takoe-monogramma/). Choose a detail that also appears in the full logo. Someone going from a result to the site should recognize the same school. This is a practical reason to prepare a [responsive logo](../adaptivnyj-logotip/) before building the site.

Put the design against a dark surface. A transparent opening in the aperture will now look dark. A white opening will stay white. Decide which effect you want. If the edge disappears in [dark mode](../logotip-dlya-temnoj-temy/), try a solid backing or adjust the contrast of the shape itself. Check the simplest PNG too. It may show up in search regardless of the browser theme.

### Compare tabs, bookmarks and the home screen

Use a lesson that students frequently revisit on their phones. Open it among several other pages, save it to bookmarks and add the site to a test phone's home screen if your students use that option. Compare the three results with the source files. A phone shortcut can have a different amount of space around the aperture because it draws from a separate set of icons.

Suppose the bookmark and phone shortcut look different. Open both images at the same size in an editor and temporarily remove color. Compare the number of blades, the position of the opening and the direction in which they turn. These details should identify the school even if the backgrounds differ. If one aperture has a round opening and the other a hexagon, check which drawing the designer approved.

The outer margins can vary. An [app icon](../ikonka-prilozheniya/) may need room for cropped corners. In a tab the same margins could take several precious pixels away from the drawing. Keep the outline consistent and choose spacing to suit each size.

Finally ask a student to find the school among open tabs and return to a particular lesson. If every lesson shares an icon, the page titles have to distinguish them. Put "Night Photography" or "Studio Lighting" at the beginning of the title. Leading with the school name on every page can leave a row of identical title fragments. A simple change of wording saves you from drawing a separate set of icons for each lesson.

## What can the crawler retrieve?

Open the homepage and image in a browser window where you have signed out of your account. Make sure both are publicly accessible. Check the `robots.txt` rules on the main host and on the image host if the files live elsewhere. A successful visit from your computer only establishes what your browser can see.

For [Google](../../logos/search/google/) search, Googlebot needs access to the homepage and Googlebot-Image needs access to the file. The search engine recommends keeping the favicon URL stable. After a replacement you can request another crawl of the homepage through the URL inspection tool. Meeting all the requirements still leaves the decision to display an icon with the search engine.

For [Yandex](../../logos/search/yandex/), check the diagnostics in the webmaster dashboard. The guide allows up to two weeks after the crawler retrieves the favicon. Count from that event. The day the designer delivered the archive tells you little about the date of the crawl.

Once the tab and homepage look right, the address works and the crawler has retrieved the new file, allow time for search results to change. Renaming the image daily will make the investigation harder. You would need to look for five different versions in the request logs.

## Why an AI answer might use a different picture

Imagine asking where to sign up for an evening photography class. An answer might mention the school, quote a review and link to a booking form. Expand the sources before investigating the picture. Which page appears beside it? If a city magazine published the review, its own mark makes sense beside that citation.

Even a citation to the right site can lead straight to the timetable. Check the hostname again. If it matches, record the date, prompt, service and full address. Compare the picture with every version in your file inventory. Sometimes that comparison alone reveals a forgotten copy of the old camera.

Each service can present sources differently. One view may include a small image while another lists a domain alone. The icon cannot explain why a particular source made it into an answer. Our article on [preparing a site for AI search](../sajt-dlya-nejrosetej-geo/) looks at the content of the page itself.

Copy the destination of the result. If it leads to a school subdomain, repeat the check on that subdomain's home page. It can have its own icon even when the timetables look identical.

## What to send the developer

The school can now write a precise request. "The homepage and lesson tabs show a red aperture. Search results for the lesson still have a black camera. The homepage source references two old files, and the school PNG address opens the navigation menu. Attached are the URL inventory, a screenshot of the result and the new aperture files. We are checking the timetable on its separate host."

After the fix, record when you verified each address and when the next crawl took place. The next time someone sees a new icon in a tab and an old one elsewhere, you can show which copy still needs work or which service has yet to refresh its result.
