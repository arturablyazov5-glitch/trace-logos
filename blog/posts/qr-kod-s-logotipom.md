---
title: Как сделать QR‑код с логотипом и проверить его перед печатью
title_en: How to add a logo to a QR code and test the print
description: Готовим два образца одного QR‑кода, рассчитываем поля в миллиметрах и проверяем на телефонах, что мешает камере прочитать адрес
description_en: Make a plain QR code and a branded version, calculate the margins in millimetres and use phone tests to find out why a scan fails.
date: 2026-10-25
updated: 2026-12-27
slug: qr-kod-s-logotipom
tags: QR-код, Брендинг, Инструкции
tags_en: QR Code, Branding, How-To
figure: example.webp 1440x810
---

Сохраните QR‑код до того, как поставите на него логотип. Напечатайте чистый квадрат рядом с фирменным вариантом в одинаковом размере. Когда камера откажется читать визитку, эта пара за минуту подскажет, стоит ли уменьшать знак или нужно разбираться с самой печатью.

Допустим, вы готовите карточку участника выставки. Человек у стенда хочет открыть каталог изделий и сохранить ссылку. На обороте есть место под квадрат со стороной 24 миллиметра. Организатор просит поставить в центр эмблему мастерской. Разберём этот условный заказ от выбора адреса до приёмки файла. Все размеры в примере относятся к нашей карточке.

:::note Сначала выберите место для знака
Самый предсказуемый вариант для печати оставляет рисунок кода целым. Поместите эмблему над подписью за пределами свободного поля. Если заказчик хочет увидеть её внутри сетки, подготовьте такую версию для сравнения и сохраните возможность вернуться к первой.
:::

## Что записать в код, чтобы поместиться на визитке

Начните с телефона. Откройте страницу каталога без входа в аккаунт и попробуйте найти изделие со стенда. Возможно, отдел продаж прислал адрес общей витрины, где нужная серия находится на пятой странице. Попросите ссылку прямо на серию. Подпись «Открыть серию светильников» теперь можно проверить буквально.

Вставьте адрес целиком вместе с протоколом HTTPS в поле для ссылки. Проверьте, что при копировании не попали пробел в конце строки, закрывающая скобка из письма или точка из предложения. Перед созданием рисунка откройте вставленный адрес ещё раз в отдельном окне. Зафиксируйте эту строку в задании типографии рядом с названием макета.

Длинный адрес с параметрами рекламной кампании может потребовать более плотной сетки. Если у мастерской есть собственный сайт, обсудите короткий путь на её домене. Пусть он открывает нужный раздел или перенаправляет на длинную ссылку. Во втором случае проверьте оба адреса. Сотрудник, который отвечает за сайт, должен знать, куда направить посетителей после окончания выставки.

Короткая ссылка стороннего сервиса добавляет зависимость от этого сервиса. Прочитайте условия работы после пробного периода и проверьте, какой домен камера показывает до перехода. У напечатанного статического кода содержимое останется прежним. Возможность позже поменять страницу появляется благодаря управлению адресом, на который ведёт ссылка.

Иногда посетителю нужен телефон мастера прямо на месте, где связь с интернетом пропадает. Подумайте, стоит ли добавить номер обычным текстом. Можно записать контактную карточку прямо в QR‑код, но тогда сравните плотность новой сетки и проверьте, как разные телефоны разбирают поля контакта. Для нашей выставки сохраняем ссылку на серию и печатаем короткий адрес рядом.

Разложите контакты на обороте и распечатайте [макет визитки в натуральную величину](../logotip-dlya-vizitki/). Оставьте короткий адрес рядом с квадратом. Если посетитель захочет открыть страницу на компьютере, ему будет что набрать.

## Как получить два сравнимых файла

