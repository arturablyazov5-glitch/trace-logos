---
title: SVG или PNG для логотипа на сайте, в письме и в печати
title_en: SVG or PNG for logos on websites, in email and in print
description: Как выбрать формат логотипа, рассчитать размер PNG для плотного экрана и проверить, остался ли внутри SVG вектор. Пример для шапки сайта и подписи в письме.
description_en: Choose the right logo format, size a PNG for a high-density screen and check whether your SVG contains vector paths. Includes a website and email example.
date: 2026-06-02
updated: 2026-12-27
slug: svg-ili-png-dlya-logotipa
tags: SVG, PNG, Форматы
tags_en: SVG, PNG, Formats
figure: example.webp 1440x810
---

Вы скачали логотип, вставили в шапку сайта, порадовались, а через неделю заметили, что на телефоне он слегка размыт, будто снят через запотевшее стекло. В папке рядом лежит второй файл с тем же названием. Стоило взять SVG? Если внутри него сохранились контуры знака, попробуйте. Только для подписи в письме оставьте и PNG.

:::note Когда нужен SVG и когда пригодится PNG
Для нарисованного в векторе логотипа удобна пара «исходник и его отпечаток». Держите редактируемый оригинал у себя. На сайт отдавайте SVG с контурами. Для программ, которые принимают только картинки из пикселей, получайте из него PNG нужного размера.
:::

## Что лежит внутри файла

Один файл хранит **инструкцию, как нарисовать** знак, другой хранит **готовый результат рисования**. Проверить разницу можно на самой простой букве О.

**SVG** (Scalable Vector Graphics) описывает фигуры в текстовом файле XML. Внешний и внутренний контуры буквы задают точки и кривые Безье. Добавьте к ним заливку или обводку, и получится буква. Когда браузер показывает её на экране, он вычисляет пиксели заново под конкретный размер. Одни и те же кривые годятся для буквы высотой в 16 пикселей и для буквы в 1600.

**PNG** (Portable Network Graphics) хранит фиксированную сетку пикселей. На изгибе буквы видны полупрозрачные точки. Так редактор сгладил края, когда вы сохраняли файл. Стоит увеличить его сверх заложенного размера, и программе приходится достраивать недостающие пиксели, угадывая цвет между соседями. Отсюда и то самое «мыло» на хорошем экране. Букву шириной 200 пикселей растянули на 400, а взять недостающие данные неоткуда.

## Почему вектор иногда тоже размыт

Загляните в SVG. Внутри вполне может лежать та же растровая буква. Векторный редактор позволяет поместить картинку на холст, добавить надпись и сохранить всю композицию одним файлом. При увеличении надпись останется чёткой, а картинка выдаст своё исходное разрешение.

[Откройте SVG как текст](../chem-otkryt-svg-fajl/) и найдите `<image`. Этот элемент позволяет [включить другое изображение в SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image). Длинная строка, которая начинается с `data:image/png`, указывает на встроенный PNG. Посмотрите, какая часть логотипа от него зависит. Одно дело, если это незаметная текстура бумаги под знаком. Совсем другое, если так записан весь рисунок.

Второе место, где теряется чёткость, находится уже на экране. Представьте две параллельные линии с просветом в десятую часть их длины. При длине в пять экранных пикселей под просвет останется половина пикселя. Браузер может показать его оттенком серого, но чёткой белой полоски вы не увидите. Для такой задачи пригодится [упрощённый знак](../adaptivnyj-logotip/).

## Что меняется при работе с файлом

Короткая инструкция «круг радиусом 45, залить зелёным» занимает несколько десятков байт. Цвет хранится отдельным значением `fill`, его можно поменять, не трогая форму. Как это делается за пару кликов, показывали в разборе [перекраски логотипа](../kak-izmenit-cvet-logotipa/). В PNG понадобится выделить сам круг вместе со сглаженными краями. Если поменять лишь сплошной зелёный, вокруг нового цвета останется тонкая кайма старого.

У отпечатка есть своя сила. Представьте эмблему с фотографией гор внутри буквы. В PNG можно заранее проверить, как обрезалось фото, куда легла тень и сохранился ли просвет. Передавать фотографию, маску и параметры тени по отдельности уже незачем. За эту предсказуемость приходится платить возможностью редактировать каждый элемент.

