---
title: Экологичный веб‑дизайн. Как измерить и сократить трафик сайта
title_en: Sustainable web design. How to measure and reduce data transfer
description: Считаем, сколько данных передаёт сайт при первом и повторном визите. На примере каталога выбираем, что изменить в шапке, карточках и галерее.
description_en: Measure what a site transfers on first and repeat visits. Use a sample catalogue to prioritise changes to the header, product cards and gallery.
date: 2026-07-26
updated: 2026-12-27
slug: ekologichnyj-veb-dizajn
tags: Дизайн, Оптимизация, Веб
tags_en: Design, Optimization, Web
figure: example.webp 1440x810
---

Логотип в шапке весит 300 КБ. Разработчик нашёл векторный оригинал на 10 КБ. Если за месяц сайт набирает сто тысяч просмотров, сколько трафика сэкономит замена? Ответ «29 ГБ» верен при одном условии. Каждый просмотр должен вызывать полную передачу картинки по сети.

Откройте второй товар в том же магазине. Шапка на месте, но браузер мог взять изображение из памяти. Зато под фотографией товара появились двадцать новых миниатюр. Пока дизайнер чистит контуры логотипа, посетитель скачивает целую витрину. Выбрать, чем заняться в первую очередь, поможет запись одного похода по магазину.

## Что именно можно измерить на своём сайте

Экологичный веб‑дизайн начинается с вопроса о расходе ресурсов. Чтобы человек мог выбрать товар, сервер хранит и отдаёт фотографии, сеть передаёт данные, а устройство декодирует изображения и рисует страницу. Часть работы можно исключить. Например, покупателю, который заглянул за размером ботинок, вряд ли понадобится видео о производстве каждой пары из раздела рекомендаций.

У каждого участника своя часть расходов. В браузере вы увидите, какие файлы он запросил и сколько байтов получил. На сервере можно посчитать, сколько раз тот готовил одну и ту же миниатюру. На телефоне удастся проверить, продолжает ли проигрываться ролик после того, как человек прокрутил страницу. Одним счётчиком эти наблюдения не заменить.

Начнём с трафика. Его удобно измерять до и после правки на одной машине. По логу браузера нельзя узнать, из каких источников дата‑центр получил электричество, сколько энергии ушло на охлаждение и какую долю общей нагрузки сети отнести к посещению. Поэтому в результате этой работы будут килобайты на один выбор товара. Для оценки выбросов потребовалась бы отдельная модель с явно указанными допущениями.

Сформулируйте задание для проверки так, чтобы его мог повторить коллега. Допустим, покупатель открывает каталог из закладки, выбирает коричневые ботинки, изучает таблицу размеров, возвращается назад и открывает вторую пару. Увидеть подошву крупно ему нужно только у второй. На этом заканчиваем запись. Все числа в разборе условны, их можно заменить показаниями вашего браузера.

## Как записать первый визит и не испортить второй

Откройте инструменты разработчика в [Chrome](../../logos/search/chrome/) до перехода на сайт. На вкладке Network включите Preserve log, чтобы переход на другую страницу не стирал предыдущие строки. Зафиксируйте ширину окна, масштаб, плотность пикселей и способ подключения. Если сайт показывает разные подборки случайным образом, возьмите для пробы раздел с постоянным составом товаров.

Начните в новом профиле без истории посещений этого магазина. Оставьте флажок Disable cache снятым. Браузер получит файлы при первом открытии и сможет использовать их дальше по ходу покупки. Отдельный прогон с отключённым кэшем пригодится для диагностики. Если оставить флажок включённым на всём пути, получится искусственная серия первых визитов.

