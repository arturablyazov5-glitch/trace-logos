---
title: SVG, PDF, EPS, AI и CDR. Какой файл логотипа отправить и как проверить вектор
title_en: SVG, PDF, EPS, AI and CDR. Which Logo File to Send and How to Check It
description: Чем открыть пять векторных форматов и что меняется при конвертации. Проверяем архив логотипа для сайта, печати наклеек и плоттерной резки.
description_en: Learn which tools open five vector formats and what changes in conversion. Inspect a logo package for a website, printed labels and a vinyl cutter.
date: 2026-11-03
updated: 2026-12-27
slug: vektornye-formaty-eps-ai-pdf-svg
tags: Форматы, Основы, Инструменты
tags_en: Formats, Basics, Tools
figure: example.webp 1440x810
---

В архиве два файла с названием «Логотип». Первый весит несколько килобайт, второй несколько мегабайт. Оба имеют расширение SVG, открываются в браузере и выглядят одинаково. Один можно вырезать из плёнки, во втором спрятана фотография готовой вывески. Как понять, какой вы получили?

Самый полезный вопрос при выборе формата звучит так. **Что следующий человек должен суметь сделать с рисунком?** Разработчику нужно поставить его в шапку сайта, печатнику проверить цвет, оператору плоттера найти линии реза, дизайнеру заменить одно слово. Для каждой операции есть подходящий файл и короткая проверка перед отправкой.

## Какой формат кому передать

Все пять форматов в таблице способны хранить векторные линии. В каждом может оказаться и растровое изображение. Если вы впервые встречаете это различие, начните со сравнения [вектора и растра](../vektor-i-rastr-raznica/). От способа записи самого рисунка зависит, сможете ли вы увеличить его до размера витрины и отдельно поправить изгиб буквы.

| Файл | Чем открыть | Для какой задачи взять |
| --- | --- | --- |
| SVG | Браузер для просмотра, векторный редактор для правок | Знак для сайта, интерфейса или макета |
| PDF | Программа просмотра PDF, для проверки печати нужен инструмент допечатного контроля | Согласование страницы и передача в типографию |
| EPS | Векторный редактор с поддержкой EPS | Обмен с подрядчиком по его требованиям |
| AI | [Illustrator](../../logos/design/illustrator/) | Продолжение работы над оригиналом |
| CDR | CorelDRAW | Правки в исходной программе или передача в знакомый цех |

Выбор в последней строке может зависеть от конкретного производства. Если цех принимает CDR определённой версии, запишите номер вместе с адресом подрядчика. Если он предпочитает PDF и присылает настройки сохранения, используйте их. Два разных цеха могут выпускать одинаковые наклейки по разным требованиям к файлу.

## Что видно в SVG, если открыть его как текст

SVG хранит описание изображения в разметке XML. Возьмите копию собственного логотипа и откройте её в текстовом редакторе. У простого рисунка можно увидеть несколько строк с элементами `path`, `circle`, `rect` или `polygon`. Они задают контуры, окружности, прямоугольники и многоугольники. Список координат у сложного контура займёт больше места, но для первой проверки читать все числа не придётся.

Найдите слово `image`. [Этот элемент SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image) может подключать другую картинку. Если рядом с `href` стоит `data:image/png;base64` и длинная строка символов, внутрь положили данные PNG. Если указано имя вроде `photo.jpg`, изображению может понадобиться отдельный файл. На компьютере автора соседняя фотография находится, у получателя её может не быть.

![Цветок с узлами контура и цветок в рамке изображения](/assets/blog/vektornye-formaty-eps-ai-pdf-svg/example.webp "Если в SVG есть элемент image, выясните, что он загружает. Внутри может оказаться растровая копия.")

Одна такая находка ещё не говорит, что весь логотип растровый. Представьте круглый знак поверх фотографии ткани. В файле могут лежать и векторные буквы, и фотография под ними. Выделите изображение в редакторе и временно скройте. Если осталось всё название и контуры можно редактировать, попросите отдельно сохранить чистый знак. Если исчезло и название, поищите исходник с буквами.

Возможна и обратная ошибка. Поиск нашёл `path`, и заказчик решил, что получил вектор. Оказалось, что единственный путь задаёт рамку, которая обрезает фотографию по кругу. Поэтому за просмотром кода полезно проверить именно тот объект, который понадобится следующему человеку. В инструкции [чем открыть SVG](../chem-otkryt-svg-fajl/) можно рассмотреть структуру своего файла.

