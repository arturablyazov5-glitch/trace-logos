---
title: Как уменьшить вес PNG и проверить, изменились ли пиксели
title_en: How to shrink a PNG and check whether the pixels changed
description: Что делать, когда PNG превышает лимит загрузки. Сравниваем сжатие без потерь, уменьшение размеров и сокращение палитры на логотипе, снимке экрана и фотографии.
description_en: Get a PNG under an upload limit. Compare lossless compression, resizing and palette reduction on a logo, a screenshot and a photograph.
date: 2026-08-12
updated: 2026-12-27
slug: kak-umenshit-ves-png
tags: Инструкции, Форматы, Оптимизация
tags_en: How-to, File formats, Optimization
figure: example.webp 1440x810
---

Форма принимает PNG до 200 КБ. Ваш логотип занимает 270 КБ, и после команды «Сохранить как» редактор выдаёт почти такой же файл. Прежде чем двигать ползунок качества, посмотрите на два соседних требования в форме. Есть ли обязательные размеры в пикселях? Нужен ли прозрачный фон? От этих ответов зависит, какие способы сжатия вам доступны.

:::note Как сохранить каждый пиксель
Сделайте копию PNG и попробуйте оптимизацию без потерь. Сравните декодированные изображения. Если файл по‑прежнему велик, придётся решить, чем можно поступиться. Уменьшение ширины меняет сетку пикселей, а сокращение палитры может изменить цвета даже при прежних размерах.
:::

## Почему два одинаковых с виду файла занимают разное место

Возьмём квадрат со стороной 1000 пикселей. В нём миллион точек. Если для каждой записать по одному байту на красный, зелёный, синий и прозрачность, получится четыре миллиона байтов исходных данных. При стороне 4000 пикселей точек уже шестнадцать миллионов. Для такого же представления понадобится 64 миллиона байтов.

Это расчёт для распакованного массива. По нему нельзя узнать вес готового PNG. Нарисуйте на первом квадрате красный круг с ровной заливкой, а во второй поместите снимок красной вязаной шапки. Даже если привести обе картинки к одному размеру, у шапки на каждом участке будут блики, тени и отдельные ворсинки. Описать эти изменения компактно гораздо сложнее.