| Критерий | SVG с контурами | PNG |
| --- | --- | --- |
| Тип | Вектор | Растр |
| Масштабирование | Контуры пересчитываются | При увеличении новых деталей не появляется |
| Вес файла | Зависит от сложности рисунка | Зависит от размеров сетки и рисунка |
| Перекраска | Можно менять заливку отдельной фигуры | Нужно выделить нужные пиксели |
| Прозрачный фон | Можно оставить область незакрашенной | Можно сохранить прозрачность пикселей |
| Поддержка в почте | Требует проверки | Подходит для подписи с картинкой |
| Редактирование в [Figma](../../logos/design/figma/) | Можно двигать узлы импортированных контуров | Вставляется единым изображением |
| Печать | Из вектора готовят макет по требованиям типографии | Проверяют разрешение при размере печати |

Таблица не подскажет, какой из двух файлов окажется легче. Большая область одного цвета хорошо сжимается и в PNG. Если вектор получен автоматической обводкой и граница круга описана тысячей точек, выиграть может растр. Сравнивайте готовые файлы.

## Как рассчитать PNG для шапки сайта и письма

Возьмём логотип с пропорцией четыре к одному. В шапке сайта он занимает 160 × 40 пикселей по макету. В подписи менеджера места меньше, 120 × 30. У вас есть SVG и прозрачный PNG размером 240 × 60. Хватит ли одного такого отпечатка для обеих задач?

На экране, где одному пикселю макета соответствуют два физических по каждой оси, под шапку уйдут 320 × 80 точек. Нашему PNG не хватает 80 столбцов и 20 строк. В подпись файл попадёт точно. Размеры для другого экрана можно получить тем же умножением.

![Два размера файла для одного места в макете](/assets/blog/svg-ili-png-dlya-logotipa/example.webp "На экране логотип занимает 160 × 40 пикселей. Для плотности 2× удвойте обе стороны файла, сохранив размер показа.")

| Место | Ширина по макету | При плотности 2× | При плотности 3× |
| --- | --- | --- | --- |
| Шапка сайта | 160 | 320 | 480 |
| Подпись в письме | 120 | 240 | 360 |

В шапку поставим SVG и зададим ширину 160. Теперь для перехода от одного экрана к другому отдельный файл не понадобится. Если редактор сайта разрешает загружать только растр, экспортируем из исходника нужные размеры и проверим, какой из них редактор действительно отдаёт телефону. Иногда в библиотеке лежит большой оригинал, а в шапку по ошибке вставили миниатюру.

Для подписи выберем PNG шириной 240 пикселей под плотность 2× и укажем размер показа 120 × 30. Откроем полученное письмо на телефоне. Если логотип вытеснил номер менеджера на следующую строку, проверим, сохранил ли редактор ширину показа. Без неё картинка может занять все 240 пикселей. Тонкости такой проверки разобраны в [руководстве по подписи в почте](../logotip-dlya-email-podpisi/).

Есть ещё одна причина расхождения. Откройте PNG на контрастной подложке. Если слева и справа оставили по 20 прозрачных пикселей, на сам рисунок из 240 придётся всего 200. В письме при ширине 120 видимая часть займёт 100. Уберите случайные поля при экспорте либо учтите их в расчёте. Предусмотренные дизайнером отступы вокруг знака сохраните в макете.

### Как выяснить, на каком этапе пропала резкость

Допустим, для шапки вы экспортировали картинку шириной 480 пикселей и по расчёту запаса хватает. Но телефон всё равно показывает размытые буквы. Сохраните картинку с самой страницы и сравните с той, которую загрузили. Если на компьютер вернулся файл шириной 160 пикселей, вы уже нашли место потери. Попросите разработчика проверить размер миниатюры в шаблоне страницы.

Файл вернулся целым? Сделайте снимок экрана на телефоне. Откройте его на компьютере в масштабе сто процентов. Выделите в редакторе прямоугольник ровно по краям логотипа и посмотрите ширину выделения. Так вы узнаете, сколько места рисунок занял на самом деле, даже если на разных страницах действуют разные настройки шапки.

Теперь экспортируйте из вектора ещё одну копию точно по этой мерке и положите её рядом с фрагментом снимка. Если обе картинки одинаково плохо читаются, поищите причину в рисунке. Возможно, фирменную подпись мелким шрифтом пора убрать из мобильной версии. Если же свежий экспорт заметно чётче, передайте разработчику обе картинки и адрес страницы. Ему будет проще [найти причину размытия](../pochemu-logotip-razmytyj/), когда перед глазами есть образец с теми же габаритами.