### Почему у рисунка на сайте появились лишние поля

Допустим, сам знак состоит из контуров, но в шапке сайта он выглядит вдвое мельче соседнего. Посмотрите на рамку выделения. Если вокруг рисунка много свободного места, проверьте `viewBox`. Четыре числа задают начало и размеры прямоугольника, который SVG отображает в доступной области.

У файла с `viewBox="0 0 200 200"` знак может занимать только центральный квадрат 100 × 100. При показе всей области в квадрате 40 × 40 пикселей видимая часть займёт всего 20 × 20. Увеличивая ширину на сайте, вы увеличиваете и пустые поля. Проверьте с дизайнером, какая часть полей нужна по правилам бренда. Для копии без лишнего места подгоните границы страницы под рисунок и оставьте достаточно пространства под выступающие штрихи.

После [вставки SVG на сайт](../kak-vstavit-svg-na-sajt/) сравните результат с оригиналом на светлом и тёмном фоне. На втором сразу видна случайная белая подложка. Проверяйте и [оптимизированную версию](../kak-optimizirovat-svg/) после уменьшения файла. Если пропала часть букв, вернитесь к предыдущей копии и найдите этап, на котором это произошло.

## Почему PDF для согласования и PDF для печати могут различаться

Представьте лист, на котором вверху показана фотография коробки с логотипом, а внизу подписаны размеры наклейки. Такой PDF подходит заказчику для обсуждения. Отправьте его в типографию с просьбой напечатать одну наклейку, и оператору придётся выяснять, какую часть страницы принять за макет, где заканчивается бумага и откуда взять рисунок в масштабе.

Для печати подготовьте отдельный документ по техническим условиям типографии. Спросите размер после обрезки, величину выпуска фона за край, допустимый способ задания цветов и требования к шрифтам. Если подрядчик назвал конкретный вариант стандарта PDF/X, передайте обозначение целиком тому, кто будет сохранять документ. Просьба «дайте печатный PDF» оставляет эти вопросы открытыми.

Проверьте размер страницы в свойствах документа. Если вы распечатываете образец дома, выберите фактический размер и приложите линейку. Режим подгонки под бумагу способен изменить масштаб. Домашняя распечатка поможет оценить размер букв и отступ от края. Цвет тиража сверяйте по пробе на выбранном материале вместе с печатником.

Внутри PDF может быть целая страница в виде одной фотографии. При увеличении вы увидите отдельные пиксели, если разрешение достаточно низкое. Чёткое изображение при сильном увеличении ещё не доказывает, что внутри есть контуры. Попросите типографию проверить тип объектов и разрешение изображений в программе допечатного контроля. Подробнее о её требованиях рассказывает разбор [логотипа для печати](../logotip-dlya-pechati/).

## Когда нужен EPS и что случится с прозрачностью

EPS расшифровывается как Encapsulated PostScript. Этот формат встречается в старых библиотеках иллюстраций и в заказах подрядчиков, которые настроили под него приём макетов. Если цех просит EPS, уточните, будет ли он размещать рисунок в другом документе, редактировать линии или отправлять их на резку. Для этих трёх действий могут потребоваться разные варианты одного знака.

В [справке по сохранению EPS](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-eps-format.html) описаны настройки совместимости, шрифтов и прозрачности. Обратите внимание на полупрозрачную тень, которая пересекает цветные буквы. При подготовке к обмену редактор может разбить рисунок на несколько участков и часть записать как растровую картинку. С виду результат останется похожим, но оператору понадобится цельная линия.

Попросите открыть экспорт именно в программе получателя. Сравните место пересечения тени с буквами и посмотрите, можно ли выделить нужную границу. Для резки передайте отдельную копию без теней. Если заказчик нашёл только EPS и хочет показать его на сайте, откройте копию в совместимом редакторе, сохраните SVG и проверьте рисунок в браузере.

## Что сохраняют AI и CDR для следующего дизайнера

В [формате AI](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-illustrator-ai-format.html) редактор [Illustrator](../../logos/design/illustrator/) может сохранить монтажные области, слои, редактируемый текст и эффекты. [Формат CDR](https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html) служит рабочим форматом CorelDRAW. Польза оригинала проявляется, когда нужно поменять адрес магазина, добавить слово на другом языке или восстановить версию для тёмной упаковки.