В [спецификации PNG](https://www.w3.org/TR/png-3/) описаны фильтры, которые помогают подготовить строки изображения к сжатию. Например, вместо полного значения каждого байта можно записывать разницу с соответствующим байтом предыдущего пикселя. На длинной полосе одного цвета получится много нулей. При чтении файла программа восстановит исходные значения.

Оптимизатор может подобрать другую комбинацию фильтров и настроек сжатия. Поэтому два файла иногда различаются по размеру, хотя после распаковки вы получите одинаковую картинку. Если редактор уже выбрал удачные параметры, второй проход может вообще ничего не дать. Обещать экономию в процентах до проверки конкретного изображения бессмысленно.

## Как узнать, какие размеры оставить

Вернёмся к форме загрузки. Допустим, для логотипа отведено место шириной 400 пикселей, а в свойствах файла вы видите ширину 4000. Если картинку будут показывать только в этом блоке, подготовьте пробную копию шириной 800 пикселей. Получится по две точки изображения на каждый пиксель макета по горизонтали. На экране с соответствующей плотностью можно проверить, хватило ли этого запаса.

При сохранении пропорций высота тоже уменьшится в пять раз. В картинке останется одна двадцать пятая исходного числа точек. Это веская причина начать с размеров. Точное соотношение размеров файлов на диске станет известно только после экспорта.

Когда форма требует ровно 1200 на 630 пикселей, приём с уменьшением не подходит. Проверьте тогда, что именно занимает площадь. На прозрачном холсте иногда лежит маленькая эмблема, вокруг которой дизайнер оставил поля для презентации. Если удалить поля и вновь растянуть знак на весь холст, он станет крупнее и может даже прибавить в весе. Сначала согласуйте границы с тем, кто будет размещать картинку.

При экспорте из [Figma](../../logos/design/figma/) проверьте, что выделено в макете. У группы с логотипом и окружающего фрейма могут быть разные размеры. Сверьте результат в свойствах готового файла. Если знак планируют показывать в нескольких местах, соберите отдельные варианты по [размерам для сайта и соцсетей](../razmery-logotipa-dlya-sajta-i-socsetej/).

:::warning Куда положить оригинал
Оставьте исходник в отдельной папке и называйте копии по ширине, например `logo-800.png`. Когда понадобится картинка для большого экрана, снова откройте оригинал. Увеличение маленькой копии даст [размытые края](../pochemu-logotip-razmytyj/).
:::

## Как сжать PNG без потерь и доказать это

Для начала скопируйте готовый экспорт в файл `trial.png`. Если у вас установлена утилита [Oxipng](https://github.com/oxipng/oxipng), выполните в папке с копией команду `oxipng -o 2 trial.png`. Утилита может перезаписать входной файл. Оригинал в этом опыте останется для сравнения. Альтернативный инструмент для такой задачи называется [OptiPNG](https://optipng.sourceforge.net/).

Запишите размер обоих файлов в байтах. Сравнивайте именно длину файла, потому что строка «На диске» в свойствах может учитывать выделенное место с округлением. Для загрузки возле предельного значения пригодится небольшой запас. Сайт и редактор могут по‑разному переводить байты в килобайты.

Для обычной статичной восьмибитной картинки можно сверить пиксели с помощью библиотеки [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html). В интерактивной консоли Python с установленной библиотекой введите по очереди следующие строки. Здесь первый файл называется `source.png`, второй содержит результат оптимизации.

```python
from PIL import Image
a = Image.open("source.png").convert("RGBA")
b = Image.open("trial.png").convert("RGBA")
print(a.size == b.size and a.tobytes() == b.tobytes())
```

Ответ `True` означает, что размеры и значения каналов после такого преобразования совпали. В проверку попадает даже цвет полностью прозрачных пикселей. Глазом его увидеть нельзя. Если вам нужен файл с теми же значениями каналов, такое сравнение полезнее просмотра на увеличении.

У опыта есть границы. Преобразование в восьмибитное представление может скрыть различия в шестнадцатибитном оригинале. Для анимированного PNG нужно проверять каждый кадр и длительность показа. Цветовой профиль тоже сравните отдельно. Два одинаковых набора чисел с разными профилями могут выглядеть по‑разному в программах, которые учитывают цветовой профиль.

## Когда фильтр увеличивает PNG

Мы проверили два файла из каталога. Значок [Telegram](../../logos/social/telegram/) отрисовали из SVG в размере 512 × 512 пикселей. Для [Авиасейлс](../../logos/travel/aviasales/) взяли растровый вариант aviasales‑2026.png размером 1024 × 1024. Каждый растр записали в PNG через sharp 0.34.5 три раза. Числа в таблице даны в байтах.

| Размер | Уровень 6 | Уровень 9 | Уровень 9 с адаптивным фильтром |
| --- | --- | --- | --- |
| 512 × 512 | 11 163 | 6 462 | 7 615 |
| 1024 × 1024 | 816 356 | 811 835 | 622 881 |

У первого значка фильтр добавил 1 153 байта, у второго сэкономил 188 954 по сравнению с уровнем 9 без фильтра. У всех шести файлов проверили декодированные каналы RGBA. Каждый байт совпал с соответствующим байтом входного растра.

![Размер двух PNG в байтах с фильтром и без него](/assets/blog/kak-umenshit-ves-png/example.webp "Красная полоса показывает уровень 9, синяя добавляет адаптивный фильтр. Сравнивайте полосы внутри каждой карточки, у них разные шкалы.")

:::widget icon-row
social/telegram
travel/aviasales
:::

Сохраните исходный файл среди участников сравнения. Второй PNG до обработки весил 700 698 байт. Если бы мы ограничились повышением уровня сжатия до девяти, то отправили бы на сайт файл на 111 137 байт тяжелее исходного.

## Когда стоит сократить палитру

Теперь представим обратную ситуацию. Площадка просит ровно 1200 на 630 пикселей, а после оптимизации файл всё ещё на 40 КБ тяжелее лимита. На картинке белый текст, синяя плашка и тень. Попробуем заменить подробное описание каждого пикселя номером цвета в таблице.

Индексированный PNG вмещает до 256 записей палитры. К ним можно привязать разную степень прозрачности. Если все исходные сочетания цветов и прозрачности помещаются в таблицу, иногда удаётся обойтись без изменения пикселей. Когда сочетаний больше, программе приходится выбирать близкие оттенки и объединять их. Такой процесс называют квантованием.

Для логотипа из двух фирменных цветов 256 записей на первый взгляд кажутся избыточными. Увеличьте край наклонной буквы. Сглаживание добавило промежуточные значения прозрачности. Чуть ниже лежит тень с собственным набором полутонов. Даже у такого простого рисунка есть места, где сокращение палитры станет заметным.

Получите три варианта с разным числом цветов, если редактор позволяет их задать. Начните с 256, затем попробуйте 128 и 64. Каждый раз открывайте один и тот же исходный экспорт. Иначе на последнем шаге вы будете оценивать суммарный эффект нескольких преобразований.

| Что видно после экспорта | Где искать причину | Какую пробу сделать |
| --- | --- | --- |
| Полосы в плавной тени | Близкие оттенки слились | Увеличить палитру или убрать тень в макете |
| Крупинки на заливке | Программа имитирует оттенки соседними точками | Сравнить версии с дизерингом и без него |
| Белая линия на тёмном фоне | По краю остались светлые пиксели | Проверить оригинал на том же фоне |
| Изменился основной синий | Оптимизатор объединил цвета | Сравнить значения в середине плашки |

Дизеринг особенно интересно проверить на градиенте. На расстоянии расставленные рядом точки могут скрыть резкую ступеньку между оттенками. Вблизи появится зерно. Из‑за чередования точек вес файла иногда растёт. Смотрите сразу на две вещи, плавность перехода в рабочем масштабе и число байтов после сохранения.

## Чем обработать один файл и целую папку

В [Squoosh](https://squoosh.app/) откройте изображение и передвиньте границу сравнения на участок с мелкими буквами. Выберите выходной формат и проверьте, что скачали именно PNG. По [описанию разработчиков](https://github.com/GoogleChromeLabs/squoosh) обработка идёт в браузере. Для закрытых материалов сначала сверяйтесь с правилами своей команды.

Сервис [TinyPNG](https://tinypng.com/) применяет сжатие с потерями. Попробуйте его для общедоступной картинки, если допустимы небольшие изменения оттенков. После скачивания приложите результат к тому же тестовому макету. Уменьшившееся число килобайтов ничего не говорит о состоянии конкретной буквы.

При повторяющихся задачах удобнее сохранить параметры. Для копии одного файла попробуйте `pngquant --quality=65-85 trial.png`. Числа задают диапазон качества по шкале [pngquant](https://github.com/kornelski/pngquant). Нижняя граница позволяет программе отказаться от результата, который она оценивает слишком низко. Процент экономии и точный лимит веса эта команда не задаёт.

Прежде чем обрабатывать папку, отберите по одному представителю каждого типа изображений. Пусть в пробе будут значок с чётким контуром, снимок интерфейса с мелким текстом и обложка с фотографией. После обработки сверьте имена входных и выходных файлов. При отказе программы сохранить один из вариантов в папке может оказаться меньше результатов, чем ожидалось.

## Как подготовить снимок интерфейса с мелким текстом

У снимка экрана свои ограничения. Допустим, вы пишете инструкцию о настройке профиля и хотите показать единственный переключатель. На исходном снимке видны весь рабочий стол, фотография пользователя и большое фоновое изображение. Если пропорционально уменьшить весь кадр до ширины статьи, подпись к переключателю придётся читать через увеличительное стекло.

Сначала выделите нужную область. Оставьте заголовок окна, название раздела и сам переключатель с подписью. Если путь к нему читатель уже прошёл в предыдущем шаге, остальную часть окна можно отрезать. Проверьте, остались ли ориентиры, по которым человек узнает нужный экран. Иногда достаточно вернуть одну строку над выделенной областью.

Экспортируйте кадр без изменения масштаба и посмотрите, укладывается ли он в лимит после обычной оптимизации. Удаление большой фотографии может дать больше экономии, чем сокращение палитры всего снимка. Текст при такой обрезке сохраняет исходную резкость. Перед публикацией проверьте, что в кадр случайно не попали личные сведения.

Если для объяснения всё же нужен общий план, разделите иллюстрацию на две. На первой покажите целое окно в уменьшенном виде и обведите нужный раздел. На второй дайте крупный фрагмент с подписью переключателя. Сравните суммарный размер двух картинок с весом первой версии. Для ограничения на один файл и для общей скорости загрузки страницы это разные расчёты.

### Что делать с прозрачными краями логотипа

У логотипа вместо мелкого текста чаще страдает стык рисунка с фоном. Сделайте под копией три прямоугольника. Один залейте белым, второй чёрным, для третьего возьмите основной цвет страницы. Передвигайте одну и ту же картинку по этим фонам, сохраняя масштаб. В первую очередь смотрите на внутреннюю сторону колец, наклонные штрихи и обводку.

Если светлая полоска видна уже у исходника, вернитесь к этапу [удаления фона](../kak-ubrat-fon-s-kartinki/). При отделении знака от белой подложки по краю мог остаться ряд почти белых точек. Повторное сжатие сохранит дефект или сделает его заметнее. Лучше заново получить [прозрачный логотип](../logotip-s-prozrachnym-fonom/) из исходного макета.

В файле для сравнения оставьте подложки отдельными слоями. Перед экспортом выключите их и откройте результат заново. Привычная шахматная сетка редактора иногда маскирует дефект, поэтому повторите проверку поверх сплошных цветов. Если логотип проходит её на всех трёх фонах, запишите выбранный способ экспорта рядом с именем файла. При замене версии знака вам пригодится эта запись.

## Как выбрать между двумя подходящими копиями

Допустим, из тех же 270 КБ получились две версии. Первая занимает 193 КБ, вторая всего 115 КБ. Это условные цифры для примера. На светлом фоне обе выглядят одинаково. На тёмном вокруг белой надписи более лёгкого файла появляется рваный серый край. Для формы с лимитом 200 КБ я бы оставил первую копию.

Загрузите её и посмотрите, какой файл показывает сама площадка. Бывает, что после загрузки сайт нарезает миниатюры и повторно меняет размер. Откройте картинку из готовой карточки отдельно и сравните её размеры с вашими. Если искажения появились только на этом этапе, проверьте настройки миниатюры до следующего экспорта.

Если ни одна копия не проходит, вернитесь к требованиям. Для снимка без прозрачности сравните [PNG и JPG](../png-ili-jpg-chto-luchshe/). Для прозрачной фотографии на сайте попробуйте [WebP](../chto-takoe-webp/). В [каталоге Trace Logos](../../logos/) этот формат используется для миниатюр, при этом посетитель может получить исходный файл из карточки. Для знака с готовыми векторными контурами стоит проверить [поддержку SVG](../svg-ili-png-dlya-logotipa/).

Если площадка принимает исключительно PNG, смена формата ничего не решит. Попробуйте в исходном макете заменить шумную фактуру ровным цветом и убрать широкую полупрозрачную тень. Сделайте по одному экспорту после каждого изменения. Так вы узнаете, какую именно деталь пришлось убрать ради лимита и можно ли вернуть остальные.

---EN---

The upload form accepts PNGs up to 200 KB. Your logo takes 270 KB and Save As produces a file almost the same size. Before moving a quality slider, check two other requirements on the form. Are specific pixel dimensions mandatory? Do you need a transparent background? Those answers determine which compression methods you can use.

:::note How to keep every pixel
Make a copy of the PNG and try lossless optimization. Compare the decoded images. If the file is still too large, decide where you can compromise. Reducing width changes the pixel grid, while shrinking the palette can change colors even at the original dimensions.
:::

## Why two files that look identical can take up different amounts of space

Take a square measuring 1,000 pixels on each side. It contains a million pixels. Store one byte each for red, green, blue and opacity at every pixel and you'll have four million bytes of raw data. A square 4,000 pixels across contains sixteen million pixels. The same representation would take 64 million bytes.

That's a calculation for an uncompressed array. It can't tell you the finished PNG size. Draw a solid red circle in the first square and place a photograph of a red knitted hat in the second. Even at equal dimensions, the hat will have highlights, shadows and individual fibers throughout. Those variations take more work to describe compactly.

The [PNG specification](https://www.w3.org/TR/png-3/) describes filters that prepare image rows for compression. For instance, an encoder can store the difference between each byte and the corresponding byte of the previous pixel. A long strip of one color produces plenty of zeros. The decoder recovers the original values when it reads the file.

An optimizer can choose another combination of filters and compression settings. That explains how two files can differ in size yet produce the same image when decompressed. If the editor already chose effective settings, a second pass might save nothing. There's little point promising a percentage before testing a particular image.

## How to decide which dimensions to keep

Back to the upload form. Say the logo has a space 400 pixels wide and the file properties show a width of 4,000. If the image will appear only in that block, try a copy 800 pixels wide. That gives you two image pixels for every horizontal pixel in the layout. Check whether that's enough on a display with the corresponding density.

With proportions preserved, the height also drops by a factor of five. The picture now contains one twenty-fifth of the original pixel count. That's a compelling reason to look at dimensions first. You'll know the actual ratio of file sizes only after exporting.

If the form requires exactly 1200 × 630 pixels, shrinking the image is off the table. Check what's occupying the space. A small emblem may sit on a transparent canvas with margins the designer left for a presentation. If you remove those margins and enlarge the mark to fill the canvas again, it might even gain file size. Agree on the boundaries with whoever will place the image first.

When exporting from [Figma](../../logos/design/figma/), check what you've selected. A logo group and its surrounding frame can have different dimensions. Confirm the result in the finished file properties. If the mark will appear in several places, make separate versions using the [dimensions for websites and social media](../razmery-logotipa-dlya-sajta-i-socsetej/).

:::warning Where to keep the original
Leave the source in a separate folder and name copies by width, for example `logo-800.png`. When you need a picture for a large screen, go back to the original. Enlarging a small copy will give you [blurry edges](../pochemu-logotip-razmytyj/).
:::

## How to compress PNG without losing data and verify the result

Start by copying the finished export to a file called `trial.png`. If you have [Oxipng](https://github.com/oxipng/oxipng) installed, run `oxipng -o 2 trial.png` in the folder containing the copy. The utility may overwrite its input file. In this experiment the original stays available for comparison. [OptiPNG](https://optipng.sourceforge.net/) is another tool for the job.

Record both file sizes in bytes. Compare the actual file lengths because "Size on disk" in file properties may reflect rounded storage allocation. Leave a small margin when uploading near a limit. The site and editor may convert bytes to kilobytes differently.

For a typical static eight-bit image, you can compare pixels with the [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html) library. Enter the following lines one at a time in an interactive Python console with the library installed. Here the original is called `source.png` and the second file contains the optimized result.

```python
from PIL import Image
a = Image.open("source.png").convert("RGBA")
b = Image.open("trial.png").convert("RGBA")
print(a.size == b.size and a.tobytes() == b.tobytes())
```

A result of `True` means the dimensions and channel values matched after this conversion. The test even includes the color of fully transparent pixels. You can't see that color by eye. When you need identical channel values, this comparison tells you more than zooming in.

The experiment has limits. Converting to an eight-bit representation can hide differences in a sixteen-bit original. An animated PNG requires checking each frame and its display duration. Compare color profiles separately too. Two identical sets of numbers with different profiles can look different in color-managed applications.

## When a filter makes a PNG bigger

We tested two files from the catalog. We rendered the [Telegram](../../logos/social/telegram/) SVG at 512 × 512 pixels. For [Aviasales](../../logos/travel/aviasales/) we used the 1024 × 1024 raster variant aviasales-2026.png. We encoded each raster three times with sharp 0.34.5. The table shows file sizes in bytes.

| Size | Level 6 | Level 9 | Level 9 with adaptive filtering |
| --- | --- | --- | --- |
| 512 × 512 | 11,163 | 6,462 | 7,615 |
| 1024 × 1024 | 816,356 | 811,835 | 622,881 |

Compared with level 9 without adaptive filtering, enabling the filter added 1,153 bytes to the first icon and saved 188,954 on the second. We decoded all six PNGs and checked every RGBA byte against its input raster. All matched.

![Two PNG files in bytes with and without filtering](/assets/blog/kak-umenshit-ves-png/example.webp "Red shows level 9 and blue adds adaptive filtering. Compare bars within each card because the scales differ.")

:::widget icon-row
social/telegram
travel/aviasales
:::

Keep the original file in the running. The second PNG started at 700,698 bytes. Simply turning compression up to nine would have sent an extra 111,137 bytes to the browser.

## When to reduce the palette

Now take the opposite situation. The platform wants exactly 1200 × 630 pixels and the optimized file is still 40 KB over the limit. The picture has white type, a blue panel and a shadow. Let's try replacing a full description of each pixel with the index of a color in a table.

An indexed PNG can hold up to 256 palette entries. Each can have its own degree of transparency. If all the original combinations of color and opacity fit into that table, you may be able to keep every pixel intact. When there are more combinations, the program has to select similar shades and merge them. This process is called quantization.

For a logo with two brand colors, 256 entries might seem excessive. Zoom in on the edge of a slanted letter. Antialiasing has introduced intermediate opacity values. Just below it there's a shadow with a range of tones of its own. Even a simple drawing has areas where a smaller palette can show.

Make three versions with different color counts if your editor lets you set them. Start at 256, then try 128 and 64. Open the same original export each time. Otherwise the last step will show the cumulative effect of several conversions.

| What you see after export | Likely cause | What to try |
| --- | --- | --- |
| Bands in a smooth shadow | Similar shades merged | Increase the palette or remove the shadow in the design |
| Grain in a flat fill | The program simulates shades with neighboring dots | Compare versions with and without dithering |
| White line on a dark background | Light pixels remain along the edge | Check the original on the same background |
| The primary blue changed | The optimizer merged colors | Compare values in the middle of the panel |

A gradient makes a particularly useful dithering test. From a distance, dots placed next to each other can hide an abrupt step between tones. Up close you'll see grain. The alternating dots sometimes increase file size. Check both the smoothness of the transition at display size and the byte count after saving.

## Which tools to use for one file or a whole folder

Open the image in [Squoosh](https://squoosh.app/) and drag the comparison divider over an area with small lettering. Select the output format and confirm that the downloaded file is a PNG. According to the [developers' description](https://github.com/GoogleChromeLabs/squoosh), processing takes place in the browser. For confidential material, check your team's rules first.

[TinyPNG](https://tinypng.com/) uses lossy compression. Try it on a public image if slight shifts in color are acceptable. Place the downloaded version in the same test layout. A smaller kilobyte count tells you nothing about what happened to a particular letter.

For recurring tasks it's useful to save the settings. Try `pngquant --quality=65-85 trial.png` on a copy of one file. The numbers specify a quality range on the [pngquant](https://github.com/kornelski/pngquant) scale. The lower bound lets the program reject a result it rates too low. This command sets neither a savings percentage nor an exact file size limit.

Before processing a folder, select one sample of each image type. Include an icon with a crisp outline, an interface screenshot with small text and a cover featuring a photograph. After processing, compare input and output filenames. If the program declines to save a version, you could end up with fewer results than expected.

## How to prepare an interface screenshot with small text

Screenshots have their own constraints. Suppose you're writing instructions for profile settings and want to show a single switch. The original screenshot captures the whole desktop, the user's photograph and a large background image. Shrink the entire frame proportionally to the width of the article and readers will need a magnifying glass for the switch label.

Select the relevant area first. Keep the window title, section name and switch with its label. If the reader followed the route there in the previous step, you can crop the rest of the window. Check that enough landmarks remain to recognize the screen. Sometimes restoring a single line above the selection is enough.

Export the crop without scaling and check whether it meets the limit after ordinary optimization. Removing a large photo can save more than reducing the palette of the entire screenshot. Cropping like this preserves the original sharpness of the text. Before publishing, check for any personal details that slipped into the frame.

If the explanation still needs an overview, split the illustration in two. Show a reduced view of the entire window in the first and outline the relevant section. Use the second for a close-up of the switch label. Compare the combined size of both pictures with the first version. A per-file limit and total page load call for different calculations.

### What to do about transparent logo edges

On a logo the trouble spot is often where the drawing meets the background. Make three rectangles underneath a copy. Fill one white, another black and the third with the primary page color. Move the same picture over the backgrounds at a constant scale. Inspect the inside of rings, diagonal strokes and outlines first.

If the original already shows a pale strip, revisit [background removal](../kak-ubrat-fon-s-kartinki/). Separating a mark from white may have left a row of nearly white dots along the edge. Repeated compression will preserve the defect or make it easier to see. It's better to export a new [transparent logo](../logotip-s-prozrachnym-fonom/) from the source layout.

Keep the test backgrounds on separate layers in the comparison file. Hide them before export and reopen the result. The editor's familiar checkerboard can conceal a defect, so repeat the check over solid colors. If the logo passes on all three, record the export method alongside the filename. You'll need that note the next time the logo changes.

## How to choose between two copies that fit

Suppose the same 270 KB original yields two versions. One takes 193 KB and the other just 115 KB. These figures are illustrative. On a light background they look identical. On dark, the smaller file shows a ragged gray edge around the white lettering. For a form with a 200 KB limit, I'd keep the first copy.

Upload it and see which file the platform actually displays. Some sites create thumbnails and resize images again after upload. Open the picture from the finished listing separately and compare its dimensions with yours. If the distortion appeared only at that stage, check thumbnail settings before another export.

If neither copy works, return to the requirements. For a photograph without transparency, compare [PNG and JPG](../png-ili-jpg-chto-luchshe/). For a transparent photograph on a website, try [WebP](../chto-takoe-webp/). The [Trace Logos catalog](../../logos/) uses that format for thumbnails while visitors can get the original file from the detail page. For a mark with existing vector paths, check [SVG support](../svg-ili-png-dlya-logotipa/).

If the platform accepts PNG alone, switching formats won't help. In the source layout, try replacing a noisy texture with a solid color and removing a broad translucent shadow. Export after each change. That way you'll know exactly which detail had to go to meet the limit and whether you can restore the rest.