## Какой файл отдать для презентации, соцсетей и печати

С письмом ответ дал пробный просмотр. У слайдов таких просмотров может быть два. Сначала дизайнер собирает презентацию на своём компьютере, затем менеджер открывает её на ноутбуке в переговорной. Отправьте один пробный слайд с вектором. Если градиент, обрезка или надпись изменились, вставьте заранее подготовленный PNG. Выберите разрешение по самому крупному появлению логотипа в [презентации](../logotip-dlya-prezentacii/).

Для обложки в соцсети удобно положить в макет вектор. Пока вы двигаете фотографию и выбираете кегль заголовка, знак можно увеличивать сколько угодно. Сохраните редактируемый макет отдельно. В растр переводите всю обложку в момент экспорта. Так при подготовке следующего размера не придётся вырезать знак из картинки вместе с куском фотографии.

В типографии сначала спросят размер изделия. Для примера возьмём тот же PNG шириной 240 пикселей и требование печатника в 300 пикселей на дюйм. Делим 240 на 300 и получаем 0,8 дюйма, чуть больше двух сантиметров. На визитке этого может хватить. На папке шириной в десять сантиметров под один логотип потребуется уже около 1182 пикселей. Запись «300» в свойствах файла новых точек не добавит.

Если сохранились контуры, отдайте их верстальщику. Он подготовит [файл для печати](../logotip-dlya-pechati/) под конкретную технологию. Когда производство просит PDF, пересылать вместо него SVG только на том основании, что оба формата поддерживают вектор, рискованно. В готовом макете подрядчику могут понадобиться и размеры листа, и вылеты под обрез.

## Как получить PNG из SVG и проверить результат

В [каталоге логотипов](../../logos/) откройте нужную версию знака и посмотрите доступные форматы. Если нужен нестандартный размер, возьмите вектор. В [Figma](../../logos/design/figma/) выделите весь логотип и задайте при экспорте ширину в пикселях. Сравните размеры полученного PNG с расчётом. Другие способы собраны в статье [«Как конвертировать SVG в PNG»](../kak-konvertirovat-svg-v-png/).

Перед отправкой положите картинку по очереди на белый, тёмный и цветной фон. На первом легко пропустить белую плашку, на втором исчезнет чёрная надпись, на третьем проявятся полупрозрачные края, которые раньше сливались с фоном. Отдельно увеличьте внутренние просветы букв. При удалении фона с готовой картинки в них порой остаются белые островки.

### Зачем оставлять редактируемую копию надписи

Допустим, знак состоит из круга и названия компании. В редакторе вы видите одно целое, но название по‑прежнему можно исправить с клавиатуры. Если получатель откроет такой SVG без нужного шрифта, надпись может занять больше места и выйти за край холста. Этот дефект легко пропустить на компьютере автора, где установлены все рабочие шрифты.

Сделайте копию и переведите буквы в контуры. Закройте документ, заново откройте экспорт и сравните длину слова и форму характерных букв с оригиналом. На сайт отдайте проверенную копию. В рабочем документе оставьте строку редактируемой. Она пригодится, когда под названием понадобится заменить адрес сайта или набрать подпись на другом языке.

После такой подготовки получить точный PNG можно в любой момент. Даже если получателю нужен исключительно растр, оставьте подготовленный вектор у себя.

Обратный путь из PNG в SVG труднее. Программа не знает исходных кривых и может только автоматически обвести контуры. Это называется трассировкой. Обводка способна повторить и ступеньки, которые появились при уменьшении картинки, поэтому после неё дизайнеру приходится ровнять линии вручную.

## Что делать, когда PNG сохранили поверх исходника

Отдельный случай, который встречается чаще, чем кажется: вектор существовал, но потерялся. Дизайнер сдал проект, ушёл, и в папке компании остались только PNG для сайта. Формально логотип есть, фактически бренд лишился исходника и теперь при каждой новой задаче упирается в потолок разрешения.

Начните с поиска. Проверьте архив переписки с дизайнером, [облачную папку компании](../logotipy-oblachnyh-servisov/), пресс‑кит на собственном сайте и файлы у типографии, которая печатала визитки. Спросите и про AI, EPS и PDF. Внутри них могут сохраниться [редактируемые контуры](../vektornye-formaty-eps-ai-pdf-svg/).

