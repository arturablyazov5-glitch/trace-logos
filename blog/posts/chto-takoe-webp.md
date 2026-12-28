---
title: Что такое WebP, чем его открыть и когда выбрать PNG или JPG
title_en: What is WebP? How to open it and when to choose PNG or JPG
description: Как открыть WebP, сохранить картинку в PNG и сравнить сжатие фотографий, скриншотов и прозрачных изображений на сайте. Пример с каталогом товаров.
description_en: Open WebP files, save them as PNG and compare compression on photos, screenshots and transparent images. A product catalog shows how to choose export settings.
date: 2026-07-25
updated: 2026-12-27
slug: chto-takoe-webp
tags: Форматы, Веб, Оптимизация
tags_en: Formats, Web, Optimization
figure: example.webp 1440x810
---

Скачали картинку с сайта, а она в непривычном формате.webp и редактор отказывается её открывать? Попробуйте перетащить файл в окно браузера. Если видите нужное изображение, осталось решить, что с ним делать. Для вставки в документ можно сохранить копию в PNG. Для своего сайта, возможно, стоит оставить WebP.

**WebP** хранит изображение в виде пикселей. В одном файле может лежать фотография, рисунок на прозрачном фоне или целая анимация. У формата есть два способа сжатия. Один позволяет сэкономить на малозаметных деталях. Другой сохраняет исходные цвета видимых пикселей. От выбора режима зависит и размер файла, и то, сможете ли вы потом прочесть мелкую надпись на упаковке.

## Как открыть WebP и сохранить картинку в PNG

Отдельный просмотрщик для начала не нужен. Формат открывают [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/), [Edge](../../logos/search/edge/) и [Opera](../../logos/search/opera/). Перетащите файл из папки загрузок на пустую вкладку. Посмотрите, движется ли изображение. Если движется, при обычном экспорте в PNG вы рискуете получить один неподвижный кадр.

Для статичной картинки откройте файл в редакторе с поддержкой WebP. Выберите экспорт, укажите PNG и новое имя. Оставьте исходные размеры и включите сохранение прозрачности, если редактор предлагает такой выбор. Закройте результат и откройте его в той программе, для которой готовили картинку.