Проверьте это на копии. Попробуйте поставить курсор внутрь адреса и заменить цифру. Если редактор выделяет только набор узлов, текст уже превратили в контуры. Готовая надпись сохранит свой рисунок на компьютере без установленного шрифта, зато для замены цифры придётся рисовать или набирать строку заново.

:::tip Оставьте две версии надписи
Рабочий документ сохраните с редактируемым текстом и указанием шрифта. Для передачи готового логотипа можно сохранить копию с буквами в кривых. Если дизайнер рисовал буквы вручную, попросите оригинальные контуры. У такой надписи файла шрифта может вообще не быть.
:::

Перед закрытием заказа откройте рабочий файл в новой папке и посмотрите, не запрашивает ли он отсутствующие изображения. Даже при наличии всех связанных файлов у вас может не оказаться нужного шрифта. Уточните у дизайнера название, версию и способ приобрести лицензию, если планируете менять текст самостоятельно.

Если в архиве есть только финальная надпись в кривых, попросите отдельно рабочий файл с текстом. На примере [создания логотипа в Illustrator](../kak-sdelat-logotip-v-illustrator/) проследите, где дизайнер перешёл от набора слова к правке отдельных узлов. После этого шага поменять одну букву с клавиатуры уже не получится.

## Как проверить один архив на сайте, наклейке и витрине

Пусть у цветочной лавки «Стебель» есть овальная эмблема с названием, тонкой веточкой и тенью. Разработчик ждёт рисунок шириной 120 пикселей. Типография готовит круглую наклейку диаметром 45 мм. Мастер по оформлению витрин будет вырезать название метровой ширины из белой плёнки. У каждого из них одно и то же письмо с просьбой «пришлите логотип в векторе».

Сначала откройте мастер‑файл. Спрячьте фон и тень. В нашем примере обнаружилось, что веточка нарисована линией с толщиной, а листья состоят из замкнутых фигур. Слово набрано шрифтом. Сохраните исходник отдельно и сделайте три копии, чтобы изменения для витрины не попали на сайт.

**Веб‑версия.** Поставьте SVG в шапку нужной ширины. Если мелкие прожилки исчезли, уберите их в компактном варианте и оставьте форму листа. Для карточки на площадке, которая принимает только картинки, сделайте прозрачный [PNG из SVG](../kak-konvertirovat-svg-v-png/). Сохраните его в размере, который просит площадка. Увеличивать уже маленькую копию для другой страницы невыгодно, у вас есть оригинал.

**Печатная наклейка.** По условию примера типография просит продолжить фон на два миллиметра со всех сторон. Для круга диаметром 45 мм область фона будет иметь диаметр 49 мм. Внешняя граница фона и линия обрезки теперь различаются. Спросите, где подрядчик ожидает увидеть каждую из них, и проверьте, чтобы служебная линия не напечаталась на наклейке. Верните тень только в эту версию и сверьте PDF с пробой.

**Витрина.** Мастеру нужны края каждой буквы. Если отправить ему веточку с одной центральной линией, его программа может увидеть один проход ножа вдоль стебля. Для полоски плёнки нужны обе стороны. После согласования с мастером преобразуйте обводку в замкнутый контур на копии и посмотрите, что вышло у основания листьев. В месте соединения могут остаться внутренние границы, по которым нож разделит цельный лист на части.

Проверьте просветы в буквах и попросите мастера показать предварительный вид реза. Особое внимание уделите двум одинаковым контурам, лежащим точно один над другим. На экране их трудно заметить по заливке, а станок может пройти по одному месту дважды. Согласуйте размеры, единицы и то, с какой стороны стекла будет наклейка. До отправки спросите, кто отвечает за зеркальное отражение при монтаже изнутри.

## Как сравнить результат конвертации с оригиналом

Сделайте контрольную картинку из рабочей версии и откройте результат экспорта заново в другой программе. Если вы готовите значок для макета, проверьте, как проходит [импорт логотипа](../kak-vstavit-logotip-v-figma/) в [Figma](../../logos/design/figma/). Выставьте у обеих картинок одинаковую ширину и наложите одну на другую. У верхней временно уменьшите непрозрачность. Двойной край по всему периметру подскажет, что при сохранении изменилась область рисунка или масштаб.