Нашли знак на странице старого каталога? Попросите дизайнера открыть документ в векторном редакторе и выделить одну букву. Если видны узлы на контуре, есть из чего собрать исходник. Сверьте его с последней утверждённой версией. У старого логотипа могли отличаться и надпись, и расстояние от неё до знака.

Когда после всех поисков осталась одна маленькая картинка, выберите самый крупный и чистый экземпляр и [восстановите вектор](../kak-perevesti-logotip-v-vektor/). Сразу сохраните его там, откуда он не пропадёт при следующей смене подрядчика.

### Сколько байтов стоит второй размер

Возьмём [значок Figma](../../logos/design/figma/). В нашем каталоге его SVG весит 510 байт. Мы открыли этот файл в sharp 0.34.5 и вывели три PNG с прозрачностью, уровнем сжатия 9 и выключенной адаптивной фильтрацией. Картинка шириной 64 пикселя заняла 786 байт, 256 пикселей заняли 3 677 байт, 512 пикселей заняли 8 065 байт.

Если в архиве для партнёров нужны все три PNG, положите в него 12 528 байт растровых копий и подпишите размеры. На сайте с поддержкой SVG тот же знак можно показать во всех трёх размерах по одному адресу. Мы сравнили файлы на диске. Сколько данных получил конкретный браузер, покажет [проверка загрузки страницы](../ekologichnyj-veb-dizajn/).

## Какие файлы оставить под рукой

Вернёмся к размытому логотипу из начала. Для шапки мы выбрали SVG. Рядом с ним в папку для коллег положим PNG с подписью «Почта, показывать в размере 120 × 30». Получатель узнает, почему картинка вдвое больше своего места в письме, и не станет уменьшать её перед вставкой.

Когда логотип уходит партнёру, покажите на небольшой иллюстрации, где кончается сам знак и начинаются поля вокруг него. Это особенно полезно для белой версии на прозрачном фоне. Стоит человеку открыть её на белом листе, и файл покажется пустым. Положите рядом пример на тёмной подложке и явно подпишите его как образец. Тогда партнёр сможет проверить, что выбрал нужную версию, ещё до верстки.

Редактируемый оригинал оставьте отдельно. Если однажды понадобится вывеска во всю стену, у вас будет с чего начать.

---EN---

You download a logo, drop it into a website header and admire the result. A week later you notice that on a phone the letters look as if someone has breathed on the glass. There's another file with the same name in the folder. Should you have used the SVG? If it contains the outlines of the mark, try it. Keep the PNG for your email signature.

:::note When to use SVG or PNG
For a logo drawn in vectors, keep an editable master and make copies for each destination. Give the website an SVG with paths. For applications that accept only pixel images, export a PNG at the size the application needs.
:::

## What's inside each file?

One file can hold **instructions for drawing** the mark. The other stores **the finished picture**. Think of a curved letter with an opening in the middle. Both files can reproduce it exactly the way you want at one particular size. Enlarge it and the difference becomes easier to see.

**SVG** stands for Scalable Vector Graphics. It's a text file that describes shapes in XML. Points and Bézier curves can define the outside and inside of our letter. Add a fill or a stroke and the letter appears. When a browser draws it on screen, it calculates the pixels for the requested size. The same curves work at a height of 16 pixels and at 1,600.

**PNG** stands for Portable Network Graphics. It holds a fixed grid of pixels. Zoom in on the curve and you'll see partly transparent pixels around the edge. The editor used them to smooth the outline when you saved the file. Enlarge it beyond the available resolution and the program has to estimate the colours between neighbouring samples. A 200-pixel letter stretched across 400 pixels has no extra information to offer.

## Why a vector file can look blurry too

Look inside the SVG. It can contain the very same raster letter. A vector editor can place a photograph or a screenshot on a page and save the whole document as SVG. The page scales beautifully. The screenshot still has the same number of pixels.

[Open the SVG as text](../chem-otkryt-svg-fajl/) and look for `<image`. This element lets a file [include another image inside the SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image). A long string starting with `data:image/png` indicates an embedded PNG. Identify the part of the logo that depends on it. A subtle paper texture behind the mark is one thing. An entire wordmark stored that way deserves a closer look.

The screen itself is a second place where sharpness can disappear. Imagine a fine gap in an elaborate crest. At the requested size the gap occupies less than a physical pixel. A browser can faithfully calculate a grey edge, yet the gap looks closed. This is a job for a simpler [responsive version of the logo](../adaptivnyj-logotip/). An even larger source won't make the gap any wider on the screen.

## What changes when you edit the artwork?