Для пробы подойдёт генератор с загрузкой своей картинки и экспортом в SVG, например [QRCode Monkey](https://www.qrcode-monkey.com/). Выберите URL, вставьте адрес, оставьте чёрные квадраты на белом фоне и создайте первый код. Скачайте его, откройте за пределами генератора и прочитайте камерой. Сверьте показанный адрес с заданием.

Подготовьте компактный символ. У полной надписи с мелкой припиской в центре кода останется место на несколько штрихов. Посмотрите, чем отличаются [знак и полная версия логотипа](../vidy-logotipov/), или сравните варианты в [каталоге](../../logos/). Для мастерской возьмём условный силуэт лампы без подписи, подвеса и тонких лучей.

![Один QR‑код до и после добавления знака в центр](/assets/blog/qr-kod-s-logotipom/example.webp "Оба кода ведут на главную Trace Logos. Попробуйте отсканировать их с одной дистанции, а затем отодвиньте экран.")

Если генератор даёт выбрать уровень коррекции, для эксперимента с перекрытием задайте H до сохранения обоих образцов. Если настройка скрыта, выясните по документации, какой режим применяется при добавлении логотипа. Нельзя считать, что любое приложение автоматически выбрало H. Для точного сравнения можно взять уже сохранённый код с известным уровнем и сделать копию в редакторе.

Добавьте логотип через раздел Add Logo Image или расположите его в копии поверх сетки отдельным слоем. Посмотрите, что оказалось под прозрачными частями рисунка. Если между штрихами лампы видны чёрные квадраты, попробуйте светлую подложку. При оценке перекрытия учитывайте всю подложку вплоть до внешнего края, включая белые поля исходного файла.

Наложите два экспорта друг на друга, переключая видимость верхнего слоя. Вне области эмблемы сетки должны совпасть, если вы хотите проверить влияние только рисунка. Генератор может заново выбрать расположение тёмных клеток при создании второго кода. Оба кода способны хранить один адрес. Для чистоты опыта вернитесь к копии первого экспорта и сравните варианты с одним и тем же узором.

## Почему нельзя закрыть четверть квадрата

Маленькая клетка сетки называется модулем. Сканер находит рисунок, определяет положение сетки и считывает значения модулей. Для восстановления данных QR‑код содержит дополнительные сведения. Коррекция Рида — Соломона работает с группами битов, которые называют кодовыми словами. В QR‑коде одно такое слово содержит восемь битов.

В [описании коррекции ошибок](https://www.qrcode.com/en/about/error_correction.html) разработчик формата приводит ориентиры относительно общего числа кодовых слов. Эти значения помогают сравнить уровни при выборе настроек генератора.

| Уровень | Примерная доля восстанавливаемых кодовых слов |
|---|---|
| L | 7% |
| M | 15% |
| Q | 25% |
| H | 30% |

Один и тот же белый квадрат может закрыть несколько битов одного слова или затронуть части разных слов. Положение имеет значение. К тому же часть сетки нужна камере, чтобы найти код и разобраться в его устройстве. Ошибку на этом этапе запас данных может вообще не успеть исправить.

:::warning Проценты не задают размер логотипа
Если подложка занимает пятую часть ширины кода и столько же по высоте, она перекрывает одну двадцать пятую площади, то есть 4%. Вычитание четырёх из тридцати ничего не скажет об оставшемся запасе коррекции. Даже точное измерение площади здесь отвечает только на геометрический вопрос.
:::

Сохраните три больших угловых квадрата и светлые полоски вокруг них. Оставьте на месте чередующиеся клетки между метками. Осмотрите маленькие квадраты выравнивания внутри поля. Их количество и положение зависят от версии, поэтому геометрический центр тоже может оказаться занят. Если сомневаетесь, что сможете отличить служебные элементы от данных, вынесите знак наружу.

Высокая коррекция требует места. Для одного адреса при переходе с M на H генератор может увеличить число клеток. На визитке с фиксированным полем тогда уменьшится каждая клетка. Сравните оба чистых кода на бумаге до добавления картинки. Иногда самым полезным изменением окажется сокращение адреса на несколько символов, если за счёт этого получится перейти на меньшую версию.

## Как перевести клетки в миллиметры

У обычного QR‑кода [40 версий](https://www.qrcode.com/en/about/version.html). Первая содержит 21 модуль по стороне, каждая следующая добавляет четыре, последняя содержит 177. В это число не входит свободная рамка. По [правилам расчёта поля](https://www.qrcode.com/en/howto/code.html) со всех четырёх сторон оставляют чистую полосу шириной как минимум четыре модуля.

Допустим, наш генератор выдал версию 3. Сторона сетки содержит 29 клеток. Слева добавляем четыре и справа ещё четыре. Получаем 37 модулей на всю ширину. Делим доступные 24 миллиметра на 37. На одну клетку приходится примерно 0,649 миллиметра. Ширина белой полосы с каждой стороны составит около 2,59 миллиметра.

Проверим расчёт в обратную сторону. Если типография предложит модуль 0,6 миллиметра, весь квадрат с полями займёт 22,2 миллиметра. В нашей зоне останется ещё 1,8 миллиметра. При размещении по центру это даст по 0,9 миллиметра с каждой стороны сверх обязательной рамки. Оставьте этот запас пустым до согласования допусков резки.

Теперь представьте версию 6 с сеткой 41 на 41. При том же модуле 0,6 миллиметра общая ширина составит 49 × 0,6, то есть 29,4 миллиметра. На обороте столько места нет. Можно расширить область за счёт подписи, сократить адрес и проверить новую версию или обсудить меньшую клетку с типографией. Растянуть код по одной оси нельзя, иначе клетки станут прямоугольными.

### Как понять, включил ли генератор поля

Откройте экспорт на сером фоне редактора. Выделите весь объект и сравните его границы с углами больших чёрных квадратов. Если рамка выделения проходит по внешним чёрным краям, свободное поле, возможно, осталось за пределами файла. Отмерьте его сами. Если вокруг рисунка прозрачность, убедитесь, что в готовой визитке под ней останется ровная светлая поверхность.

Для растрового образца выберите целое число пикселей на клетку. Например, при десяти пикселях для тех же 37 модулей нужен PNG шириной 370 пикселей вместе с полями. Увеличьте файл и проверьте границы клеток. При передаче макета через чат отправляйте его документом, чтобы получить исходный файл. Различия между сжатием изображений разобраны в материале [PNG или JPG](../png-ili-jpg-chto-luchshe/).

## Как отделить ошибку печати от ошибки оформления

Сохраните цветную версию третьим файлом. Оставьте фон белым и замените чёрный на тёмный фирменный цвет. Если хочется использовать светлый жёлтый, отдайте его лампе или заголовку за пределами поля. Проверьте оттиск под тем светом, который будет у стенда. Посмотрите, как меняется видимость границ при небольшом наклоне глянцевой карточки.

Если вы заменили квадратные клетки круглыми точками, вернитесь на шаг назад и напечатайте отдельный образец с одними точками. При одинаковой ширине вписанный круг занимает меньше места, чем квадрат. На мелкой печати пробелы между точками могут сильно измениться. Сравнение с чёрными квадратами покажет, стоит ли оставлять эту деталь.

:::danger Проверяйте последний файл
Откройте именно тот PDF, который приняла типография. Проверьте, что при экспорте у эмблемы сохранилась подложка, а белое поле не заняли линии реза или подпись. Получите пробный оттиск в масштабе тиража с той же отделкой. При сканировании закрывайте второй код непрозрачным листом, иначе телефон может выбрать соседний образец.
:::

Возьмите два разных телефона со штатными камерами. Для каждого образца попробуйте обычную дистанцию чтения визитки, затем наклон и тень. Между попытками уводите камеру в сторону. Записывайте, появился ли адрес с первого наведения, понадобилось ли двигать карточку и открылся ли нужный раздел. Успешное распознавание и загрузка сайта требуют отдельных отметок.

Если оба образца читаются с монитора и оба теряются на бумаге, проверьте физический размер, растекание краски и блики. Если на том же листе стабильно читается чистый вариант, верните квадратные клетки и уменьшите всю подложку эмблемы. Если распознавание проходит сразу, а страница требует пароль, передайте проблему владельцу каталога.

Сколько попыток считать достаточными, договоритесь до просмотра результатов. Например, для демонстрации на стенде команда может потребовать три успешных наведения подряд на каждом из двух телефонов при обычном освещении. Это внутреннее условие пробы. Оно не гарантирует работу со всеми камерами. Для обязательной машиночитаемой маркировки запросите требования соответствующей системы и процедуру проверки у её оператора.

### Разбор спорной пробы

Представим журнал испытаний. У окна оба телефона сразу нашли адрес на всех трёх карточках. Под лампой первый аппарат прочитал чистый квадрат с трёх попыток, второй вовсе не показал ссылку. Стоило повернуть карточку, как оба распознали версию с логотипом. Из такого журнала легко сделать вывод, будто эмблема улучшила результат. Но вместе с макетом поменялось положение блика.

Положите на стол лист с отметками для углов карточки. Меняйте образцы по одному, сохраняя положение телефона и лампы. Попросите типографию дать такой же лист до нанесения лака. Если сбой повторяется только на глянцевой поверхности под прямым светом, обсудите матовое окно в зоне кода и закажите новую пробу с ним. Исправление рисунка лампы внутри квадрата в этом опыте вряд ли поможет.

Оставьте в журнале и неудобный результат. Например, на втором аппарате камера без труда распознаёт адрес вблизи, но начинает искать фокус, когда визитка лежит на стойке под стеклом. Тогда для стойки стоит сделать отдельную увеличенную табличку и проверить её с места посетителя. Карточка для чтения в руке и табличка получат разные размеры при одной и той же ссылке.

## Что оставить в папке заказа

Сохраните исходный адрес, чистый код, принятый вариант с логотипом и фотографию оттиска с линейкой. Рядом укажите версию сетки, известный уровень коррекции, ширину вместе с полями и дату проверки перехода. Если позже попросят поменять ссылку внутри кода, создайте новую пару образцов. Даже короткая правка адреса меняет узор под эмблемой.

Для визитки из нашего примера последнюю проверку проведите у стенда. Дайте карточку человеку, который не участвовал в работе, и попросите найти показанный светильник. Если он открыл серию и сохранил нужную страницу, карточку можно принимать. Для банки или пакета останется другой вопрос. Место на изгибе, соседство со швом и подпись к действию разбираем отдельно в статье про [QR‑код в дизайне упаковки](../qr-kod-v-brend-dizajne/).

---EN---

Save a copy of the QR code before adding your logo. Print the plain square beside the branded version at the same size. If a camera struggles to read the business card, that pair will quickly tell you whether to shrink the mark or look into the printing.

Suppose you're preparing a business card for an exhibitor. Someone at the stand wants to open the product catalog and save a link. There's room for a square measuring 24 millimeters on each side on the back of the card. The organizer wants the workshop emblem in the center. Let's follow this example from choosing a URL to approving the file. All dimensions refer to this particular card.

:::note Choose a place for the mark first
The most predictable print option keeps the code intact. Put the emblem above the caption outside the clear margin. If the client wants it inside the grid, prepare that version for comparison and keep the first one available.
:::

## What to encode to fit a business card

Start on a phone. Open the catalog page without signing in and try to find the product on display. The sales team might have sent a general store link with the relevant collection five pages in. Ask for a link directly to the collection. Now you can test the caption "View the lighting collection" literally.

Paste the complete URL, including HTTPS, into the link field. Check for a trailing space, a closing parenthesis from an email or a period copied from a sentence. Before generating the image, open the pasted address again in a separate window. Record the exact string beside the artwork name in the printer's job sheet.

A long URL with campaign parameters can require a denser grid. If the workshop has a website, discuss a short path on its own domain. Have it open the section directly or redirect to the long URL. In the second case, test both addresses. Whoever manages the site needs to know where visitors should go after the exhibition ends.

A third-party short link introduces a dependency on that service. Read the terms that apply after the trial period and check which domain a camera displays before opening the link. The contents of a printed static code stay the same. Control of the destination address lets you change the page later.

Sometimes a visitor needs the maker's phone number on the spot, somewhere with unreliable internet. Consider printing the number as ordinary text. You could encode a contact card directly in the QR code, in which case compare the new grid density and check how different phones interpret the contact fields. For our exhibition we'll keep the collection link and print a short address alongside.

Arrange the contact details on the back and print [the business card at actual size](../logotip-dlya-vizitki/). Keep a short address next to the square so a visitor can type it into a desktop browser.

## How to get two comparable files

For a trial, use a generator that accepts your own image and exports SVG, such as [QRCode Monkey](https://www.qrcode-monkey.com/). Choose URL, paste the address, keep black squares on white and create the first code. Download it, open it outside the generator and read it with a camera. Compare the displayed address with the brief.

Prepare a compact symbol. A full wordmark with a tiny tagline would have room for just a few strokes in the center of the code. See how a [symbol differs from a full logo](../vidy-logotipov/) or compare versions in the [catalog](../../logos/). For the workshop we'll take a simple lamp silhouette without lettering, hanging cord or thin rays of light.

![The same QR code before and after adding a central mark](/assets/blog/qr-kod-s-logotipom/example.webp "Both lead to the Trace Logos homepage. Scan them from the same distance, then move the screen farther away.")

If the generator lets you choose error correction, set it to H for the overlay experiment before saving either sample. If the setting is hidden, check the documentation for the mode used when a logo is added. You can't assume every application automatically picks H. For a precise comparison, start with a saved code at a known level and duplicate it in an editor.

Add the logo through the Add Logo Image section or place it over the grid on a separate layer in the copy. Look under the transparent parts of the drawing. If black squares show between strokes of the lamp, try a light backing. When assessing coverage, count the entire backing to its outer edge, including white margins in the original file.

Stack the two exports and toggle the top layer. The grids outside the emblem should match if you want to test the drawing alone. A generator may choose a new arrangement of dark cells when creating the second code. Both can store the same URL. For a controlled test, return to a copy of the first export and compare versions with the same pattern.

## Why you can't cover a quarter of the square

A small cell in the grid is called a module. A scanner locates the pattern, determines the grid position and reads module values. QR codes include extra information for data recovery. Reed–Solomon error correction works with groups of bits called codewords. In a QR code each codeword contains eight bits.

In its [explanation of error correction](https://www.qrcode.com/en/about/error_correction.html), the format's developer gives approximate figures relative to the total number of codewords. Use these to compare levels when choosing generator settings.

| Level | Approximate share of recoverable codewords |
|---|---|
| L | 7% |
| M | 15% |
| Q | 25% |
| H | 30% |

The same white square might cover several bits of one codeword or touch parts of different ones. Position matters. Parts of the grid also help the camera locate the code and interpret its structure. A failure at that stage might stop the scanner before it can use the recovery data.

:::warning Percentages don't determine logo size
A backing that covers a fifth of the width and a fifth of the height occupies one twenty-fifth of the area, or 4%. Subtracting four from thirty tells you nothing about the remaining error correction capacity. Even an exact area measurement answers only a geometric question.
:::

Preserve the three large corner squares and the light strips around them. Keep the alternating cells between markers intact. Look for small alignment squares inside the field. Their number and positions depend on the version, so even the geometric center can be occupied. If you're unsure which parts are functional patterns and which carry data, put the logo outside.

Higher correction takes space. Moving from M to H for one URL may increase the number of cells. In a fixed area on a business card, that makes each cell smaller. Compare both plain codes on paper before adding artwork. Sometimes shortening an address by a few characters helps most if that allows a smaller version.

## How to convert cells to millimeters

Standard QR codes come in [40 versions](https://www.qrcode.com/en/about/version.html). The first has 21 modules on each side, each subsequent version adds four and the last has 177. These numbers exclude the clear margin. The [sizing instructions](https://www.qrcode.com/en/howto/code.html) specify an empty strip at least four modules wide on all four sides.

Suppose our generator produced version 3. The grid is 29 cells across. Add four on the left and another four on the right. That gives 37 modules across the full width. Divide the available 24 millimeters by 37. Each cell measures approximately 0.649 millimeters. The white strip on either side will be about 2.59 millimeters wide.

Let's check the calculation in reverse. If the printer proposes a 0.6-millimeter module, the entire square with margins will take 22.2 millimeters. That leaves another 1.8 millimeters in our area. Centering it gives 0.9 millimeters on each side beyond the required margin. Leave that space empty until you've agreed on cutting tolerances.

Now imagine version 6 with a 41 × 41 grid. At the same module size of 0.6 millimeters the total width comes to 49 × 0.6, or 29.4 millimeters. The back of the card doesn't have that much space. You could reclaim some room from the caption, shorten the URL and check the new version or discuss smaller cells with the printer. Stretching the code on one axis would turn the cells into rectangles.

### How to tell whether the generator included margins

Open the export on a gray editor background. Select the whole object and compare its bounds with the corners of the large black squares. If the selection box follows the outer black edges, the file may lack the clear margin. Measure it out yourself. If there's transparency around the pattern, make sure the finished card has a plain light surface underneath.

For a raster sample, use a whole number of pixels per cell. At ten pixels per module, those same 37 modules need a PNG 370 pixels wide including margins. Zoom in and inspect the cell edges. When sharing artwork in a chat, send it as a document to preserve the original file. Our comparison of [PNG and JPG](../png-ili-jpg-chto-luchshe/) explains image compression differences.

## How to distinguish a printing problem from a design problem

Save a color version as a third file. Keep the background white and replace black with a dark brand color. If you'd like pale yellow, use it for the lamp or a heading outside the field. Check the print under the lighting you'll have at the stand. Watch how clearly you can see boundaries as you tilt a glossy card slightly.

If you've replaced square cells with round dots, go back a step and print a separate sample with dots as the only change. At equal widths an inscribed circle covers less area than a square. In small print the gaps between dots can change substantially. A comparison with black squares shows whether the detail is worth keeping.

:::danger Check the final file
Open the exact PDF accepted by the printer. Check that the emblem backing survived export and that crop marks or a caption haven't moved into the white margin. Get a proof at production size with the same finish. Cover the second code with an opaque sheet during scanning or the phone might choose the neighboring sample.
:::

Take two different phones and use their built-in cameras. For every sample, try a normal business card reading distance, then an angle and a shadow. Point the camera away between attempts. Record whether the address appeared on the first try, whether you had to move the card and whether the correct section opened. Record recognition and website loading separately.

If both samples work on a monitor and fail on paper, inspect physical size, ink spread and glare. If the plain version on the same sheet reads consistently, restore square cells and shrink the entire emblem backing. If recognition is immediate but the page requests a password, alert the catalog owner.

Agree on how many attempts are enough before reviewing results. For a stand demonstration the team might require three consecutive successful scans on each of two phones under ordinary lighting. That's an internal test condition. It can't guarantee performance with every camera. For mandatory machine-readable labeling, obtain the applicable requirements and testing procedure from the system operator.

### Making sense of an ambiguous trial

Imagine the test log. Near a window, both phones immediately found the address on all three cards. Under a lamp the first phone needed three attempts to read the plain square and the second never displayed a link. As soon as someone turned the card, both recognized the version with a logo. It's tempting to conclude that the emblem improved the result. But the glare moved at the same time as the artwork changed.

Put a sheet on the table with marks for the card corners. Swap samples one at a time, keeping the phone and lamp in position. Ask the printer for an identical sheet before varnishing. If the failure occurs only on gloss under direct light, discuss a matte area around the code and order a new proof with that finish. Redrawing the lamp inside the square is unlikely to help in this experiment.

Keep inconvenient results in the log too. Suppose the second phone recognizes the address easily up close but hunts for focus when the card lies under glass on the counter. Make a separate enlarged sign for the counter and test it from where visitors stand. The handheld card and the display sign will have different sizes with the same link.

## What to keep in the job folder

Save the original URL, plain code, approved version with the logo and a photo of the proof beside a ruler. Record the grid version, known correction level, overall width including margins and the date you checked the link. If someone later asks you to change the URL encoded in the pattern, make a new pair of samples. Even a small edit changes the pattern beneath the emblem.

For the business card in our example, run the final check at the stand. Hand the card to someone who wasn't involved and ask them to find the lamp on display. If they open the collection and save the right page, the card is ready for approval. A jar or bag raises another question. We cover curved surfaces, nearby seams and action labels in our guide to [QR codes in packaging design](../qr-kod-v-brend-dizajne/).