Когда в редакторе нет поддержки WebP, пригодится бесплатная утилита [dwebp](https://developers.google.com/speed/webp/docs/dwebp). После установки откройте папку с файлом в терминале и выполните `dwebp photo.webp -o photo.png`. Рядом с оригиналом появится копия. Команда рассчитана на неподвижные изображения.

Просто поменять расширение в имени не получится. Если переименовать `photo.webp` в `photo.png`, данные внутри останутся прежними. По той же причине не стоит считать неудачную попытку открытия доказательством того, что картинка испорчена. Для начала проверьте, понимает ли программа формат.

### Почему после конвертации файл вырос, а изображение осталось прежним

Представьте фотографию на странице товара. Перед публикацией её уже сжали с потерями. Мелкие ворсинки на ткани слились, на тёмном фоне пропали переходы между близкими оттенками. PNG аккуратно запишет всё, что осталось на момент открытия WebP. Восстановить ворсинки по этим данным нельзя.

Если фотография нужна для большого плаката, попросите исходный снимок. Для небольшой картинки в отчёте достаточно конвертации. Отдельно проверьте границы предмета. Когда копия нужна с прозрачностью, сохранение в JPG заменит её сплошным фоном. Отличия этих двух форматов разбираем в статье [«PNG или JPG»](../png-ili-jpg-chto-luchshe/).

## Какой режим WebP выбрать для своего сайта

На стороне владельца сайта задача обратная. У вас есть исходник и несколько способов отдать его читателю. Начните с того, какую деталь вы не готовы потерять.

| Изображение | Что попробовать первым | Где смотреть результат |
| --- | --- | --- |
| Фотография интерьера | WebP с потерями | Деревянные поверхности, тени на стене |
| Предмет без фона | WebP с прозрачностью | Контур предмета на разных подложках |
| Снимок экрана | WebP без потерь и PNG | Подписи, тонкие разделители, мелкие цифры |
| Рисунок с ровными заливками | PNG, WebP без потерь или исходный SVG | Границы контрастных цветов |
| Короткая анимация | Анимированный WebP | Начало, конец и стык при повторе |

В режиме с потерями кодировщик использует соседние участки картинки, чтобы предсказать содержимое следующего. Хранить разницу между предсказанием и оригиналом иногда дешевле, чем записывать всё подряд. От того, насколько точно сохранили эту разницу, зависит вид восстановленного изображения.

В режиме без потерь важнее другое свойство. Можно открыть две копии, положить одну поверх другой в редакторе и сравнить значения пикселей. Если обнаружили различие в видимой области, проверьте, не поменяли ли при экспорте размер или цветовой профиль. Само переключение режима сжатия не должно обесцветить предмет.

## Сколько можно сэкономить на фотографиях

В [описании формата](https://developers.google.com/speed/webp/) разработчики из [Google](../../logos/search/google/) приводят результаты своих сравнений. В их тестах WebP без потерь занимал на 26% меньше места, чем PNG. В сравнении с JPEG при сопоставимом качестве выигрыш WebP с потерями составил от 25 до 34 процентов.

Это два разных опыта. В одном можно проверить совпадение пикселей, во втором приходится определять, какое качество считать сопоставимым. Применять процент из одной строки к любой картинке из своей папки рискованно. Имеет значение даже то, каким способом вы до этого [оптимизировали PNG](../kak-umenshit-ves-png/).

Возьмём условную страницу магазина с двенадцатью фотографиями товара. Пусть в сетке каждая занимала 180 килобайт, а после экспорта стала занимать 120. Разница составит 720 килобайт, если человек просмотрит всю страницу и скачает все двенадцать файлов. Когда на первом экране загружаются только три фотографии, при открытии страницы он сэкономит 180 килобайт.

Теперь предположим, что над сеткой стоит большая фотография витрины. Уменьшив её с 900 до 600 килобайт, вы сэкономите на первом экране 300 килобайт. Относительное сокращение у всех фотографий одинаковое. Для покупателя, который зайдёт в первый товар и уйдёт со страницы, больше пользы принесёт работа над витриной.

## Как подготовить прозрачную карточку товара

Допустим, магазин продаёт настольные лампы. Фотограф передал вырезанную лампу на прозрачном фоне в PNG шириной 2400 пикселей. Покупатель увидит её в сетке шириной 300 пикселей, а при открытии карточки сможет рассмотреть вблизи. На распродаже белую подложку заменят светло‑голубой.

Оставьте исходник в отдельной папке. Для сетки подготовьте копию шириной 600 пикселей, если хотите покрыть экраны с удвоенной плотностью. Большой снимок понадобится при увеличении. Пока человек листает сетку, загружать его для каждой лампы незачем.

Сначала сохраните уменьшенную копию в PNG. Она будет образцом. Если сравнивать новый WebP сразу с исходником шириной 2400 пикселей, в разницу попадёт ещё и уменьшение каждой стороны в четыре раза. На месте шестнадцати исходных пикселей останется один. Трудно понять, сколько сэкономил именно формат.

### Три экспорта из одного источника

Для повторяемого сравнения подойдёт утилита [cwebp](https://developers.google.com/speed/webp/docs/cwebp). Назовите уменьшенный образец `lamp.png`. Каждая команда читает один и тот же файл, результаты пишутся под разными именами.

- `cwebp -lossless lamp.png -o lamp-lossless.webp` сохранит изображение без потерь в видимой части.
- `cwebp -q 85 lamp.png -o lamp-85.webp` даст первую пробу с потерями.
- `cwebp -q 65 lamp.png -o lamp-65.webp` покажет, что изменится, если сильнее сжать цвета.

Значения 85 и 65 задают настройки кодировщика. Они не означают, что от оригинала останется ровно 85 или 65 процентов деталей. Не сравнивайте по этим числам качество JPEG и WebP. Откройте сами картинки.

У лампы есть тонкий чёрный провод, матовый плафон и едва заметная тень под основанием. На белом фоне рассмотрите провод. На голубом проверьте, сохранилась ли тень без светлой каймы. Если сквозь отверстия в стойке видны белые пятна во всех копиях, вернитесь к образцу. Возможно, они остались ещё при [удалении фона](../kak-ubrat-fon-s-kartinki/).

По плафону удобно сравнивать плавные переходы. Поставьте рядом две версии одинакового размера. Если на более лёгкой появились заметные полосы, вернитесь к следующему по весу варианту. Если полосы видны только при увеличении в восемь раз, проверьте отдельно большую фотографию для карточки. Покупатель будет приближать именно её.

:::note Когда нужен точный цвет невидимых пикселей
При полной прозрачности цвет точки на экране не виден. Для дальнейшей обработки вам могут понадобиться и эти значения. В таком случае используйте `cwebp -lossless -exact lamp.png -o lamp-exact.webp`. В документации утилиты отдельно оговорено, что без `-exact` она может изменить цвет полностью прозрачных пикселей.
:::

### Что записать рядом с результатом

Составьте в папке короткую таблицу. Для каждой картинки запишите ширину, размер в байтах, режим сжатия и первое заметное отличие от образца. В последней колонке назовите место, где проверяли. «Провод рвётся на голубом фоне в сетке» даст дизайнеру больше пользы, чем отметка «качество низкое».

Теперь попробуйте те же настройки на белой лампе с тканевым абажуром и на блестящей металлической. Если в одной серии больше нельзя различить плетение ткани, заведите отдельное правило экспорта для этой серии. Избежать придётся и обратной крайности, когда из‑за одного сложного снимка весь магазин начинает отдавать тяжёлые файлы.

## Как проверить, что посетитель получает WebP

После загрузки в редактор сайта откройте страницу как обычный посетитель. В инструментах разработчика перейдите к сетевым запросам, выберите изображения и обновите страницу. Найдите лампу по миниатюре. Проверьте тип ответа `image/webp`, размеры картинки и объём передачи. Адрес файла может оставаться прежним, даже когда сервер отдаёт другой формат.

Если нужен запасной вариант, в HTML используют элемент `picture`. Внутри него указывают `source` с типом `image/webp` и адресом новой копии, затем обычный `img` с PNG или JPEG. Браузер, который не поддерживает предложенный тип, сможет взять исходный вариант. Проверьте оба адреса по отдельности. Ошибка в пути к выбранному WebP способна оставить страницу без картинки.

Откройте ту же страницу на телефоне. Проверьте, не загрузил ли он фотографию шириной 2400 пикселей ради маленькой карточки. Затем нажмите на товар и увеличьте изображение. Если при увеличении [картинка расплылась](../pochemu-logotip-razmytyj/), возможно, в просмотрщик попала копия из сетки.

Повторите переход из карточки обратно в список. Часть файлов может уже лежать в кеше. Разница между первой загрузкой и следующим визитом объясняет, почему вес папки с изображениями редко совпадает с [объёмом трафика страницы](../ekologichnyj-veb-dizajn/).

## Сколько весит одна картинка в двух форматах

Мы взяли значок [GitHub](../../logos/dev/github/) из каталога и обложку этой статьи. Отрисовали значок в трёх размерах, обложку открыли в её исходном размере. Каждый полученный растр сохранили дважды с помощью sharp 0.34.5. Для PNG выбрали уровень сжатия 9 без адаптивной фильтрации, для WebP включили режим без потерь. В каждой паре после декодирования совпали все байты RGBA, включая прозрачность.

![Размер обложки в PNG и WebP без потерь, в байтах](/assets/blog/chto-takoe-webp/example.webp "Два файла из одного растра различаются на 495 239 байт. После декодирования значения всех каналов совпали.")

| Размер, пиксели | PNG, байт | WebP, байт |
| --- | --- | --- |
| 64 × 64 | 1 479 | 686 |
| 256 × 256 | 5 981 | 2 522 |
| 512 × 512 | 13 745 | 5 118 |
| 1200 × 675 | 1 191 401 | 696 162 |

Для значка шириной 64 пикселя разница больше половины файла. В байтах выигрыш скромный, всего 793. На обложке разница составила 495 239 байт. Если на странице по одному такому изображению, начните с обложки.

У опыта есть ограничение. Для обложки мы сравнили две записи уже декодированной картинки. По этой таблице нельзя судить о качестве исходной иллюстрации до первого сжатия или обещать такую же экономию на фотографии читателя.

## Что делать, если после перехода файл стал тяжелее

Для начала убедитесь, что сравниваете две картинки одного размера. У редактора сайта может быть собственная настройка для экранов высокой плотности. Если он удвоил ширину и высоту, в новой версии стало в четыре раза больше пикселей. Сохраните файл по адресу из сетевого запроса и проверьте его свойства.

Если размеры совпадают, сверьте режимы. К примеру, исходный JPG уже потерял часть деталей. При экспорте такого файла в WebP без потерь программа постарается сохранить всё, что нашла в JPG, включая следы предыдущего сжатия. Попробуйте ещё раз подготовить обе версии из фотографии до обработки. Для каждой выберите такое качество, при котором нужная деталь остаётся различимой.

Похожий результат возможен на простом значке. Если в PNG всего два цвета и одна прозрачная область, после сжатия файл уже может занимать мало места. Оставьте более лёгкую версию и переходите к следующей картинке. Поддержка нового формата на сайте не обязывает переводить в него весь архив.

### Стоит ли добавлять ещё и AVIF

Когда в редакторе уже есть экспорт в AVIF, добавьте его в сравнение на тех же условиях. В карточке лампы приготовьте копию шириной 600 пикселей, наложите на обе подложки и посмотрите на тот же провод и плафон. Сравните с лучшим вариантом из предыдущей проверки. Учитывайте время, которое занимает подготовка фотографий при поступлении новой партии.

Если для каждого снимка вручную делают ещё одну версию, посчитайте, как часто она пригодится. Ради крупной фотографии, которая открывает главную страницу каждый день, можно отдельно подобрать качество. Для снимка одной лампы, которую завтра снимут с продажи, разумнее оставить уже проверенный вариант. А если сайт готовит копии автоматически, проверьте по сетевым запросам, какая из них действительно доходит до покупателя.

## Зачем в каталоге логотипов сразу три размера WebP

В [нашем каталоге](../../logos/) у миниатюры и файла для скачивания разные задачи. В сетке на логотип отведено небольшое место. Посетитель просматривает десятки знаков и выбирает один. Если бы ради каждого из них загружался полноразмерный PNG, большая часть данных осталась бы невостребованной.

Поэтому для основной сетки готовим WebP с максимальной стороной 192 пикселя. Для блока с другими логотипами категории предусмотрен размер 120 пикселей. В миниатюрах остальных категорий предел ещё меньше, 48 пикселей. Это три размера для разных мест. На одной плитке они одновременно не нужны.

Для скачивания остаются [SVG и PNG](../svg-ili-png-dlya-logotipa/). Если хотите поместить знак на вывеску или поменять цвет отдельной детали, откройте карточку и выберите подходящий файл. Сохранённая из сетки миниатюра годится для просмотра. Получить из неё обратно контуры нарисованных букв простой сменой формата уже нельзя.

Тот же принцип пригодится магазину ламп. В сетке оставьте самый лёгкий вариант, на котором цел провод и видна тень. Для крупного просмотра загрузите отдельную фотографию. Исходный PNG сохраните у фотографа или в общем архиве. Когда понадобится новый размер, вы сможете снова начать с оригинала.

---EN---

Downloaded an image from a website and found yourself with a .webp file your editor won't open? For a still image, the quickest way back to work is often to open it in a compatible editor and export a PNG. Keep the original until you've checked the copy, especially if the picture moves or has a transparent background.

**WebP** stores an image as pixels. The same format can hold a photograph compressed with some loss of detail, a lossless screenshot, a cutout with a soft shadow or a short animation. The extension alone tells you very little about which of those you have.

## How to open WebP and save a PNG

Start with a browser. Current versions of [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/), [Edge](../../logos/search/edge/) and [Opera](../../logos/search/opera/) can display WebP. Drag the file from your downloads folder onto an empty tab. Watch for movement. A routine PNG export from an animation may give you just one still frame.

For a still, open the file in an editor that reads WebP. Choose Export or Save As, select PNG and keep the original pixel dimensions. If the editor offers to flatten the image onto a colour, leave that off when you need transparency. Open the copy in the application that rejected the original.

When your editor can't read WebP, try the free [dwebp utility](https://developers.google.com/speed/webp/docs/dwebp). Once it's installed, open a terminal in the folder containing the file and run `dwebp photo.webp -o photo.png`. The copy will appear beside the original. This command is for still images.

Changing the extension in the filename won't do the conversion. Rename `photo.webp` to `photo.png` and the data inside is still WebP. Some programs inspect the contents and manage to open the renamed file. Others rely on the extension to choose a decoder and report an error.

### Why did the file get bigger while the picture stayed the same?

Imagine a product photograph on a shop page. Someone already compressed it before publication. A decoder can reconstruct the picture you saw on the website. A PNG can preserve those decoded pixels, including any softened texture or rough edges left by the first compression. Storing that result losslessly can take considerably more space.

For a large poster, ask for the original photograph. For a small picture in a report, conversion may be enough. Take a close look at the edges of the object. If you need transparency, a JPG export will replace it with a solid background. Our [PNG or JPG guide](../png-ili-jpg-chto-luchshe/) compares the two options.

## Which WebP mode to try on a website

As a site owner you're approaching the problem from the other end. You have the source and a choice of exports. Start with the detail a visitor needs to see. You can tolerate a slight change in the grain of a wooden desk much more easily than a missing decimal point in a screenshot of a price.

| Picture | First export to try | Where to look |
| --- | --- | --- |
| Interior photograph | Lossy WebP | Wood surfaces and shadows on the wall |
| Cutout product | WebP with transparency | Outline against several backgrounds |
| Screenshot | Lossless WebP and PNG | Labels, thin dividers and small numbers |
| Flat illustration | PNG, lossless WebP or the original SVG | Edges between contrasting colours |
| Short animation | Animated WebP | First frame, last frame and loop |

In lossy mode the encoder can use neighbouring areas to predict what comes next. Storing the difference between the prediction and the source can be cheaper than recording everything directly. How precisely the encoder retains that difference affects what you see when you open the result.

In lossless mode you can ask a more exact question. Put the decoded version and the source on separate layers, align them perfectly and use a difference blend to look for visible changes. Check the transparency separately. For a precise comparison, decode both into the same colour space and compare the pixel channels, including alpha.

## How much can you save on photographs?

In its [overview of the format](https://developers.google.com/speed/webp/), [Google](../../logos/search/google/) reports that lossless WebP files in its comparisons were 26% smaller than PNGs. For lossy WebP compared with JPEG at comparable quality, the reported reduction was 25 to 34 per cent.

Those are two different experiments. In one you can compare decoded pixels. In the other you have to decide how close the images look under the chosen quality measure. Results also depend on how much work went into the original file. Try [optimising the PNG](../kak-umenshit-ves-png/) before deciding what a change of format buys you.

Take a hypothetical shop page with twelve product photos. Each tile used to take 180 kilobytes and now takes 120. That saves 720 kilobytes if someone browses the entire page and downloads all twelve files. If the site initially loads only three pictures, the saving on arrival is 180 kilobytes.

Now put a large photograph of the shop window above the grid. Bringing that down from 900 to 600 kilobytes saves 300 kilobytes on the first screen. The percentage reduction is identical for every image. For a shopper who opens the first product and leaves the listing, work on the window photograph will save more.

## Preparing a transparent product image

Suppose the shop sells desk lamps. The photographer supplies a cutout on a transparent background in a PNG 2,400 pixels wide. The grid shows the lamp at 300 pixels across and the product page lets shoppers zoom in. For a sale, the white background will turn pale blue.

Keep the source in a separate folder. Make a 600-pixel copy for the grid if you want to cover screens with twice the pixel density. The large image can wait for the zoom view. A visitor scrolling through the grid has little use for the full photograph of every lamp.

Save the resized copy as PNG first. This will be the reference. Comparing a new WebP directly with the 2,400-pixel original would also count a fourfold reduction along each side. One pixel now occupies the place of sixteen source pixels. It would be hard to tell how much the format itself saved.

### Three exports from one source

The [cwebp utility](https://developers.google.com/speed/webp/docs/cwebp) makes it easy to repeat a comparison. Call the 600-pixel reference file `lamp.png`. Run each export from that same file and keep the results side by side.

- `cwebp -lossless lamp.png -o lamp-lossless.webp` gives you a lossless version.
- `cwebp -q 85 lamp.png -o lamp-85.webp` makes a first lossy sample.
- `cwebp -q 65 lamp.png -o lamp-65.webp` shows what happens with stronger colour compression.

The numbers 85 and 65 are encoder settings. They don't tell you what percentage of the original detail remains. A JPEG slider with the same number can give you quite a different result. Open the pictures.

Our lamp has a thin black cord, a matte shade and a faint shadow beneath the base. Put the reference on white and pale blue. If a white fringe already runs along the cord on blue, look at [how the background was removed](../kak-ubrat-fon-s-kartinki/) before changing the compression.

The shade is a good test for smooth transitions. Compare two versions at their intended size and look for steps in the gradient. Enlarge a suspect area to find the difference, then go back to the product grid to decide whether it matters. Make sure a faint shadow hasn't turned into a dirty patch around the base.

:::note When the exact colour of invisible pixels matters
A completely transparent pixel has a colour you can't see on screen. Some editing workflows need to preserve it for further processing. For a lossless export with cwebp, add the `-exact` option if those hidden colour values need to survive and verify them in the decoded file.
:::

### What to write down with the result

Keep a small table in the folder. For each file record width, size in bytes, encoder settings, background and the first visible defect. If the smallest version breaks the cord and the middle one looks fine, you now have a reason to keep the middle one. A colleague can reproduce the choice when another colour arrives.

Try the same settings on a white lamp with a fabric shade and on a polished metal one. Fine weave and sharp reflections can behave differently from a smooth surface. Before automating the whole catalogue, include the difficult examples from each product family.

## Check what the visitor actually receives

After uploading the image, open the public page as a visitor. In the browser's developer tools, open the network panel, reload the page and filter for images. Select the request for the lamp. Check the response type, transferred size and preview. A service can deliver `image/webp` from an address that still ends in .jpg.

If you need a fallback, HTML offers the `picture` element. A `source` inside it can specify `type="image/webp"` and the address of the WebP copy in `srcset`. The `img` element supplies a fallback image and the text alternative. Test the actual page after any image service or site editor has processed it.

Open the page on a phone. Did it download the 2,400-pixel photograph for a tiny tile? Now open the product and zoom in. If the [image looks blurry](../pochemu-logotip-razmytyj/), the viewer may have received the grid copy. Correct dimensions in the source folder don't guarantee the page selected the right file.

Go from the product back to the listing. Some files may already be in the browser cache. Compare a first visit with a repeat visit and keep the figures separate. The article on [reducing website data transfer](../ekologichnyj-veb-dizajn/) explains why multiplying file size by page views can overstate the savings.

## How much space does the same image take in two formats?

We took the [GitHub](../../logos/dev/github/) icon from the catalog and this article's cover. We rendered the icon at three sizes and decoded the cover at its native resolution. We saved each raster twice with sharp 0.34.5, using PNG compression level 9 with adaptive filtering off and WebP in lossless mode. After decoding each pair, we compared every RGBA byte, including alpha. All four pairs matched.

![Cover size in bytes for PNG and lossless WebP](/assets/blog/chto-takoe-webp/example.webp "The two encodings differ by 495,239 bytes. Every channel value matched after decoding.")

| Size in pixels | PNG, bytes | WebP, bytes |
| --- | --- | --- |
| 64 × 64 | 1,479 | 686 |
| 256 × 256 | 5,981 | 2,522 |
| 512 × 512 | 13,745 | 5,118 |
| 1200 × 675 | 1,191,401 | 696,162 |

At 64 pixels wide, the icon shrank by more than half. That saved just 793 bytes. The cover saved 495,239 bytes. On a page with one of each, the cover deserves your attention first.

We started with the decoded cover image. This comparison says nothing about detail lost when the original illustration was first compressed. A different photograph may give quite different savings.

## What if the WebP is larger?

First check that the two pictures have the same pixel dimensions. An editor may show both previews at the width of the window while exporting one at twice the resolution. Check the file properties and the resize settings saved with the export preset.

If the dimensions match, look at the modes. A heavily compressed JPG has already lost information. A lossless WebP can spend quite a few bytes preserving every tiny block and halo left by that earlier pass. Return to the camera file and make a fresh pair of exports.

A simple icon can give a similar result. A two-colour PNG with an efficient palette may be very small already. If it looks right and wins on bytes, keep it. For artwork drawn as paths, include the original vector in the comparison.

### Is AVIF worth adding?

If your editor offers AVIF, add it on the same terms. Make a 600-pixel copy of the lamp, put it on both backgrounds and inspect the same cord and shade. Compare with the best previous result. Include the time required to prepare pictures when a shipment arrives.

If someone makes each extra version by hand, count how often product photos change. A small reduction on a page that few people reach may cost hours of work every month. A frequently requested main image with an automatic export deserves a different calculation.

## Why our logo catalogue uses three WebP sizes

In [our catalogue](../../logos/), a thumbnail and a download do different jobs. A visitor scans many small marks to find a brand, then opens one to choose a file for their own project. Making every tile carry a production file would make the first task needlessly expensive.

For the main grid we prepare WebP with a maximum side of 192 pixels. A block showing other logos in the category uses 120 pixels. The smaller previews of other categories have a limit of 48 pixels. These are three destinations. A single tile needs just one of them.

For downloads we keep [SVG and PNG](../svg-ili-png-dlya-logotipa/). Someone putting a logo on a large sign needs a different original from someone comparing a row of icons on a phone.

Use the same distinction for the lamps. Give the grid the lightest copy that preserves the cord and shadow on both backgrounds. Let the product viewer request the larger photograph when someone wants a closer look. Keep the photographer's original for the next job.