An instruction to draw a circle of radius 45 and fill it green takes a few dozen bytes. The colour lives in a separate `fill` value. You can change it without touching the shape. Our [logo recolouring guide](../kak-izmenit-cvet-logotipa/) shows how. In a PNG you'll have to select the circle including the softened edges. Replace only the solid green and a thin green rim can survive around the new colour.

The finished picture has advantages of its own. Imagine a badge with a photograph of mountains inside the letters. A PNG can preserve the exact arrangement of highlights, shadows and cutouts across applications. A complex SVG may rely on a linked photograph, clipping paths and effects that another editor interprets differently. Try the file in the application that will actually receive it.

| Question | SVG with paths | PNG |
| --- | --- | --- |
| What kind of artwork? | Vector | Raster |
| What happens when enlarged? | Paths are rendered again | No new detail appears |
| What determines file size? | Complexity of the drawing | Pixel dimensions and image content |
| How do I recolour it? | Change a shape's fill | Select the relevant pixels |
| Can it be transparent? | Leave an area unpainted | Store pixel transparency |
| Does it work in email? | Test the receiving software | Useful for an image signature |
| Can I edit it in [Figma](../../logos/design/figma/)? | Move points on imported paths | Placed as a single picture |
| Can it go to print? | Prepare the layout to the printer's specifications | Check resolution at final size |

The table can't tell you which actual file will be smaller. A large area of one colour can compress very well in PNG. A tracing with thousands of unnecessary points can make an SVG surprisingly large. Measure the files you have and inspect what each contains.

## Calculating a PNG for a website header and an email

Take a logo four times as wide as it is tall. In the website design it occupies 160 × 40 pixels. A manager's email signature has room for 120 × 30. You have an SVG and a transparent PNG measuring 240 × 60. Will that one PNG do both jobs?

On a screen with two physical pixels for every layout pixel along each axis, the header needs 320 × 80 samples. Our PNG is short by 80 columns and 20 rows. In the signature it fits exactly. Multiply by the density along each axis to get the figures for another screen.

![Two file sizes for one space in a layout](/assets/blog/svg-ili-png-dlya-logotipa/example.webp "The logo occupies 160 × 40 CSS pixels. For a 2× display, double both file dimensions and keep the layout size.")

| Placement | Layout width | At 2× density | At 3× density |
| --- | --- | --- | --- |
| Website header | 160 | 320 | 480 |
| Email signature | 120 | 240 | 360 |

Use the SVG in the header and set its width to 160. One file now covers the different screens. If the site editor accepts raster images only, export the required sizes from the master and check which one it actually sends to the phone. A large original can be sitting in the library while the header requests a thumbnail.

For the signature, take the 240-pixel PNG for a 2× screen and set the display size to 120 × 30. Open a received message on a phone. If the mark pushes the manager's number onto another line, check whether the editor retained the display width. Without it the picture can occupy all 240 pixels. The [email signature guide](../logotip-dlya-email-podpisi/) covers testing across mail applications.

One more detail can throw off the calculation. Open the PNG on a contrasting background. With 20 transparent pixels on either side, the drawing occupies only 200 of the 240 pixels. At a display width of 120, the visible mark takes up 100. Remove accidental margins during export or include them in your calculations. Keep the intended clear space around the mark in the layout.

### Finding the point where sharpness went missing

Suppose you've exported a 480-pixel version for the header. The numbers look good and the phone still shows blurry letters. Save the image the page actually loaded and compare it with the upload. If the file coming back measures 160 pixels across, you've found the loss. Ask the developer to check the thumbnail size in the header template.

Did the file come back intact? Take a screenshot on the phone and open the original screenshot on a computer. Measure how many pixels the mark occupies in that image. Avoid sending it through a messenger that resizes photographs. Include any transparent margins when comparing the result with your source.

Export a fresh copy from the vector at exactly that size. Place it beside the relevant section of the screenshot at actual pixels. If both lose the same fine lines, try a simpler drawing. If only the screenshot suffers, look for a second resize or a fractional position in the layout. The [blurry logo checklist](../pochemu-logotip-razmytyj/) covers more places to look.

## What to supply for slides, social posts and print

A received message settled the email decision. With slides you may need several trials. Open the file on the presenting computer, export the deck as a PDF and check the version that goes to attendees. If a graphic changes on import, keep a PNG at the required size as a backup. See [logos in presentations](../logotip-dlya-prezentacii/) for placement and contrast checks.