Если расходится только одно слово, проверьте, какой шрифт выбрала принимающая программа. Если съехала одна фотография, сравните её положение относительно рамки, которая обрезает лишнее. Белый прямоугольник под всем изображением легче заметить, подложив на время цветной фон. После проверки снимите подложку и верните прежнюю непрозрачность.

Допустим, у вывески пропали отверстия в двух буквах, хотя на контрольной картинке они на месте. Посмотрите на них в режиме отображения контуров. Если внутренние границы остались, вероятная причина связана с тем, как редактор закрашивает фигуру с отверстиями. Если линии исчезли, повторите экспорт из предыдущей копии. На этом этапе проще вернуть один шаг, чем вручную вырезать просветы во всём названии.

Сохраните контрольную картинку рядом с отправленным файлом. По ней получатель сможет сообщить о различии до печати или резки, даже если у него нет вашей программы.

Для крупной надписи на стекле добавьте к картинке один размер, который можно проверить независимо от программы. Например, укажите расстояние от левого края первой буквы до правого края последней. Если ширину измеряли вместе с тенью или пустым полем исходной страницы, мастер заметит расхождение, когда разложит на листе одни контуры.

## Что делать, если осталась одна картинка

Сначала поищите старые макеты в переписке с типографией. На визитке в PDF иногда остаются векторные буквы, даже если на сайте давно лежит маленький PNG. Проверьте, совпадает ли найденная версия с действующей. Если подходящего оригинала нет, можно [перевести рисунок в вектор](../kak-perevesti-logotip-v-vektor/) трассировкой или обвести вручную. После этого сравните форму букв, просветы и острые концы с наиболее чётким образцом.

В папку готового заказа положите рабочий файл, три проверенные версии и маленькую картинку с подписями. Названия «сайт», «наклейка 45 мм» и «витрина 1000 мм» подскажут сотруднику, какой рисунок отправить подрядчику. А когда изменится вывеска, следующую копию снова можно будет сделать из оригинала, сохранив и редактируемый текст, и тень, и все прожилки на листьях.

---EN---

An archive has two files called Logo. One is a few kilobytes, the other several megabytes. Both have an SVG extension, open in a browser and look the same. You can cut one out of vinyl. The other contains a photograph of the finished sign. How do you know which one you received?

The most useful question when choosing a format is **what does the next person need to do with the drawing?** A developer needs to put it in a site header, a printer needs to check color, a plotter operator needs cutting paths and a designer needs to replace one word. Each operation has a suitable file and a quick check you can run before sending it.

## Which format to send to whom

All five formats in the table can store vector lines. Any of them may also contain a raster image. If the distinction is new to you, start with our comparison of [vector and raster graphics](../vektor-i-rastr-raznica/). The way the drawing is stored determines whether you can enlarge it to fill a shop window and adjust a single curve in a letter.

| File | How to open it | When to use it |
| --- | --- | --- |
| SVG | Browser for viewing, vector editor for changes | A mark for a site, interface or layout |
| PDF | PDF viewer, preflight tool for print checks | Page approval and delivery to a printer |
| EPS | Vector editor with EPS support | Exchange with a supplier who requests it |
| AI | [Illustrator](../../logos/design/illustrator/) | Continuing work on the original |
| CDR | CorelDRAW | Editing in the original application or sending to a familiar production shop |

The last choice can depend on the particular supplier. If a shop accepts a specific version of CDR, record the number alongside its contact details. If it prefers PDF and sends you export settings, use those. Two shops can produce identical labels with different file requirements.

## What you see when opening SVG as text

SVG stores an image description in XML markup. Open a copy of your own logo in a text editor. In a simple drawing you might find a few lines with `path`, `circle`, `rect` or `polygon` elements. These define paths, circles, rectangles and polygons. A complex path will have a longer list of coordinates, though you can do the first check without reading every number.

Search for `image`. [This SVG element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image) can include another picture. If the `href` value starts with `data:image/png;base64` followed by a long string of characters, the file contains PNG data. A name like `photo.jpg` may mean the drawing needs a separate file. A photo available on the creator's computer might be missing on the recipient's machine.

