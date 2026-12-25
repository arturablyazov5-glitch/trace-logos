---
title: Как я создал Trace Logos и получил 29 788 визитов из поиска за месяц
title_en: How I built Trace Logos and reached 29,788 organic visits in a month
description: От 84 иконок для своих макетов до 2 161 логотипа. Показываю, как устроил поиск, какие страницы привлекли людей и как я считаю скачивания.
description_en: From 84 icons for my own layouts to 2,161 logos. I share my search reports, the pages people found, a bug in my SVG export and how I counted downloads.
date: 2026-12-25
slug: kak-ya-sozdal-trace-logos
tags: Кейс, Разработка, SEO
tags_en: Case study, Development, SEO
cover: /assets/blog/trace-logos-case/cover.svg
---

В июле 2026 года у [Trace Logos](../../logos/design/tracelogos/) было 2 562 визита из поисковых систем. В ноябре их стало 29 788. По кликам из веб‑поиска [Google](../../logos/search/google/) в ноябре лидировала [английская карточка логотипа Claude](/en/logos/ai/claude/). В отчёте по запросам я увидел, что люди специально ищут значок в формате ICO. А когда собирал первые иконки для себя, мне хватало одной кнопки «Скопировать SVG».

Меня зовут [Рафаэль Мансуров](/rafael-mansurov/). Я проектирую и разрабатываю сайты для бизнеса. В этом проекте сам собирал каталог, писал код, делал инструменты для дизайнеров и занимался поисковым продвижением. Покажу, как я выяснял, с какой задачей люди приходят на сайт, и что менял в продукте.

:::widget catalog-stats
:::

## Мне надоело искать одни и те же логотипы

Когда я собираю страницу оплаты, мне нужны знаки платёжных систем. В контактах нужны иконки мессенджеров. А в блоке партнёров часто нужен логотип целиком, с названием. Если от партнёра есть только ссылка на сайт, приходится открывать его страницу, искать подходящее изображение и проверять, как оно выглядит на фоне макета.

Мне надоело искать по всему интернету логотипы, которые я уже использовал в других проектах. Начал складывать файлы в личный каталог. Чтобы открывать коллекцию по одной ссылке, я разместил её на своём домене. Потом открыл доступ всем.