For a social cover, place the vector in the working layout. You can move the photograph, change the crop and enlarge the mark without going back for another export. Then save the finished cover in a format the platform accepts. Inspect the thumbnail people will actually see. A crisp logo can still land underneath a profile picture or a row of controls.

A printer will ask for the physical size first. Take the same 240-pixel PNG and suppose the printer requests 300 pixels per inch. Divide 240 by 300 and you get 0.8 inches, just over two centimetres. That might work on a business card. A ten-centimetre logo on a folder would need about 1,182 pixels to meet the same target. Typing 300 into the file properties won't add any samples.

If you have the outlines, give them to the person preparing the layout. They can supply a [print file](../logotip-dlya-pechati/) that meets the shop's requirements for colour, page size and finishing. Ask for a proof at actual size, especially for fine reversed lettering on a dark background.

## Exporting and checking a PNG from SVG

In the [logo catalogue](../../logos/), open the version of the mark you need and check the available formats. For a custom size, take the vector. In [Figma](../../logos/design/figma/), select the whole mark and set the export width in pixels. Compare the resulting dimensions with your calculation. The guide to [converting SVG to PNG](../kak-konvertirovat-svg-v-png/) covers other ways to do it.

Before sending the picture, put it on white, dark and coloured backgrounds in turn. Look for an unexpected white rectangle, a pale rim, a clipped accent or an invisible part of the drawing. Open the final export in another viewer. A white canvas in an editor can hide a surprisingly large area of white paint.

### Why keep editable lettering?

Suppose a logo consists of a circle and the company name. In your editor the lettering uses an installed font. Open the file on a colleague's machine without that font and the width of the word might change. The last letter can run straight into the circle.

Make a copy and convert the lettering to paths. Close the document, reopen the copy and compare the width and spacing with the approved design. Keep the version with editable text separately. If the company changes a descriptor, the designer can return to real letters.

You can now make a precise PNG whenever you need one. Even if a partner wants an unusual banner size next week, the export starts from the same approved shapes.

Going back from PNG to SVG is harder. An application has to infer curves from a grid. Tracing can fit a surprising number of points to the softened edge of a circle. Check the result at large size before calling it a master.

## When someone saved a PNG over the original

Sometimes the vector existed. It just vanished from the folder after someone saved a convenient copy. Before paying to redraw the logo, look for the file that left the business the last time it ordered a sign, a set of cards or a trade show stand.

Check correspondence with the designer, the [shared cloud folder](../logotipy-oblachnyh-servisov/) and previous production packages. Look for [EPS, AI, PDF and SVG files](../vektornye-formaty-eps-ai-pdf-svg/). A PDF proof can contain a perfectly useful set of paths or a single flattened photograph of the page.

Found the mark on a page of an old catalogue? Ask a designer to inspect it in a vector editor. Can they select the individual outlines? Compare the lettering with the current approved version before bringing it back into circulation.

If the search leaves you with one small picture, find the largest and cleanest available reference and plan the [conversion back to vector](../kak-perevesti-logotip-v-vektor/). Check repeated letters, round corners and symmetrical parts against each other. A blocky edge in a tiny PNG gives you very little evidence about the exact shape of the original curve.

### What does a second size cost?

Take the [Figma icon](../../logos/design/figma/). The SVG in our catalog is 510 bytes. We opened it in sharp 0.34.5 and exported three transparent PNGs with compression level 9 and adaptive filtering off. At 64 pixels wide the file took 786 bytes. At 256 pixels it took 3,677 bytes and at 512 pixels it took 8,065 bytes.

If partners need all three PNGs, label them by size and include the 12,528 bytes of raster copies in their kit. On a website that supports SVG one URL can serve all three sizes. We measured files on disk. A [page load test](../ekologichnyj-veb-dizajn/) will show how much data a particular browser received.

## Which files to keep close at hand

Back to the cloudy logo at the beginning. We chose the SVG for the header. Beside it in the team folder, put a PNG labelled “Email, display at 120 × 30”. The recipient now knows why the picture is twice the size of its slot and can leave the file alone before inserting it.

When a partner needs the logo, include a small example showing where the drawing ends and the required clear space begins. Specify a background and the intended display size. That example can save an entire round of messages about why the mark looks smaller than the one next to it.

Keep the editable original separately. When someone orders a shop sign a year from now, they'll have the curves the designer drew, all the way back before a mail editor or website thumbnail ever touched them.