![A flower with path nodes and one in an image frame](/assets/blog/vektornye-formaty-eps-ai-pdf-svg/example.webp "If the SVG contains an image element, check what it loads. It could be a bitmap.")

Finding one image still leaves the rest of the logo to investigate. Imagine a round mark over a photograph of fabric. The file could contain vector lettering and a photo underneath it. Select the image in an editor and temporarily hide it. If the whole name remains and you can edit the outlines, ask for a separate copy of the clean mark. If the name disappears too, look for the original lettering.

The reverse mistake is possible too. A client finds a `path` and assumes they have vector artwork. It turns out the only path is a frame that crops a photograph to a circle. After inspecting the code, check the actual object the next person needs. Our guide to [opening SVG files](../chem-otkryt-svg-fajl/) lets you explore the structure of your own file.

### Why the logo has extra space around it on the site

Suppose the mark consists of paths but looks half the size of its neighbor in the site header. Look at the selection box. If there's lots of empty space around the drawing, inspect the `viewBox`. Four numbers define the origin and dimensions of the rectangle the SVG maps into the available area.

A file with `viewBox="0 0 200 200"` might have artwork occupying only the central 100 × 100 square. Display the entire area in a 40 × 40 pixel box and the visible drawing takes up only 20 × 20. Increasing the width on the website enlarges the margins too. Ask the designer how much space the brand guidelines require. For a trimmed copy, fit the page to the drawing and leave enough room for projecting strokes.

After [adding SVG to the site](../kak-vstavit-svg-na-sajt/), compare the result with the original on light and dark backgrounds. An accidental white backing shows up immediately on the latter. Check the [optimized version](../kak-optimizirovat-svg/) after reducing file size too. If part of the lettering disappears, go back to the previous copy and find the stage where it happened.

## Why an approval PDF and a print PDF can be different

Picture a page with a photograph of a branded box at the top and the label dimensions written below. That PDF works for discussion with the client. Send it to the printer asking for a single label and the operator has to work out which part of the page is the artwork, where the paper ends and where to find the drawing at actual size.

Prepare a separate print document to the supplier's specifications. Ask about trim size, how much background should extend beyond the edge, accepted color settings and font requirements. If the printer specifies a particular PDF/X standard, pass the full designation to the person saving the document. A request for "a print PDF" leaves those questions open.

Check the page dimensions in document properties. If you're printing a sample at home, choose actual size and hold a ruler against the result. A fit-to-page setting can change the scale. A home print helps you assess letter size and margins. Check production colors with the printer on a proof using the chosen material.

An entire PDF page can consist of one photograph. Zoom in and you'll see individual pixels if the resolution is low enough. A crisp image at high magnification still leaves the question of paths open. Ask the printer to check object types and image resolution in a preflight tool. Our guide to [logos for print](../logotip-dlya-pechati/) covers more of the requirements.

## When EPS is useful and what happens to transparency

EPS stands for Encapsulated PostScript. You'll encounter it in older illustration libraries and at shops with workflows set up to receive it. If a supplier asks for EPS, find out whether they'll place the artwork in another document, edit lines or send them to a cutter. Those three operations can call for different versions of the same symbol.

The [EPS saving guide](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-eps-format.html) explains compatibility, font and transparency options. Pay attention to a translucent shadow crossing colored lettering. Preparing a drawing for exchange can split it into smaller areas and turn some into raster images. The result might look similar while the operator still needs a continuous line.

Have the recipient open the export in their actual application. Compare the area where the shadow meets the letters and see whether the required boundary can be selected. For cutting, send a separate copy without shadows. If a client has only an EPS and wants the logo on a website, open a copy in a compatible editor, save an SVG and inspect the drawing in a browser.

## What AI and CDR preserve for the next designer

In [AI format](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-illustrator-ai-format.html), [Illustrator](../../logos/design/illustrator/) can preserve artboards, layers, editable text and effects. [CDR](https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html) is the working format for CorelDRAW. An original becomes valuable when you have to change a shop address, add a word in another language or recover a version for dark packaging.

Check this on a copy. Try placing the cursor inside the address and replacing a digit. If the editor selects only a collection of nodes, someone has already converted the text to outlines. The finished lettering will keep its shape on a computer without the font, though changing a digit will require drawing it or resetting the line.