Запишите время начала и конца каждого действия. Внизу панели посмотрите общий объём передачи без фильтра. Затем выберите изображения и посмотрите, какую долю они занимают. В [справочнике по панели Network](https://developer.chrome.com/docs/devtools/network/reference/) есть описание столбцов, фильтров и строки итогов. Числа внизу меняются при фильтрации, поэтому рядом с цифрой в блокноте укажите, какие запросы вы видели.

Найдите файл из шапки. Сравните его полный адрес на первой и второй странице, статус ответа и данные в столбце Size. Пометка о загрузке с диска или из памяти объясняет, почему на экране появился логотип, хотя переданных байтов у этой картинки нет. Ответ со статусом 304 означает, что браузер связался с сервером для проверки и может использовать сохранённую копию. В этом случае по сети прошли заголовки.

:::tip Если строка логотипа не нашлась
Выберите картинку на самой странице через инспектор. Посмотрите, есть ли у неё отдельный адрес. Встроенный в разметку SVG приедет вместе с HTML. Картинка в виде строки данных может оказаться внутри файла стилей. Переключитесь на соответствующий документ и оцените его размер при передаче. Одна и та же встроенная разметка в нескольких документах попадёт в каждый из них.
:::

Теперь очистите список запросов в панели, оставив данные сайта в браузере. Начните маршрут заново обычным переходом по закладке. Сделайте те же остановки и откройте ту же фотографию. Не пользуйтесь принудительным обновлением страницы. У вас появились две записи, по которым можно отличить разовую загрузку от повторяющихся расходов.

## Сколько даёт замена одной картинки

Вернёмся к 300 КБ в шапке. Для простоты примем десятичные единицы и будем считать только размеры переданных тел ответов. Предположим, что оба файла хранятся одинаково долго, браузер запрашивает их в одних и тех же ситуациях и размер вектора уже учитывает сжатие при передаче. При каждой полной загрузке разница составит 290 КБ.

| Что произошло за месяц | Полных передач | Разница |
|---|---|---|
| Файл скачали при каждом просмотре | 100 000 | 29 ГБ |
| Одна загрузка на пять просмотров | 20 000 | 5,8 ГБ |
| Большинство посетителей вернулось с сохранённой копией, полных загрузок оказалось пять тысяч | 5 000 | 1,45 ГБ |

Какая строка ближе к вашему магазину? По двум локальным записям этого определить нельзя. Попросите у команды агрегированные данные за тот же месяц по адресу картинки, размеру ответа и статусу. Если файлы раздаёт сеть доставки контента, нужны данные с той стороны, которая отвечает посетителям. Центральный сервер может отдать один экземпляр промежуточному узлу, а тот обслужит множество покупателей.

![Экономия трафика при 100 000, 20 000 и 5 000 загрузок](/assets/blog/ekologichnyj-veb-dizajn/example.webp "Каждая полная загрузка стала легче на 290 КБ. Чтобы получить 29 ГБ экономии, таких загрузок должно быть сто тысяч.")

Разделите обычные полные ответы и ответы без тела. Если сервер выдаёт несколько размеров или форматов по одному адресу, сравните фактические объёмы каждой группы. При отсутствии статистики так и оставьте в расчёте несколько сценариев. Для выбора между двумя задачами иногда достаточно знать, при каком количестве скачиваний они сравняются.

Скажем, двадцать миниатюр рекомендаций весят по 45 КБ. После подготовки нужного размера каждая займёт 16 КБ. Полная загрузка ряда сэкономит 580 КБ. Это ровно две замены логотипа по 290 КБ. Если за месяц ряд целиком скачивают хотя бы десять тысяч раз, результат сравним с заменой логотипа во второй строке таблицы.

Но в записи телефона видны только четыре миниатюры, остальные ждут прокрутки. Умножать 580 КБ на число открытий товара снова было бы ошибкой. Сложите фактические передачи отдельных миниатюр. При четырёх полных загрузках выигрыш за показ составит 116 КБ. Теперь есть повод проверить, сколько покупателей доходит до этого ряда и какие картинки приезжают раньше времени.

## Где в каталоге прячутся оригиналы

Отсортируйте изображения по переданному объёму. Откройте самое тяжёлое и найдите его на странице. В нашем примере фотография подошвы шириной 2400 пикселей стоит в полоске под главным снимком. Её ширина на экране составляет 80 пикселей CSS. По нажатию открывается крупный план, поэтому разработчик решил использовать один файл в обоих местах.

Подготовьте пробную миниатюру шириной 160 пикселей для проверки на экране с плотностью два физических пикселя на один пиксель CSS. Большой файл пусть загружается при открытии крупного плана. Повторите маршрут. На первой карточке покупатель теперь получает только маленькую подошву. На второй он скачает оба файла. Стоит проверить, как часто такое удвоение оправданно.

Допустим, оригинал занимает 600 КБ, а миниатюра 20 КБ. Из ста покупателей десять раскрывают фото. При прежней схеме на сто первых посещений карточки уходило 60 МБ. При новой уйдёт 2 МБ на миниатюры и 6 МБ на десять оригиналов. Если же каждый покупатель откроет снимок, выйдет 62 МБ и добавится ожидание при нажатии. От частоты действия зависит само решение.

Узнать, какой вариант картинки браузер выбрал из предложенных, можно по свойству `currentSrc` у элемента изображения. Сравните адрес с записью в панели. Если на узком экране всё равно скачивается широкий снимок, проверьте описание размеров в `sizes` и фактическую ширину колонки. Сначала исправьте расхождение. [Сравнивать WebP с другими форматами](../chto-takoe-webp/) удобнее уже на одинаковых размерах.

С фотографией на первом экране поступите иначе. Отложенная загрузка может задержать момент, когда станут видны сами ботинки. Спросите участника пробы, когда он смог различить материал и выбрать цвет. Запишите этот момент вместе с объёмом передачи. Уменьшение трафика мало поможет человеку, который вынужден открывать крупный план каждой пары из‑за смазанных деталей.

### Почему картинка загружается дважды

В журнале одной карточки могут оказаться два снимка с разными адресами и одинаковым содержанием. Сначала раскройте столбец Initiator. По нему можно найти документ или скрипт, который вызвал запрос. В нашем примере в исходном HTML стояла фотография чёрной пары. После загрузки скрипт восстановил выбор покупателя и подставил коричневую пару. Человек заметил только второй снимок.

Проверьте это предположение на чистом профиле и после выбора цвета. Если второй запрос появляется только при возвращении, попробуйте сохранить выбранный цвет в адресе товарной страницы и сразу показать соответствующее фото. Откройте ссылку из закладки и убедитесь, что цвет остался верным. Эта правка заодно поможет тому, кто отправляет близким ссылку на конкретную пару.

У похожего симптома может быть другая причина. Страница заранее просит загрузить большую картинку, а потом браузер выбирает маленькую из набора для разных экранов. Найдите подсказку предварительной загрузки в исходном документе. На пробной странице согласуйте её с выбором размеров или уберите и повторите замер. Сравните время появления главного фото. Подсказка могла помогать широкому экрану, поэтому повторите опыт и на нём.

## Когда стоит вернуться к логотипу

Посмотрите на адреса одинаковой эмблемы в шапке и подвале. В условном магазине у них разные имена из‑за двух независимых экспортов. Сначала сравните рисунки, поля и цвет на обеих подложках. Если содержимое совпадает, дайте обоим местам общий адрес. После изменения проверьте журнал повторно. Правила хранения и повторной проверки зависят от [настроек HTTP‑кэширования](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).

Если картинка меняет адрес при каждом открытии страницы из‑за метки текущего времени, обсудите с разработчиком версию, привязанную к содержимому файла. У обновлённого знака появится новый адрес. Давно сохранённые страницы при этом могут продолжать ссылаться на старый. Прежде чем убирать файл с сервера, проверьте, где ещё он используется.

Для простой геометрии сравните [SVG и PNG](../svg-ili-png-dlya-logotipa/). Возьмите исходные контуры у дизайнера. Если поместить тяжёлую фотографию внутрь SVG, данные фотографии останутся внутри. Откройте вектор в текстовом виде и поищите встроенные изображения. Когда основную часть занимают длинные описания кривых, попробуйте [оптимизацию SVG](../kak-optimizirovat-svg/) на копии.

Сверьте форму самых мелких букв, маски и границы рисунка на белой и тёмной подложках. Если растр нужен из‑за фактуры или требований площадки, посмотрите, [как уменьшить вес PNG](../kak-umenshit-ves-png/) без изменения видимого рисунка. Сравнивайте то, что браузер получил по сети. Размеры файлов в папке дизайнера могут дать другой порядок из‑за сжатия на сервере.

В [каталоге Trace Logos](../../logos/) можно увидеть разделение этих задач. В сетке показываем небольшие превью, а для скачивания оставляем исходные файлы. Откройте сначала сетку, затем отдельный знак и проследите за запросами. Для своего магазина повторите опыт с витриной и крупным планом. Так вы проверите, в какой момент покупатель действительно платит трафиком за подробности.

:::warning Что останется за пределами таблицы
Одинаковый объём передачи может скрывать разную работу устройства. Сравните неподвижную обложку ролика и автоматическое воспроизведение уже загруженного видео. Оставьте страницу открытой после прокрутки, проверьте воспроизведение и активность процессора. Если ролик продолжает играть вне поля зрения, проверьте вариант с запуском по нажатию. Запишите это отдельным наблюдением.
:::

### С чего начать на странице с обложкой и значком

Мы взвесили два файла из этого блога и каталога. Обложка [статьи о WebP](../chto-takoe-webp/) размером 1200 × 675 пикселей занимает на диске 115 582 байта. Векторный [значок ВКонтакте](../../logos/social/vk/) занимает 409 байт. Если уменьшить вес обложки на 1%, сэкономим около 1 156 байт. Это почти втрое больше, чем если убрать значок целиком.

Теперь представьте, что обложка уже в кеше, а код страницы подставляет в адрес значка новую случайную строку при каждом переходе. Во втором просмотре экономию даст стабильный адрес. Поэтому укажите рядом с цифрами, что именно вы измеряли. Размер папки, первая загрузка и повторный визит отвечают на разные вопросы.

## Как сохранить результат после смены коллекции

Оставьте редактору пример карточки с подписанными размерами для сетки, галереи и увеличения. Укажите, из какого оригинала получены изображения и какие детали нужно различать на маленькой версии. Для наших ботинок это строчка на носке, фактура кожи и цвет шнурков. У следующей коллекции будут свои признаки, поэтому редактору пригодится способ сравнения.

Задайте предел для конкретного маршрута по результатам удачной пробы. Допустим, после правок первый выбор двух пар занял 2,4 МБ, повторный 400 КБ. Запишите рядом, на каком телефоне открывали магазин и какую фотографию увеличивали. Одна цифра без этих условий мало скажет коллеге через месяц.

Когда выйдет новая коллекция, повторите маршрут и сравните первые строки списка по объёму передачи. Если вернулся оригинал подошвы, откройте шаблон карточки. Если вырос только повторный визит, начните с адресов и заголовков ответов. А если трафик остался прежним, но покупатель увеличивает каждую пару, посмотрите вместе с ним на миниатюры. Возможно, на этот раз стоит вернуть снимку часть сэкономленных килобайтов.

---EN---

The logo in your site header weighs 300 KB. A developer has found a 10 KB vector original. If the site gets a hundred thousand page views a month, how much data will the switch save? The answer "29 GB" holds on one condition. Every page view has to trigger a full transfer of the image over the network.

Open a second product in the same store. The header is still there, but the browser may have retrieved the image from memory. Meanwhile, twenty new thumbnails have appeared under the product photo. While the designer cleans up logo paths, the shopper downloads an entire display of goods. A recording of one shopping trip can help you decide what to tackle first.

## What you can measure on your own site

Sustainable web design starts with a question about resources. For someone to choose a product, a server stores and serves photographs, the network carries data and a device decodes images and draws the page. We can eliminate some of that work. A shopper checking a boot size probably has little use for a video about the making of every pair in the recommendations.

Each part of the system has its own costs. In the browser you can see which files it requested and how many bytes it received. On the server you can count how many times it generated the same thumbnail. On a phone you can check whether a clip keeps playing after someone scrolls past it. No single counter covers all three observations.

Let's start with data transfer. It's easy to measure before and after a change on the same machine. A browser log can't tell you where a data center got its electricity, how much energy went into cooling or how much of the network's shared load to attribute to one visit. Our result will be kilobytes for one product selection. Estimating emissions would require a separate model with explicit assumptions.

Write a test task a colleague can repeat. Suppose a shopper opens the catalog from a bookmark, picks a pair of brown boots, checks the size chart, goes back and opens a second pair. They need a close-up of the sole only for that second pair. Stop recording there. All figures below are illustrative. Substitute readings from your browser as you go.

## How to record a first visit without spoiling the second

Open developer tools in [Chrome](../../logos/search/chrome/) before visiting the site. On the Network panel, turn on Preserve log so moving to another page keeps earlier rows. Record the window width, zoom, pixel density and connection type. If the site displays random selections, pick a section with a stable set of products for this test.

Start in a new profile with no previous visits to this shop. Leave Disable cache unchecked. The browser will fetch files on the first page and can reuse them during the purchase. A separate run with caching disabled can help with diagnosis. Leave it disabled for the whole trip and you'll create an artificial series of first visits.

Note when each action starts and ends. At the bottom of the panel, check total transfer with no filter. Then select images and check their share. The [Network panel reference](https://developer.chrome.com/docs/devtools/network/reference/) describes columns, filters and the summary bar. Filtering changes the figures at the bottom, so note which requests you were looking at alongside each number.

Find the header file. Compare the full address on the first and second pages, the response status and the Size column. A disk or memory cache label explains why a logo appeared on screen without transferring any image bytes. A 304 response means the browser contacted the server to check and can reuse a saved copy. Headers still traveled over the network.

:::tip If you can't find a row for the logo
Select the image on the page with the inspector. See whether it has a separate address. Inline SVG comes with the HTML. An image encoded as a data URL might live inside a stylesheet. Switch to the corresponding document and check its transfer size. The same inline markup repeated in several documents will travel with each of them.
:::

Now clear the list of requests in the panel while keeping the site's data in the browser. Start the route again with a regular visit from the bookmark. Make the same stops and open the same photograph. Avoid a hard reload. You now have two recordings to help separate one-time downloads from recurring costs.

## How much one image replacement saves

Back to the 300 KB header image. For simplicity we'll use decimal units and count only transferred response bodies. Suppose both files stay in the cache equally long, the browser requests them in the same circumstances and the size of the vector already reflects transfer compression. Each full download saves 290 KB.

| What happened during the month | Full transfers | Difference |
|---|---|---|
| A download on every page view | 100,000 | 29 GB |
| One download per five views | 20,000 | 5.8 GB |
| Most visitors returned with a saved copy, leaving five thousand full downloads | 5,000 | 1.45 GB |

Which row comes closest to your shop? Two local recordings can't tell you. Ask the team for aggregate data for the same month by image URL, response size and status. If a content delivery network serves the files, get data from the side that responds to visitors. An origin server may send one copy to an intermediate node that serves many shoppers.

![Data saved over 100,000, 20,000 and 5,000 downloads](/assets/blog/ekologichnyj-veb-dizajn/example.webp "Each full download saves 290 KB. It takes 100,000 of those downloads to save 29 GB.")

Separate ordinary full responses from responses without a body. If the server delivers several sizes or formats at one URL, compare actual volumes for each group. Without statistics, keep several scenarios in the calculation. Sometimes you can choose between tasks just by knowing how many downloads would bring their benefits level.

Say twenty recommendation thumbnails weigh 45 KB each. At the right dimensions each will take 16 KB. Loading the entire row saves 580 KB. That's exactly two 290 KB logo savings. If shoppers download the entire row ten thousand times a month, the result matches the logo replacement in the second row of the table.

But the phone recording shows only four thumbnails. The rest are waiting for someone to scroll. Multiplying 580 KB by the product view count would repeat our original mistake. Add up the actual transfers of individual thumbnails. With four full downloads you save 116 KB per view. Now it's worth checking how many shoppers reach that row and which pictures arrive too early.

## Where full-size originals hide in a catalog

Sort images by transferred size. Open the heaviest and find it on the page. In our example a 2,400-pixel-wide photo of the sole sits in a strip below the main picture. It displays at 80 CSS pixels wide. Clicking opens a close-up, so the developer decided to use one file in both places.

Prepare a test thumbnail 160 pixels wide for a display with two physical pixels per CSS pixel. Let the large file load when someone opens the close-up. Repeat the trip. On the first product page the shopper now gets only the small sole image. On the second they download both files. Find out how often the extra download pays off.

Suppose the original is 600 KB and the thumbnail is 20 KB. Ten shoppers out of a hundred expand the photo. The previous arrangement took 60 MB for a hundred first visits to the product page. The new one takes 2 MB for thumbnails and 6 MB for ten originals. If every shopper opens the photo, however, the total becomes 62 MB with an extra wait on click. The decision depends on how often people take that action.

To see which image the browser picked from the available options, inspect the image element's `currentSrc` property. Compare the URL with the panel entry. If a narrow screen still gets a wide shot, check the description in `sizes` against the actual column width. Fix the mismatch first. It's easier to [compare WebP with other formats](../chto-takoe-webp/) at equal dimensions.

Treat the main image visible on arrival differently. Lazy loading may delay the moment shoppers can see the boots themselves. Ask a test participant when they could tell the material and choose a color. Record that point alongside transfer size. Saving data helps little if blurred details force someone to open a close-up of every pair.

### Why a picture downloads twice

The log for a single product may contain two pictures with different addresses and identical content. Expand the Initiator column first. It helps identify the document or script that triggered the request. In our example the initial HTML contained a photo of a black pair. After loading, a script restored the shopper's selection and substituted the brown pair. The shopper noticed only the second photo.

Test that explanation with a clean profile and after selecting a color. If the second request appears only on a return visit, try storing the selected color in the product URL and showing the corresponding photo immediately. Open the bookmarked link and check that the correct color remains. This change also helps people sharing a link to a particular pair with family or friends.

A similar symptom can have a different cause. The page asks for a big picture in advance and the browser later chooses a smaller one from a responsive set. Find the preload hint in the original document. On a test page, align it with the size selection or remove it and measure again. Compare the time the main photograph appears. The hint may have helped wide screens, so repeat the experiment on one too.

## When to return to the logo

Look at the URLs of the same emblem in the header and footer. In our fictional shop they have different names because two people exported them independently. Compare the drawings, margins and colors against both backgrounds first. If the contents match, use a shared address for both locations. Check the log again after the change. Storage and revalidation depend on [HTTP caching settings](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).

If the image gets a new address on every visit because of a current timestamp, discuss a version tied to file contents with your developer. An updated logo will get a new address. Pages saved long ago may still refer to the old one. Check where else the file is in use before removing it from the server.

For simple geometry, compare [SVG and PNG](../svg-ili-png-dlya-logotipa/). Get the original paths from the designer. Embedding a heavy photograph in SVG keeps the photo data inside it. Open the vector file as text and look for embedded images. When lengthy path descriptions account for most of the file, try [optimizing the SVG](../kak-optimizirovat-svg/) on a copy.

Compare the smallest letters, masks and edges on white and dark backgrounds. If texture or a platform requirement calls for raster artwork, see [how to reduce PNG size](../kak-umenshit-ves-png/) while preserving the visible design. Compare what the browser actually received over the network. Server compression can change the ranking you'd get by looking at file sizes in a designer's folder.

The [Trace Logos catalog](../../logos/) illustrates this division of labor. We display small previews in the grid and keep original files available for download. Open the grid first, then an individual mark, and watch the requests. Repeat the experiment in your store with the product grid and a close-up. That shows you exactly when shoppers spend data on detail.

:::warning What the table leaves out
The same transfer volume can conceal different amounts of work on the device. Compare a static poster with autoplay of a video that's already downloaded. Leave the page open after scrolling past it and check playback and CPU activity. If the clip keeps playing out of sight, test a click-to-play version. Record that as a separate observation.
:::

### Which file deserves attention on a page with a cover and an icon?

We weighed two assets from our blog and catalog. The 1200 × 675 cover of our [WebP article](../chto-takoe-webp/) takes 115,582 bytes on disk. The [VK vector icon](../../logos/social/vk/) takes 409 bytes. Trimming 1% off the cover saves about 1,156 bytes, nearly three times the size of the entire icon.

Now imagine the cover is cached and the page adds a random string to the icon URL on every visit. On the next page view a stable URL could save a transfer. Label your measurements. The size of an asset folder, a first visit and a repeat visit answer different questions.

## How to keep the improvements when the collection changes

Give the editor a sample product page with dimensions labeled for the grid, gallery and zoom views. Identify the original each image came from and the details people need to see in the small version. For our boots those are the stitching on the toe, leather texture and lace color. The next collection will have its own distinguishing features, so the editor needs a way to compare versions.

Set a limit for a specific journey using the results of a successful trial. Say that after the changes, browsing two pairs took 2.4 MB on a first visit and 400 KB on a repeat. Record which phone you used and which photo you enlarged. A single number without those conditions will tell a colleague little in a month's time.

When the new collection launches, repeat the route and compare the largest transfers at the top of the list. If the original sole photograph returns, open the product template. If only repeat visits grew, start with URLs and response headers. If traffic stayed level but the shopper zooms in on every pair, look at the thumbnails together. This time it might be worth giving the photograph some of those kilobytes back.