В [первой сохранённой версии от 19 мая 2026 года](https://github.com/arturablyazov5-glitch/trace-logos/blob/9158fc1ca72ab9ef9880151170f6d756d1ef6f60/logos.json) было 84 иконки в 13 разделах. У первой записи, [Telegram](../../logos/social/telegram/), кроме имени файла уже были слова «телеграм», «телега», «тг» и «tg». Я хотел находить знак по тому слову, которое первым пришло в голову.

![Первые иконки и строка поиска в архиве коллекции](/assets/blog/trace-logos-case/archive.png "Первая коллекция из 84 иконок. Файлы и поисковые подсказки сохранились с 19 мая 2026 года. Интерфейс архива я сделал позже.")

В [архиве первой коллекции](/rafael-mansurov/collection-2026-05-19.json) можно найти слово «телега». Рядом я сохранил имя слоя `Icon/Social/Telegram`. Когда вставляешь вектор в [Figma](../../logos/design/figma/), по имени слоя легче понять, что лежит в макете, даже если на экране десятки мелких иконок.

## Как я отделил логотип от его вариантов

Для кнопки связи достаточно квадратного знака. В ряду партнёров тот же знак может потеряться, если остальные компании представлены длинными надписями. Мне хотелось видеть обе версии рядом и выбирать подходящую уже в макете.

Я оставил у бренда одну карточку и добавил к ней варианты. Теперь можно выбрать знак или полную версию, посмотреть пропорции, изменить цвет и забрать файл. Если в каталоге появляется ещё одна версия того же логотипа, она остаётся в этой карточке.

:::widget logo-full
social/telegram
travel/aviasales
:::

С таким устройством каталога особенно легко ошибиться в подсчётах. В списке могут лежать и готовые файлы, и записи о том, что я собираюсь добавить. Уже [20 мая я исправил счётчик](https://github.com/arturablyazov5-glitch/trace-logos/commit/7c485dfee65). Теперь в размер библиотеки входят доступные позиции. В [версии от 31 мая](https://github.com/arturablyazov5-glitch/trace-logos/blob/5a811f14a514ef2ba98b9043c150f00dd8b86829/logos.json) было 440 записей. Из них 288 уже можно было скачать.

Со временем я разделил данные по категориям. Для каждой позиции храню название, варианты написания, путь к файлу и, когда он известен, адрес источника. Из этих данных получаются страницы сайта и [открытый каталог для разработчиков](/logos.json). Когда меняется логотип, мне достаточно обновить запись и файлы, а при следующей сборке изменения попадут в разные разделы сайта.

![Рост каталога с 84 иконок 19 мая до 2 161 логотипа 25 декабря 2026 года](/assets/blog/trace-logos-case/catalog-ru.svg "Срезы каталога за 2026 год. Между 10 и 25 ноября число доступных логотипов выросло с 819 до 1 507.")

[25 ноября я добавил 688 логотипов](https://github.com/arturablyazov5-glitch/trace-logos/blob/2c2b68f4503c411e17a5def3f6b76779cd621d01/logos.json). Если бы я считал все файлы на диске, в число логотипов попали бы и цветовые варианты, и превью. Для графика я взял [сохранённые версии каталога](/assets/blog/trace-logos-case/catalog.csv) и [ответ MCP‑сервера за 25 декабря](/assets/blog/trace-logos-case/mcp-catalog.json). К этому дню я собрал 2 161 логотип и ещё 1 918 [эмодзи](../../emoji/). Эмодзи я на график не включал.

## Зачем я сделал отдельную страницу для каждого знака

Мой поиск по слову «телега» работал, когда я уже был в каталоге. У человека, который ищет логотип через поисковик, путь начинается раньше. Если отправить его на главную, придётся повторить запрос.

[27 мая я добавил страницы логотипов и категорий](https://github.com/arturablyazov5-glitch/trace-logos/commit/bcf2516c2bec33bce2f3c956e3569805968fb523). Теперь у знака есть постоянный адрес. На [странице мессенджера](../../logos/social/telegram/) сразу видны сам логотип, доступные варианты и кнопки экспорта. Ссылку на эту страницу можно передать коллеге, которому нужен тот же файл.

У посетителя бывает и другая задача. Для блока «Принимаем к оплате» нужен сразу набор знаков. Тогда проще начать с [подборки платёжных систем](../../collections/payment-systems/). А если у дизайнера при вставке вектора меняются размеры, ему пригодится [инструкция по работе с макетом](../kak-vstavit-logotip-v-figma/). Я связал карточки, подборки и статьи так, чтобы между ними можно было перейти по ходу работы.

### Что получает поисковый робот

При сборке я формирую HTML для каждого адреса. Название, описание, заголовок и ссылки на файлы уже есть в ответе сервера. Проверить это можно в исходном коде страницы с отключённым JavaScript.

У каждой языковой версии свой основной адрес в `canonical`. Ссылки `hreflang` связывают переводы. В структурированных данных я описываю изображение, в [карте сайта](../../sitemap.xml) отдельно перечисляю страницы логотипов и их изображения. При сборке проверяю повторяющиеся адреса, пропущенные заголовки и ссылки на отсутствующие файлы.

Затем я сверяю результат с отчётами поисковика. В отчёте [Google Search Console](../../logos/search/google/) у меня были страницы со статусом «Discovered – currently not indexed». Поисковик уже знал об адресах, но ещё не включил их в индекс. 12 октября пришло подтверждение, что проверку по этой проблеме прошли 1 892 страницы.

![Письмо о завершении проверки 1 892 страниц trace‑logos.ru](/assets/blog/trace-logos-case/indexing.png "Фрагмент уведомления Search Console от 12 октября 2026 года. Число относится к одной проверке, а общий размер индекса меняется.")

## Как менялся трафик из поиска

Я подключил [Метрику](../../logos/ads/yandexmetrika/) [12 июня 2026 года](https://github.com/arturablyazov5-glitch/trace-logos/commit/ffc464cf6fa). Чтобы сравнить полные месяцы, взял период с 1 июля по 30 ноября. За эти пять месяцев на сайте было 118 194 визита, в том числе **90 921 визит из поисковых систем**.

![Визиты из поиска по месяцам с июля по ноябрь 2026 года](/assets/blog/trace-logos-case/organic-ru.svg "По данным Метрики, в ноябре поисковых визитов было в 11,6 раза больше, чем в июле. Июнь и декабрь в сравнение не входят.")

| Месяц | Весь поиск | Яндекс | Google |
| --- | --- | --- | --- |
| Июль | 2 562 | 2 409 | 142 |
| Август | 11 980 | 11 254 | 694 |
| Сентябрь | 21 190 | 17 469 | 3 597 |
| Октябрь | 25 401 | 21 473 | 3 661 |
| Ноябрь | 29 788 | 24 167 | 5 231 |

В столбце «Весь поиск» учтены и другие поисковые системы. В ноябре они дали ещё 390 визитов. За этот месяц из поиска пришли 25 843 посетителя, часть из них возвращалась. Я использовал атрибуцию «Последний переход» по московскому времени с фильтрацией роботов. В [выгрузке за пять месяцев](/assets/blog/trace-logos-case/organic.csv) я разделил визиты и посетителей.

Больше всего меня интересовал октябрь. С сентября общий трафик на сайт сократился с 33 695 до 30 772 визитов. Число прямых заходов сократилось с 10 666 до 2 996. При этом поисковых визитов стало на 4 211 больше. Из них 4 004 дополнительных визита дал [Яндекс](../../logos/search/yandex/). Если смотреть только на общую посещаемость, легко решить, что поисковое продвижение тоже просело.

### С какой страницы люди начинали работу

Я взял [все страницы входа из поиска за 28 дней](/assets/blog/trace-logos-case/entries.csv) с 27 ноября по 24 декабря 2026 года. За это время поисковики дали 29 945 визитов. Из них **21 994 визита, или 73,4%, начались прямо с карточки логотипа**. На главную пришлось 173 визита.

![Карточки логотипов получили 21 994 входа из поиска, статьи 4 087, подборки 962, другие страницы 2 729, главная 173](/assets/blog/trace-logos-case/entries-ru.svg "Страницы входа по данным Метрики. В другие страницы вошли инструменты, эмодзи и разделы каталога. Доли округлены.")

Я убрал из адресов параметры и фрагменты после знака #, затем сгруппировал страницы всех языковых версий по типу. У русской [карточки Max](../../logos/social/max/) было 1 623 входа из поиска. Ещё 1 024 визита начались с [инструкции по созданию эмодзи](../kak-sdelat-svoi-emodzi-v-telegram/), 521 — с [подборки мессенджеров](../../collections/messengers-social/), 475 — с [инструмента для водяных знаков](../../tools/watermark/).

![Отчёт Метрики по страницам входа из поиска за 27 ноября — 24 декабря 2026 года](/assets/blog/trace-logos-case/metrika-organic-entry-pages.png "В таблице под графиком видно 29 945 визитов из поиска. Вверху указаны все 37 318 визитов за эти 28 дней. В отчёте каждый URL идёт отдельной строкой, поэтому у Max здесь 1 622 визита. После объединения адресов получилось 1 623.")

Теперь, когда я проверяю сайт, открываю карточку в новой вкладке. Человек, который попал сюда из поиска, мог ни разу не видеть главную. Поймёт ли он, как выбрать вариант и скопировать его в макет, если раньше не пользовался каталогом?

## Почему в одном отчёте рост, а в другом спад

У поисковика я смотрю, сколько раз люди нажимали на ссылку в выдаче. На сайте счётчик регистрирует визиты. Например, в ноябре [Метрика](../../logos/ads/yandexmetrika/) отнесла к [Google](../../logos/search/google/) 5 231 визит, а сам поисковик зафиксировал 5 655 кликов в веб‑поиске.

У [Яндекса](../../logos/search/yandex/) разница ещё заметнее. За ноябрь в [отчёте Вебмастера](/assets/blog/trace-logos-case/yandex.csv) я насчитал 759 262 показа и 35 809 кликов. В статистике сайта за тот же месяц я вижу 24 167 визитов из этого поисковика. Поэтому для оценки посещаемости я беру визиты из одного счётчика. А когда хочу понять, что люди искали и на какие страницы нажимали, открываю отчёты самих поисковиков.

![График кликов из поиска в Яндекс Вебмастере](/assets/blog/trace-logos-case/webmaster-search-clicks.png "За весь период отчёта с 19 мая по 22 декабря 2026 года Вебмастер зарегистрировал 117 809 кликов. Первые показы появились 11 июня.")

### Какие запросы привели людей из Google

В Search Console я сравнил четыре полных месяца с августа по ноябрь 2026 года. Здесь даты указаны по тихоокеанскому времени. В октябре кликов в веб‑поиске стало на 3,6% меньше, чем в сентябре. В ноябре их число выросло на 38,4% к октябрю.

![Август 759 кликов, сентябрь 4 237, октябрь 4 085, ноябрь 5 655](/assets/blog/trace-logos-case/search-ru.svg "Я сложил дневные значения из Search Console за каждый месяц. Один человек мог кликнуть несколько раз.")

| Месяц 2026 года | Показы | Клики | Клики на 100 показов |
| --- | --- | --- | --- |
| [Август](/assets/blog/trace-logos-case/aug.png) | 55 829 | 759 | 1,36 |
| [Сентябрь](/assets/blog/trace-logos-case/sep.png) | 354 184 | 4 237 | 1,20 |
| [Октябрь](/assets/blog/trace-logos-case/oct.png) | 286 151 | 4 085 | 1,43 |
| [Ноябрь](/assets/blog/trace-logos-case/nov.png) | 352 798 | 5 655 | 1,60 |

В таблице я оставил ссылки на письма поисковика. В сентябрьском письме указано около 4 450 кликов, а в [выгрузке по дням](/assets/blog/trace-logos-case/search-daily.csv) за тот же месяц получается 4 237. Причину расхождения я установить не смог. Для [сравнения месяцев](/assets/blog/trace-logos-case/search.csv) везде использовал дневную выгрузку. Из писем взял примеры страниц и запросов.

В [августовском отчёте](/assets/blog/trace-logos-case/aug-pages.png) впереди были две подборки. Логотипы маркетплейсов собрали 28 кликов, российских банков — 26. Эти страницы отвечают на задачу, с которой я сам начинал. За один заход можно собрать несколько логотипов для одного блока сайта.

В [сентябре](/assets/blog/trace-logos-case/sep-pages.png) лидировала [статья про символы и эмодзи для ника](../simvoly-i-emodzi-dlya-nika/). Она получила 417 кликов. В [октябре](/assets/blog/trace-logos-case/oct-pages.png) у неё осталось 226. При этом английская карточка [Claude](/en/logos/ai/claude/) за октябрь прибавила 85 кликов и дошла до 132.

В [ноябре](/assets/blog/trace-logos-case/nov-pages.png) эта карточка уже принесла 313 кликов. Для сравнения, русская страница [Max](../../logos/social/max/) получила 125. В списке [поисковых запросов за ноябрь](/assets/blog/trace-logos-case/nov-queries.png) я увидел `claude icon ico` и `claude ico file`. На них пришлось 25 и 20 кликов соответственно.

Для меня это подсказка к интерфейсу. Если посетитель уже указал формат в запросе, на странице он должен сразу увидеть, можно ли скачать такой файл. Поэтому, проверяя карточку, я смотрю, легко ли заметить нужную кнопку рядом с превью. Два отчёта по страницам и запросам сами по себе не показывают, кто из этих людей скачал ICO.

![Снимок отчёта Google Search Console с динамикой кликов и показов](/assets/blog/trace-logos-case/gsc-performance.png "Веб-поиск с 19 мая по 23 декабря 2026 года по тихоокеанскому времени. В отчёте видны клики, показы, доля кликов и средняя позиция.")

За этот период в [дневной выгрузке](/assets/blog/trace-logos-case/search-history.csv) я насчитал 22 312 кликов и 1 528 659 показов. Первая строка датирована 9 июня. Более ранних данных в выгрузке нет.

В декабре пришло [уведомление о 7 000 кликах за 28 дней](/assets/blog/trace-logos-case/december.png). В нём стоит дата 18 декабря 2026 года. Этот период частично захватывает ноябрь, поэтому я вынес его за пределы помесячного графика.

### Как инструмент для фото почти догнал самую популярную карточку

Я сравнил [два периода по 28 дней](/assets/blog/trace-logos-case/web-28d.csv). С 29 октября по 25 ноября 2026 года сайт получил 4 741 клик в веб‑поиске, с 26 ноября по 23 декабря — 8 679. Особенно меня удивила страница удаления водяных знаков. За первый период у неё было 2 клика, за второй — уже 442. Для сравнения, у английской карточки [Claude](/en/logos/ai/claude/) за те же периоды было 264 и 472 клика.

Когда я решаю, что делать дальше, смотрю и на такие задачи. Человеку, у которого уже есть картинка, может понадобиться помощь с обработкой.

## Почему один и тот же SVG по‑разному вставлялся в макет

В июне на сайте были две кнопки «Скопировать SVG». В общем каталоге я заранее готовил вектор для вставки в [Figma](../../logos/design/figma/), а на отдельной странице кнопка копирования работала иначе.

[В исправлении от 9 июня](https://github.com/arturablyazov5-glitch/trace-logos/commit/4a7e6c98181ff94785931c2fd4826b931b2b9771) видно, как я добавил имя слоя и размеры. Для квадратного знака задал 32 × 32 пикселя. У широкой версии задал высоту 24 пикселя и вычислил ширину по пропорциям исходного рисунка. Если растянуть надпись до квадрата, её можно испортить ещё до вставки в макет.

Другой дефект проявлялся в адресах изображений. Некоторые имена файлов содержали пробелы. [10 октября я поправил формирование ссылок](https://github.com/arturablyazov5-glitch/trace-logos/commit/763e7d61853eed92c4031392143d0dfcce800a12) сразу в карте сайта, структурированных данных и коде для вставки. При проверке одного превью на экране такую ошибку легко пропустить.

## Как тот же каталог оказался в редакторе и в чате

Даже когда копирование работает правильно, приходится переключаться между браузером и макетом. 31 мая я добавил в репозиторий [первую версию плагина](https://github.com/arturablyazov5-glitch/trace-logos/commit/bf1a3b6932a). [На следующий день](https://github.com/arturablyazov5-glitch/trace-logos/commit/49bb94e1c2e5747f3c843252815b02dbf23117b2) доработал предпросмотр, перетаскивание на холст и редактор цвета. Теперь [плагин для Figma](../../tools/figma-plugins/trace-logos/) позволяет выбрать вариант прямо в макете.

Разработчикам я дал возможность искать логотипы прямо в коде. В октябре я сделал [пакет для командной строки и расширение для VS Code](../../developers/). Например, командой `npx trace-logos search telegram` можно найти запись из терминала. Оба инструмента читают общий каталог. Для нового логотипа не приходится выпускать обновление расширения.

В декабре я подключил к библиотеке [MCP‑сервер](../../mcp/). Теперь агент может найти подходящие файлы по просьбе в чате. Для проверки я повторил свой майский запрос «телега» и отдельно ввёл название латиницей. В обоих случаях сервер вернул `logos/social/telegram`. В списке вариантов он указал, где находится горизонтальная версия и в каких форматах она доступна. Вот [ответ сервера от 25 декабря](/assets/blog/trace-logos-case/mcp-search.json).

Иногда я знаю только адрес сайта партнёра. Для таких случаев сделал [поиск логотипа по ссылке](../../tools/logo-finder/). Он сначала проверяет каталог, затем при необходимости ищет изображение на самом сайте. На примере [Авиасейлс](../../logos/travel/aviasales/) видно, что из одного адреса можно получить и значок, и логотип с названием.

![Поиск по адресу сайта с двумя вариантами логотипа](/assets/blog/logo-finder/ru.webp "В Logo Finder можно скачать каждый вариант отдельно.")

Я разобрал этот пример в [инструкции по поиску логотипа на сайте](../kak-skachat-logotip-s-sajta/).

## Сколько раз люди забирали файлы

### Что делали посетители из поиска

Я вернулся к тем же 29 945 визитам из поиска с 27 ноября по 24 декабря 2026 года. На этот раз в [Метрике](../../logos/ads/yandexmetrika/) открыл отчёт «Конверсии» и посмотрел на две кнопки.

| Кнопка | Визиты с нажатием | Доля визитов | Нажатия |
| --- | --- | --- | --- |
| Скопировать SVG | 2 955 | 9,87% | 4 646 |
| Скачать SVG | 463 | 1,55% | 1 116 |

Почти в каждом десятом визите из поиска кто‑то нажимал «Скопировать SVG». Такие визиты встречались в 6,4 раза чаще, чем визиты с нажатием «Скачать SVG». Поэтому я проверяю, что окажется в макете после вставки. По одному нажатию узнать, удалось ли вставить вектор или сохранить файл, нельзя.

[Цифры для этой таблицы](/assets/blog/trace-logos-case/svg-goals.csv) перенесены из интерфейса Метрики. За один визит человек мог несколько раз нажать одну кнопку или воспользоваться обеими. Поэтому я считаю доли отдельно.

### Скачивания и копирования из всех источников

В [Supabase](../../logos/dev/supabase/) я разделяю скачивания, копирования и код для вставки. Когда готовил кейс, сверил общий счётчик в админке с выгрузкой по форматам. Увидел 142 843 экспорта. Если назвать их все скачиваниями, получится завышенная цифра.

![Сводка админки с общим числом экспортов 142 843](/assets/blog/trace-logos-case/exports.png "Снимок внутреннего отчёта 25 декабря 2026 года в 03:13 мск. В нём показаны накопленные события за весь срок учёта. Исторический список карточек отличается от текущего каталога.")

За всё время учёта к этому моменту я насчитал **113 530 скачиваний файлов и 28 379 копирований SVG или PNG**. Из общей суммы исключил 933 копирования кода для вставки и одно событие копирования символа. Получилось 141 909 действий с логотипами. В [выгрузке по форматам](/assets/blog/trace-logos-case/exports.csv) можно проверить расчёт. Точную дату начала накопления событий счётчик не хранит.

Примерно в каждом пятом случае человек копировал изображение. Для меня это веская причина проверять вставку в макет так же тщательно, как скачивание файла. Делить эти действия на клики из поиска было бы ошибкой. Счётчик объединяет все источники посещений и охватывает другой период.

## Что я беру из этого опыта в работу с заказчиками

Когда мы обсуждаем новый сайт, я прошу показать конкретный запрос клиента и результат, который ему нужен. Допустим, человек ищет чертёж детали по артикулу. Я открою карточку этой детали с телефона, найду нужную модификацию и попробую скачать чертёж. Если по дороге придётся снова вводить артикул, уже понятно, что менять.

Для такой страницы я бы отдельно считал входы из поиска и визиты, в которых человек скачал чертёж. Тогда после запуска можно выяснить, на каком этапе он остановился. С этой же проверки начинался мой каталог. Я хотел ввести одно знакомое слово и сразу вставить нужный знак в макет.

Если вы планируете разработку сайта, вот [как я работаю с заказчиками](/rafael-mansurov/#cooperation).

---EN---

In July 2026, [Trace Logos](../../logos/design/tracelogos/) received 2,562 visits from search engines. By November that figure had reached 29,788. My most popular page in [Google](../../logos/search/google/) web search that month was the [English page for the Claude logo](/en/logos/ai/claude/). The query report showed people looking for the icon in a specific format, ICO. When I started collecting icons for my own designs, all I wanted was a button to copy an SVG.

I'm [Rafael Mansurov](/rafael-mansurov/). I design and develop websites for businesses. On this project I collected the artwork, wrote the code, built the design tools and worked on organic search. Here's how I figured out what people came to the site to do and how I used that information.

:::widget catalog-stats
:::

## I kept looking for the same logos

When I design a checkout page, I need payment logos. A contact section needs messaging icons. A row of partners usually calls for a full logo including the company name. Sometimes all I get from a partner is a URL. I have to visit the site, track down a suitable image and check how it looks against the background of my design.

I got tired of searching the web for logos I knew I'd already used. I started a private catalog and put it on a domain so I could get to it from a single link. Then I opened it up to everyone.

The [first version I saved on May 19, 2026](https://github.com/arturablyazov5-glitch/trace-logos/blob/9158fc1ca72ab9ef9880151170f6d756d1ef6f60/logos.json) contained 84 icons in 13 categories. The first entry, [Telegram](../../logos/social/telegram/), already had search aliases including “телеграм”, “телега”, “тг” and “tg”. I wanted the first word that came to mind to work.

![Search field and icons from my original collection](/assets/blog/trace-logos-case/archive.png "This archive uses the icons and search terms I saved on May 19, 2026. I built this interface later.")

In the [archived collection](/rafael-mansurov/collection-2026-05-19.json), the Russian nickname “телега” appears alongside the layer name `Icon/Social/Telegram`. With dozens of tiny icons in a [Figma](../../logos/design/figma/) file, a descriptive name makes the right layer much easier to find.

## One logo can have several versions

A square icon fits a contact button. That same icon can look out of place next to several wide wordmarks in a row of partners. I wanted to compare both versions and choose the one that worked in the layout.

I gave each brand a single page and added variants to it. You can compare proportions, choose a symbol or a full logo, change the color and take the file. If I add another version, it lives at the same address.

:::widget logo-full
social/telegram
travel/aviasales
:::

Even counting the logos took some thought. My list included entries for assets I still planned to add. On [May 20 I fixed the counter](https://github.com/arturablyazov5-glitch/trace-logos/commit/7c485dfee65) to count available items. The [May 31 catalog](https://github.com/arturablyazov5-glitch/trace-logos/blob/5a811f14a514ef2ba98b9043c150f00dd8b86829/logos.json) contained 440 records. Only 288 were ready to download.

I split the data into categories. Each record holds a name, alternative spellings, a file path and a source URL when I have one. I use these records for the website and the [public catalog for developers](/logos.json). When a logo changes, I update the record and the artwork. The next build carries that change through the site.

![The catalog grew from 84 icons on May 19 to 2,161 logos on December 25, 2026](/assets/blog/trace-logos-case/catalog-en.svg "Catalog snapshots from 2026. Between November 10 and November 25, the number of available logos grew from 819 to 1,507.")

The biggest jump came when I [added 688 logos on November 25](https://github.com/arturablyazov5-glitch/trace-logos/blob/2c2b68f4503c411e17a5def3f6b76779cd621d01/logos.json). Counting files would have included color variants and previews. I used [catalog snapshots](/assets/blog/trace-logos-case/catalog.csv) and the [December 25 MCP response](/assets/blog/trace-logos-case/mcp-catalog.json) instead. The server reported 2,161 logos and 1,918 [emoji](../../emoji/). The chart covers logos only.

## Why I gave each logo a page

My nickname search worked once I was in the catalog. Someone using a search engine had already entered a query before reaching my site. Sending that person to the homepage would make them type it again.

On [May 27 I added logo and category pages](https://github.com/arturablyazov5-glitch/trace-logos/commit/bcf2516c2bec33bce2f3c956e3569805968fb523). The [messenger's own page](../../logos/social/telegram/) shows the logo, variants and export controls in one place. A designer can send the link straight to a colleague who needs the asset.

Someone designing a checkout might want a [set of payment logos](../../collections/payment-systems/) instead. A designer troubleshooting an unexpected change in size might need [instructions for pasting a vector](../kak-vstavit-logotip-v-figma/). I linked individual pages, collections and guides so people could move between them as they worked.

### What a crawler sees

I generate HTML for each address at build time. The server response already includes the title, description, heading and file links. You can check the page source with JavaScript disabled.

Each language version has its own `canonical` URL, with `hreflang` links connecting translations. I describe the image in structured data and list logo pages and images in the [sitemap](/sitemap.xml). My build checks for duplicate URLs, missing headings and broken file references.

I also check what search engines report. [Google Search Console](../../logos/search/google/) flagged pages as “Discovered – currently not indexed”. The search engine knew about those URLs but hadn't added them to the index. On October 12 I received confirmation that 1,892 pages had passed validation for this issue.

![Validation notice covering 1,892 pages on trace-logos.ru](/assets/blog/trace-logos-case/indexing.png "Part of the October 12, 2026 Search Console email. This count refers to a specific validation check. The total number of indexed pages varies.")

## How organic traffic grew

I added [Yandex Metrica](../../logos/ads/yandexmetrika/) on [June 12, 2026](https://github.com/arturablyazov5-glitch/trace-logos/commit/ffc464cf6fa). I compared five complete months, July 1 through November 30. The site received 118,194 visits during that period, including **90,921 from organic search**.

![Monthly visits from search engines, July through November 2026](/assets/blog/trace-logos-case/organic-en.svg "Metrica recorded 11.6 times as many organic visits in November as in July. June and December are partial months.")

| Month | All search engines | Yandex | Google |
| --- | --- | --- | --- |
| July | 2,562 | 2,409 | 142 |
| August | 11,980 | 11,254 | 694 |
| September | 21,190 | 17,469 | 3,597 |
| October | 25,401 | 21,473 | 3,661 |
| November | 29,788 | 24,167 | 5,231 |

The first numeric column includes other engines, which accounted for 390 visits in November. The 29,788 visits that month came from 25,843 visitors. I used last-click attribution, Moscow time and bot filtering. The [five-month CSV](/assets/blog/trace-logos-case/organic.csv) lists visits and visitors separately.

October caught my attention. Total visits fell from 33,695 in September to 30,772 in October. Direct visits fell from 10,666 to 2,996. Yet organic visits increased by 4,211. [Yandex](../../logos/search/yandex/) alone accounted for 4,004 of those additional visits. Looking at total traffic alone, I could easily have missed the growth in search.

### Where people landed

I looked at [all organic landing pages](/assets/blog/trace-logos-case/entries.csv) over the 28 days from November 27 through December 24, 2026. Of 29,945 visits from search engines, **21,994 visits, or 73.4%, started on an individual logo page**. Just 173 began on a homepage.

![Logo pages received 21,994 search entrances, articles 4,087, collections 962, other pages 2,729 and homepages 173](/assets/blog/trace-logos-case/entries-en.svg "Landing pages in Metrica. Other pages include tools, emoji and catalog sections. Percentages are rounded.")

I grouped paths by page type across languages. The Russian [Max logo page](https://trace-logos.ru/logos/social/max/) alone received 1,623 entrances. Another 1,024 visits started on my [custom emoji guide](https://trace-logos.ru/blog/kak-sdelat-svoi-emodzi-v-telegram/), 521 on the [messaging collection](https://trace-logos.ru/collections/messengers-social/) and 475 on the [watermark tool](https://trace-logos.ru/tools/watermark/).

![Organic landing pages in Yandex Metrica for November 27 through December 24, 2026](/assets/blog/trace-logos-case/metrika-organic-entry-pages.png "The table below the chart shows 29,945 organic visits. The 37,318 visits at the top include all sources over those 28 days. Grouping URLs by path brings the Max page from 1,622 visits to 1,623.")

Now I open an individual page in a fresh tab when I test the site. Someone landing here may never have seen the homepage. Can they tell how to select a variant and copy it into their design on the first try?

## Why two reports pointed in different directions

Search engines count clicks on results. My analytics tool measures visits. For example, in November [Metrica](../../logos/ads/yandexmetrika/) attributed 5,231 visits to [Google](../../logos/search/google/), while the search engine reported 5,655 web clicks.

The gap was wider for [Yandex](../../logos/search/yandex/). Its [Webmaster report](/assets/blog/trace-logos-case/yandex.csv) recorded 759,262 impressions and 35,809 clicks in November. My site analytics attributed 24,167 visits to that search engine for the same month. I use a single analytics tool to measure visits and each engine's own reports to explore queries and pages.

![Daily search clicks in Yandex Webmaster](/assets/blog/trace-logos-case/webmaster-search-clicks.png "Yandex Webmaster recorded 117,809 clicks over the full reporting period, May 19 through December 22, 2026. The first impressions appeared on June 11.")

### Which queries brought people from Google

I compared four complete months from August through November 2026 using Search Console dates in Pacific time. October web clicks fell 3.6% from September. In November clicks rose 38.4% from October.

![August 759 clicks, September 4,237, October 4,085 and November 5,655](/assets/blog/trace-logos-case/search-en.svg "Monthly sums of daily Search Console data. One person can click multiple times.")

| Month in 2026 | Impressions | Clicks | Clicks per 100 impressions |
| --- | --- | --- | --- |
| [August](/assets/blog/trace-logos-case/aug.png) | 55,829 | 759 | 1.36 |
| [September](/assets/blog/trace-logos-case/sep.png) | 354,184 | 4,237 | 1.20 |
| [October](/assets/blog/trace-logos-case/oct.png) | 286,151 | 4,085 | 1.43 |
| [November](/assets/blog/trace-logos-case/nov.png) | 352,798 | 5,655 | 1.60 |

The links in the table open excerpts from the monthly emails. September's email shows about 4,450 clicks. The [daily export](/assets/blog/trace-logos-case/search-daily.csv) for the same month adds up to 4,237. I couldn't establish why the figures differed, so I used the daily export throughout the [monthly comparison](/assets/blog/trace-logos-case/search.csv). The following examples of pages and queries come from the emails.

Two collections led the [August report](/assets/blog/trace-logos-case/aug-pages.png). Marketplace logos received 28 clicks and Russian bank logos received 26. Both pages serve the need I had when I started collecting icons. You can pick up several logos for one section of a site in a single visit.

In [September](/assets/blog/trace-logos-case/sep-pages.png), my [guide to symbols and emoji for usernames](https://trace-logos.ru/blog/simvoly-i-emodzi-dlya-nika/) led with 417 clicks. In [October](/assets/blog/trace-logos-case/oct-pages.png) that fell to 226. Meanwhile the English [Claude page](/en/logos/ai/claude/) gained 85 clicks to reach 132.

In [November](/assets/blog/trace-logos-case/nov-pages.png) that page received 313 clicks. The Russian [Max page](https://trace-logos.ru/logos/social/max/) received 125. Among the [November queries](/assets/blog/trace-logos-case/nov-queries.png), I spotted `claude icon ico` and `claude ico file`, with 25 and 20 clicks respectively.

Those queries gave me a useful interface test. If people specify a format in their search, they should be able to see right away whether I offer it. I check how easily I can spot the export option beside the preview. Neither report tells me which of those visitors actually downloaded an ICO file.

![Google Search Console performance chart showing web clicks and impressions](/assets/blog/trace-logos-case/gsc-performance.png "Web search from May 19 to December 23, 2026, Pacific time. The report shows clicks, impressions, click-through rate and average position.")

The [daily data](/assets/blog/trace-logos-case/search-history.csv) adds up to 22,312 clicks and 1,528,659 impressions over this period. The first available row is June 9. There are no earlier rows in the export.

In December I received a [notice of 7,000 clicks in 28 days](/assets/blog/trace-logos-case/december.png), dated December 18, 2026. That window overlaps November, so I kept it out of the monthly chart.

### A photo tool nearly caught up with my most popular logo

I also compared [two consecutive 28-day periods](/assets/blog/trace-logos-case/web-28d.csv). The site received 4,741 web clicks from October 29 to November 25, 2026 and 8,679 from November 26 to December 23. The watermark removal page surprised me. It went from 2 clicks to 442. Over the same periods, the English [Claude page](/en/logos/ai/claude/) went from 264 to 472.

That comparison helps me decide what to build next. People who already have an image may need help editing it.

## Why the same SVG behaved differently in a design

In June I had two buttons labeled “Copy SVG”. In the catalog I prepared the vector for pasting into [Figma](../../logos/design/figma/). The button on the individual page handled the file differently.

The [June 9 fix](https://github.com/arturablyazov5-glitch/trace-logos/commit/4a7e6c98181ff94785931c2fd4826b931b2b9771) shows how I added a layer name and set the dimensions. I used 32 × 32 pixels for a square icon. For a wide logo I set the height to 24 pixels and calculated the width from the original aspect ratio. Forcing a wordmark into a square would distort it before the designer even pasted it.

Another problem involved spaces in image filenames. On [October 10 I fixed URL encoding](https://github.com/arturablyazov5-glitch/trace-logos/commit/763e7d61853eed92c4031392143d0dfcce800a12) in the sitemap, structured data and embed code. You can easily miss a problem like that if you only look at the preview on the page.

## How I brought the catalog into design tools and chat

Copying a logo still meant switching between a browser and a design file. On May 31 I checked in the [first plugin version](https://github.com/arturablyazov5-glitch/trace-logos/commit/bf1a3b6932a). [The following day](https://github.com/arturablyazov5-glitch/trace-logos/commit/49bb94e1c2e5747f3c843252815b02dbf23117b2) I worked on previews, dragging assets onto the canvas and editing colors. The [Figma plugin](../../tools/figma-plugins/trace-logos/) lets designers choose a variant inside a design file.

Developers work elsewhere. In October I built a [command-line package and a VS Code extension](../../developers/). Try `npx trace-logos search telegram` in a terminal to find an entry. Both tools read the same catalog, so adding a logo doesn't require an extension update.

In December I connected an [MCP server](../../mcp/) to the library so an agent could find files from a chat request. To test it I tried my original Russian nickname “телега” and the English name. Both returned `logos/social/telegram`. The variant list identified the horizontal logo and its available formats. Here's the [December 25 response](/assets/blog/trace-logos-case/mcp-search.json).

Sometimes the only clue I have is a partner's website. I built a [logo search by URL](../../tools/logo-finder/) that checks the catalog first and looks for artwork on the site if needed. With [Aviasales](../../logos/travel/aviasales/), a single URL gets me both the symbol and the full logo.

![Two versions of a logo found using a website address](/assets/blog/logo-finder/en.webp "Logo Finder has separate download controls for each result.")

I wrote up this example in my [guide to finding a logo on a website](../kak-skachat-logotip-s-sajta/).

## Counting downloads and copies

### What visitors from search clicked

I looked at the same 29,945 organic visits from November 27 through December 24, 2026. This time I checked the conversions report in [Metrica](../../logos/ads/yandexmetrika/) for two buttons.

| Button | Visits with a click | Share of visits | Clicks |
| --- | --- | --- | --- |
| Copy SVG | 2,955 | 9.87% | 4,646 |
| Download SVG | 463 | 1.55% | 1,116 |

Someone clicked Copy SVG in nearly one out of ten organic visits. Visits with a copy click were 6.4 times as common as visits with a download click. That's why I test what actually appears on the canvas after pasting. A click alone can't tell me whether the paste or file transfer succeeded.

The [figures in this table](/assets/blog/trace-logos-case/svg-goals.csv) were transcribed from the Metrica interface. Someone could click repeatedly or use both buttons in one visit, so I report the shares separately.

### Downloads and copies across all traffic sources

I record downloads, clipboard copies and embed code separately in [Supabase](../../logos/dev/supabase/). While writing this case study I checked the dashboard total against the breakdown by format. It showed 142,843 exports. Calling every one of them a download would inflate the result.

![Dashboard showing 142,843 total exports](/assets/blog/trace-logos-case/exports.png "Internal report captured on December 25, 2026 at 03:13 Moscow time. The cumulative report includes historical entries, so its list differs from the current catalog.")

By that point I counted **113,530 file downloads and 28,379 SVG or PNG clipboard copies**. I excluded 933 embed code copies and one symbol copy. That left 141,909 logo downloads and copies. You can check the [breakdown by format](/assets/blog/trace-logos-case/exports.csv). The counter doesn't store its exact start date.

Roughly one in five actions was a clipboard copy. That's a good reason for me to test pasting into a design as carefully as I test downloading a file. Dividing those actions by search clicks would give a misleading conversion rate. The counter covers every traffic source and a different time period.

## What I take into client projects

When we discuss a new website, I ask for an actual customer query and the result that customer needs. Suppose someone wants a technical drawing and knows the part number. I'll open the part page on my phone, select the right model and try to download the drawing. If I have to enter the part number again, I've found something to fix.

I'd track organic entrances and visits with a drawing download separately. After launch I could then investigate where people stop. That's the same small test that started my catalog. I wanted to type one familiar word and paste the right icon into my design.

If you're planning a website, here's [how I work with clients, in Russian](/rafael-mansurov/#cooperation).