:::tip Keep two versions of the lettering
Save the working document with editable text and a note identifying the font. To deliver a finished logo, you can save a copy with outlined letters. If the designer drew the lettering by hand, ask for the original paths. There may be no corresponding font file at all.
:::

Before closing the job, open the working file in a new folder and see whether it requests missing images. Even with all linked files present, you could lack the font. Ask the designer for its name, version and a way to buy a license if you plan to edit the text yourself.

If the archive contains only outlined lettering, ask for a separate working file with live text. In the [Illustrator logo tutorial](../kak-sdelat-logotip-v-illustrator/), look for the move from typing the word to editing individual points. Beyond that point you can no longer replace a letter from the keyboard.

## How to check one package for a website, a label and a shop window

Imagine a florist called Stem has an oval emblem with lettering, a fine sprig and a shadow. The developer needs a drawing 120 pixels wide. The printer is preparing a round label 45 mm across. A sign maker will cut a meter-wide name from white vinyl. Each sends the same email asking for "the logo in vector format."

Open the master file first. Hide the background and shadow. In our example the sprig has a stroked centerline and the leaves are closed shapes. The name is live text. Keep the master separately and make three copies so changes to the window lettering don't end up on the site.

**Web version.** Place the SVG in the header at its intended width. If tiny veins disappear, remove them from the compact version and keep the leaf shape. For a listing on a platform that accepts only raster images, make a transparent [PNG from the SVG](../kak-konvertirovat-svg-v-png/). Save it at the size the platform requests. You have the original, so there's little reason to enlarge a small copy for another page.

**Printed label.** In this example the printer asks for two millimeters of bleed on each side. For a circle 45 mm across, the background needs a diameter of 49 mm. The outer edge of the background and the cut line now differ. Ask where the printer expects each one and check that the guide won't print on the label. Restore the shadow in this version only and compare the PDF with a proof.

**Shop window.** The sign maker needs the edges of every letter. Send the sprig as a single centerline and the cutting software might see one pass of the blade down the stem. A strip of vinyl needs both edges. After talking to the operator, convert the stroke to a closed outline on a copy and inspect the base of each leaf. Internal boundaries left at a join could cause the blade to split a whole leaf into pieces.

Check the openings in letters and ask the operator for a cut preview. Look out for duplicate paths lying exactly on top of each other. They're difficult to spot from the fill on screen, yet the cutter might pass over one area twice. Confirm dimensions, units and which side of the glass gets the vinyl. Agree on who mirrors the lettering for installation on the inside.

## How to compare a conversion with its original

Make a reference image of the working version and reopen the export in a different application. If you're preparing an icon for a layout, check how the [logo imports](../kak-vstavit-logotip-v-figma/) into [Figma](../../logos/design/figma/). Give both pictures the same width and place one over the other. Temporarily lower the opacity of the upper one. A double edge around the whole drawing suggests the export changed the bounds or scale.

If a single word differs, check which font the receiving program selected. If one photo shifted, compare its position with the frame that crops it. A white rectangle behind the entire picture is easier to spot with a temporary colored background. Remove that background and restore the original opacity after checking.

Suppose two letters on the sign have lost their openings while the reference still shows them. Inspect them in outline view. If the inner boundaries remain, the problem may be how the editor fills a shape with holes. If the lines vanished, repeat the export from the previous copy. It's easier to undo one step here than cut all those openings by hand.

Save the reference picture beside the file you sent. It lets the recipient flag differences before printing or cutting even without your application.

For large window lettering, add one dimension someone can verify independently. For instance, specify the distance from the left edge of the first letter to the right edge of the last. If your width included a shadow or empty margins, the operator can catch the discrepancy when laying out the outlines alone.

## What to do if a picture is all you have

Look through old emails from the printer first. A business card PDF might still hold vector lettering even if the website has carried a tiny PNG for years. Check that the design matches the current version. If you can't find a suitable original, you can [convert the picture to vector paths](../kak-perevesti-logotip-v-vektor/) by tracing it automatically or drawing by hand. Compare letter shapes, openings and sharp tips with the clearest available sample.

Put the working file, three checked versions and a small labeled picture in the delivery folder. Names like "website," "45 mm label" and "1000 mm window" tell staff which drawing to send to a supplier. When the sign changes, the next copy can come from the original again, complete with editable lettering, the shadow and every vein on the leaves.
