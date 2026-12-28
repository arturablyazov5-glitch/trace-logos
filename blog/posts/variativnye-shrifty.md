---
title: Вариативные шрифты. Как настроить толщину и ширину букв на сайте и в логотипе
title_en: Variable Fonts for Websites and Logos. How to Set Weight and Width
description: Что меняют оси wght, wdth и opsz, как подключить шрифт через CSS и проверить переносы на телефоне. Считаем, когда один файл действительно экономит трафик.
description_en: Explore wght, wdth and opsz, set up a variable font in CSS and test wrapping on phones. Calculate when a single font file actually saves bandwidth.
date: 2026-07-30
updated: 2026-12-27
slug: variativnye-shrifty
tags: Шрифт, Типографика, Веб
tags_en: Typography, Variable Fonts, Web
figure: example.webp 1440x810
---

Заголовок «Выставка книжной графики» поместился в две строки. Редактор добавил слово «японской», и последнее слово уехало на третью. Дизайнер просит сделать буквы чуть уже, сохранив их высоту. Если в вашем шрифте есть ось ширины, это можно сделать одной настройкой. Если в нём меняется только толщина, пометка Variable у названия не поможет.

Вариативный шрифт хранит в одном файле несколько вариантов рисунка букв и данные, по которым программа строит промежуточные начертания. Какие изменения доступны, решает автор гарнитуры. Разберёмся, как прочитать эти настройки, подобрать значения на примере сайта выставки и передать разработчику всё, что понадобится для повторения результата.

## Почему между Regular и Bold можно поставить 525

В обычном наборе статических файлов дизайнер мог получить Regular с насыщенностью 400 и Bold с насыщенностью 700. Ему хочется сделать выделение чуть плотнее основного текста. Можно поискать отдельное начертание Medium или выбрать другой способ выделения. Если же у шрифта есть переменная ось насыщенности с диапазоном от 300 до 800, можно попробовать 500, 525 и 550, не меняя файлы.

Сравните эти три значения на строке «Вход по приглашениям». У букв с узкими внутренними просветами посмотрите, осталось ли между штрихами место. У слов с несколькими вертикальными линиями подряд проверьте, легко ли отличить соседние буквы. Затем уменьшите надпись до размера подписи под фотографией. Разница, которую вы с трудом замечали на афише, может стать решающей в мелком тексте.

![Буквы Ag при насыщенности 400, 525 и 700](/assets/blog/variativnye-shrifty/example.webp "Сравните просветы в обеих буквах. Размер шрифта во всех трёх пробах одинаковый.")

Программа рассчитывает промежуточный рисунок по данным шрифта. Простое добавление обводки к готовой надписи даёт другой результат. Внешняя граница растёт во все стороны, внутренние просветы уменьшаются. Автор вариативной гарнитуры может по‑разному менять толщину горизонталей и вертикалей, расстояния между буквами и форму отдельных деталей. Поэтому два шрифта при одном значении 525 совсем не обязаны казаться одинаково жирными.

## Какие оси искать в описании шрифта

У каждой оси есть короткое обозначение из четырёх знаков. Оно пригодится, когда в редакторе параметр называется «Ширина», в описании гарнитуры написано Width, а разработчик спрашивает диапазон `wdth`. Начните с пяти обозначений из [справочника по вариативным шрифтам](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts).

| Ось | Что меняет | Где проверить |
| --- | --- | --- |
| `wght` | Насыщенность штрихов | Основной текст и выделенные слова в одном абзаце |
| `wdth` | Ширину рисунка букв | Длинное название на узкой карточке |
| `opsz` | Оптический размер, то есть рисунок под определённый кегль | Одна фраза в подписи и крупном заголовке |
| `slnt` | Угол наклона | Выносные элементы соседних букв |
| `ital` | Переход между прямым и курсивным начертаниями | Рисунок строчных букв в цитате |

Сравните последние две строки. Если наклонить букву, у неё может остаться прежняя конструкция. В курсиве художник может нарисовать её иначе. Поставьте рядом прямую и курсивную строчную «т» в гарнитуре с кириллицей. Проверьте, как меняется верхняя часть и сколько вертикальных штрихов вы видите. Одни семейства меняют саму форму, другие ограничиваются наклоном.

У конкретного файла могут быть всего одна или две оси. Иногда прямые начертания лежат в одном файле, а курсивные в другом. Встречаются и авторские параметры. Например, ось может менять округлость углов. Запишите её обозначение с учётом регистра и уточните границы у разработчика шрифта. Переносить значения от другой гарнитуры по совпадению названий рискованно.

## Что взять на пробу для сайта выставки

Пусть у нас есть экспериментальная гарнитура с насыщенностью от 300 до 800 и шириной от 80 до 110 процентов. Для прямого начертания автор предусмотрел ещё оптический размер. Курсив поставляется отдельно. Это условия примера. Прежде чем повторять настройки, проверьте диапазоны собственного файла и убедитесь, что лицензия допускает размещение на сайте.

Соберите страницу из настоящих текстов выставки. Возьмите короткое название «Книга», длинное «Выставка японской книжной графики», фамилию автора с дефисом, даты и цену билета. Понадобятся подпись «Офорт, бумага, 1968», описание зала и кнопка «Купить билет». Добавьте к ним фамилию с буквой «ё», знак рубля и номер зала со знаком №. Эти символы легко пропустить, если смотреть только на латинские образцы поставщика.

Выберите три роли. Для описания зала начните с 400, для кнопки с 550, для названия с 680. Ширину везде оставьте обычной, 100 процентов. Поставьте рядом два экземпляра одной и той же страницы, широкий и узкий. Сравните их при масштабе, в котором посетитель будет читать текст. Тонкие штрихи на увеличенном скриншоте оценивать трудно.

Сначала посмотрите на основной текст. Если посетитель не различает выделенное время экскурсии, поднимите его насыщенность с 550 до 600 и вернитесь к абзацу целиком. Выделение должно находиться взглядом, но не мешать читать соседние слова. Когда нашли подходящую пару, используйте её и для подписи к билету. Так вы поймёте, нужно ли странице отдельное четвёртое начертание.

## Как уместить длинный заголовок и сохранить удобный размер

Теперь вернём слово «японской». На широком экране заголовок выглядит естественно, на телефоне слово «графики» занимает третью строку. Убедитесь, что это действительно проблема. Может оказаться, что в карточке достаточно высоты, а осмысленный перенос на три строки читать легче, чем тесные две.

Для сравнения сделайте ещё две узкие карточки с тем же кеглем. У первой установите ширину 95 процентов, у второй 90. Сохраните прежний интервал между буквами. Посмотрите на «ш», «щ», «ы» и сочетание «ни». Если тонкие просветы слились, отступите на несколько делений назад. Ползунок меняет рисунок по замыслу автора гарнитуры. Растягивание готовой картинки по горизонтали просто меняло бы пропорции всех штрихов.

Ширина 90 процентов не гарантирует, что строка из 300 пикселей займёт ровно 270. На длину влияют конкретные буквы, их сочетания и интервалы. Измерьте результат в браузере. Если двух строк удалось добиться только при ширине карточки ровно 320 пикселей, уменьшите её ещё немного. Рядом может появиться значок избранного или пользователь увеличит масштаб текста. Дайте заголовку возможность переноситься дальше.

Зафиксируйте вариант для примера. У длинной надписи в узкой карточке оставляем 95 процентов и разрешаем третью строку. На широкой странице сохраняем обычную ширину. Короткое слово «Книга» не трогаем. В этом решении пригодилась возможность подобрать промежуточное значение без уменьшения высоты букв, хотя первоначальную цель уместить всё в две строки мы пересмотрели.

## Как передать настройки в CSS

Разработчику понадобятся сам файл для веба, его версия и диапазоны из описания. Объявление для нашего условного прямого начертания может выглядеть так. Название семейства и путь в примере замените своими.

```css
@font-face {
  font-family: "Exhibit";
  src: url("/fonts/exhibit.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 80% 110%;
  font-display: swap;
}

.exhibit {
  font-family: "Exhibit", sans-serif;
  font-weight: 400;
  font-optical-sizing: auto;
}

.exhibit-title {
  font-weight: 680;
  font-stretch: 100%;
}

.exhibit-card-narrow .exhibit-title {
  font-stretch: 95%;
}
```

Класс `exhibit` здесь стоит на общем блоке выставки, заголовок находится внутри него. Для узкой карточки нужен родительский элемент с классом `exhibit-card-narrow`. При такой записи дизайнер заранее решает, в каких карточках менять ширину. Сам факт подключения шрифта не заставит буквы реагировать на размер экрана.

Объявление `@font-face` сообщает браузеру, какие значения способен дать файл. Правила ниже выбирают конкретные настройки для текста. Если в объявлении указать только 400, браузер получит другую информацию о возможностях семейства. Когда ползунок в редакторе работает, а на сайте все надписи выглядят одинаково, сначала сравните эти строки и имя загруженного файла.

Для знакомых параметров удобно пользоваться обычными свойствами CSS. Низкоуровневое свойство `font-variation-settings` пригодится для авторских осей. Если в одном правиле записать и `font-weight: 680`, и `font-variation-settings: "wght" 400`, вы зададите два разных значения одной оси. Уберите вторую запись и проверьте, стала ли работать обычная настройка насыщенности.

Проверьте ещё один случай. Внутри общего блока редактор выделил одну дату полужирным. В стилях заголовка всё осталось прежним, зато у выделенного фрагмента появилось собственное значение насыщенности. Выберите мышью именно дату и сравните её настройки с соседним словом. При необходимости задайте отдельное правило для выделения внутри заголовка. Затем откройте обычный абзац с полужирной датой, чтобы правка для крупного текста не изменила мелкий.

## Зачем нужен оптический размер, если кегль уже задан

Возьмите короткую подпись под гравюрой и заголовок зала. Поставьте их рядом и временно увеличьте снимок подписи до высоты заголовка. При наличии оси `opsz` у мелкого текста могут оказаться шире просветы, плотнее тонкие штрихи или больше расстояния между буквами. Конкретный рисунок зависит от гарнитуры.

Свойство `font-optical-sizing: auto` позволяет браузеру подобрать оптический размер по размеру текста, когда у шрифта есть соответствующая ось. Сравните результат со значением `none`. Если разницы не видно, проверьте, есть ли ось в подключённом файле и не зафиксировал ли кто‑то её вручную. Посмотрите на подпись на телефоне в обычном масштабе. Оставить автоматический вариант имеет смысл, если мелкие буквы действительно читаются и переносы не ломают подпись.

## Когда один файл уменьшит вес страницы

Посчитаем на условных размерах, чтобы понять, что измерять в своём проекте. Пусть одно статическое прямое начертание занимает 32 КБ, второе 34 КБ, третье 36 КБ. Вместе получится 102 КБ. Вариативный файл с тем же набором символов весит 78 КБ. Если первая страница использует все три, экономия на файлах шрифта составит 24 КБ.

Теперь посетитель открывает страницу с единственным абзацем, для которого нужен только первый файл. Выбор меняется. Статический вариант потребует 32 КБ, переменный 78 КБ. Разница в 46 КБ уже в пользу статического. Если в расписании используются курсивные цитаты, добавьте размер курсива к соответствующему варианту. Сравнивайте одинаковые алфавиты, форматы и наборы символов.

Проверьте расчёт на вкладке сети в инструментах разработчика. Откройте страницу с пустым кешем, отберите запросы шрифтов и запишите объём переданных данных. Повторите на странице покупки билета и при переходе из зала в зал с обычным кешем. Отдельно посмотрите, как изменился перенос заголовка после загрузки. О других способах уменьшить объём загрузки рассказывает материал об [экономном веб‑дизайне](../ekologichnyj-veb-dizajn/).

## Как выяснить, почему на телефоне пропал нужный шрифт

Одна из самых обманчивых ситуаций возникает, когда английское название выставки выглядит как в макете, а русское внезапно стало шире. У обоих элементов в стилях указана одна гарнитура. Выделите в инструментах разработчика именно русскую строку и посмотрите, какой шрифт браузер фактически использовал для её символов. Название в списке заданных стилей может отличаться от названия файла, из которого взята конкретная буква.

Представим, что поставщик подготовил отдельные файлы для латиницы и кириллицы. Разработчик ради экономии подключил один. На странице с образцами были только латинские буквы и цифры, поэтому ошибку увидели после переноса настоящих названий. Проверьте подключение второго файла и повторите тест сначала со словом «Выставка», затем с фамилией и ценой. В одной строке запасной шрифт иногда выдаёт только знак рубля.

Другая причина заметна при медленном соединении. Пока загружается основной шрифт, браузер может показать запасной. Если его буквы шире, заголовок сначала занимает три строки, затем сжимается до двух и кнопка под ним сдвигается. Откройте страницу с ограниченной скоростью сети и запишите экран. Воспроизведите запись медленно, отмечая положение кнопки до и после замены.

Сравните запасные гарнитуры на самом длинном заголовке и выберите ту, у которой ближе длина строки и высота букв. Попробуйте оставить под заголовком место для дополнительной строки. После этого снова увеличьте текст средствами браузера и проверьте, остались ли доступны цена и кнопка. Если для исправления пришлось обрезать конец названия, вернитесь к макету карточки.

Если от прошлой выставки остался только снимок афиши, сначала попробуйте [определить шрифт по картинке](../kak-uznat-shrift-logotipa/). Даже удачное совпадение по рисунку букв не подскажет, каким файлом пользовался дизайнер. Попросите у него название версии и настройки осей.

## Что оставить в логотипе и что записать в инструкции

Для выставки можно набрать короткое название той же гарнитурой, выбрать точную насыщенность и подправить промежутки между отдельными буквами. Сохраните оригинал с редактируемым текстом. Для статической версии [словесного логотипа](../wordmark-logo/) сделайте копию с буквами в кривых. После преобразования в контуры ползунки шрифта к этой копии уже не применяются.

Если нужна [динамическая версия знака](../dinamicheskij-logotip/), решите, какие параметры разрешено менять. Для заставки выставки можно расширять буквы от 95 до 105 процентов при неизменной насыщенности. Проверьте крайние положения, промежуточные кадры и неподвижную версию. В самой широкой точке последняя буква должна оставаться внутри кадра. Для печатной афиши сохраните один согласованный рисунок.

В [дизайн‑системе бренда](../dizajn-sistema-brenda/) оставьте исходную фразу с длинным названием, значения для двух ширин карточки, кегль, межстрочный интервал и снимок экрана с результатом. Добавьте название и версию файла. Следующий дизайнер сможет открыть страницу, вставить заголовок новой выставки и сразу увидеть, какое свойство изменить, если на третьей строке снова осталось одно слово.

---EN---

The heading "Exhibition of Book Illustration" fit on two lines. An editor added the word "Japanese" and pushed the last word onto a third. The designer wants slightly narrower letters at the same height. If your font has a width axis, one setting can do that. If only weight varies, the Variable label beside its name won't help.

A variable font stores multiple drawings of letters in one file along with the data a program uses to construct intermediate styles. The type designer decides which changes are available. We'll read those settings, choose values for an exhibition website and give a developer what they need to reproduce the result.

## Why you can put 525 between Regular and Bold

A designer working with static files might receive Regular at weight 400 and Bold at 700. They'd like emphasis just a little heavier than body copy. They could look for a separate Medium style or try another way of drawing attention. With a variable weight axis ranging from 300 to 800, they can try 500, 525 and 550 without switching files.

Compare those three values on the line "Admission by invitation." Look at letters with narrow openings to see whether there's still space between strokes. In words with consecutive vertical lines, check how easily you can tell adjacent letters apart. Then reduce the text to the size of a photo caption. A difference you barely noticed on a poster can be decisive in small text.

![Ag at weights 400, 525 and 700](/assets/blog/variativnye-shrifty/example.webp "Compare the spaces inside both letters. All three samples use the same font size.")

Software calculates the intermediate design using data in the font. Adding an outline to existing letters produces a different result. The outside edge grows in every direction and inside spaces shrink. A variable type designer can adjust horizontal and vertical strokes differently and change spacing and individual details. That's why two fonts set to 525 can look quite different in weight.

## Which axes to look for in a font description

Each axis has a short four-character tag. It's handy when the editor uses a translated label, the font description says Width and your developer asks for the `wdth` range. Start with five tags in the [variable font guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts).

| Axis | What changes | Where to test |
| --- | --- | --- |
| `wght` | Stroke weight | Body copy and emphasis in one paragraph |
| `wdth` | Width of letterforms | A long name on a narrow card |
| `opsz` | Optical size, a design suited to a particular text size | One phrase in a caption and a large heading |
| `slnt` | Angle of slant | Projecting parts of neighboring letters |
| `ital` | Choice of upright and italic styles | Lowercase letters in a quotation |

Compare the last two rows. A slanted letter can retain its original construction. In italics a designer might draw it differently. Put the upright and italic forms of lowercase Cyrillic t beside each other in a typeface with Cyrillic support. Check the upper part and count the vertical strokes. Some families change the shape itself, others just tilt it.

A particular file might have only one or two axes. Sometimes upright styles come in one file and italics in another. Custom parameters are possible too. For example, an axis could adjust corner roundness. Record its case-sensitive tag and check the limits with the type foundry. Transferring values from another typeface simply because the labels match can be risky.

## What to test on an exhibition website

Suppose we have an experimental typeface with weights from 300 to 800 and widths from 80 to 110 percent. The designer also provided optical sizing for the upright style. Italics come separately. These are assumptions for this example. Check the ranges of your own file and confirm the license covers website use before trying these settings.

Build a page with actual exhibition copy. Take a short title, "Book," the long "Exhibition of Japanese Book Illustration," a hyphenated artist's surname, dates and ticket prices. Include the caption "Etching, paper, 1968," a gallery description and a "Buy ticket" button. For the Russian version, include a name with the Cyrillic letter yo, a ruble sign and a gallery number with the numero sign. It's easy to miss these characters if you look only at the supplier's Latin specimens.

Choose three roles. For the gallery description start with 400, for the button 550 and for the title 680. Keep the usual 100 percent width throughout. Put wide and narrow copies of the same page side by side. Compare them at the scale visitors will read. It's hard to judge fine strokes from an enlarged screenshot.

Look at body copy first. If visitors can't distinguish the highlighted tour time, raise its weight from 550 to 600 and look at the whole paragraph again. The time should be easy to spot without getting in the way of the surrounding words. Once you've found a workable pair, try it on the ticket caption too. That tells you whether the page needs a fourth style.

## How to fit a long heading at a comfortable size

Now restore the word "Japanese." On the wide screen the heading looks natural. On a phone, "Illustration" occupies a third line. Check whether that's really a problem. There might be room in the card for a meaningful three-line break that's easier to read than two tight lines.

Make two more narrow cards at the same font size. Set the first to 95 percent width and the second to 90. Leave letter spacing alone. On the Russian site, look at letters with several vertical stems and pairs where neighboring strokes can merge. If thin gaps disappear, move back a few steps. The slider follows the type designer's drawings. Scaling a finished picture horizontally would change the proportions of every stroke.

A width of 90 percent doesn't guarantee a 300-pixel line will take up exactly 270 pixels. Its length depends on the letters, their combinations and spacing. Measure the result in a browser. If you got two lines only when the card was exactly 320 pixels wide, make it a little narrower. A favorite icon might appear beside the text or the user might enlarge it. Leave room for further wrapping.

Let's record a choice for the example. We'll keep the long title at 95 percent on narrow cards and allow three lines. The wide page keeps its regular width. The short word "Book" stays untouched. An intermediate value came in useful without reducing the height of the letters, even though we reconsidered the original two-line goal.

## How to pass the settings to CSS

The developer will need the web font file, its version and the ranges in the description. Here's an example declaration for our hypothetical upright style. Substitute your own family name and path.

```css
@font-face {
  font-family: "Exhibit";
  src: url("/fonts/exhibit.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 80% 110%;
  font-display: swap;
}

.exhibit {
  font-family: "Exhibit", sans-serif;
  font-weight: 400;
  font-optical-sizing: auto;
}

.exhibit-title {
  font-weight: 680;
  font-stretch: 100%;
}

.exhibit-card-narrow .exhibit-title {
  font-stretch: 95%;
}
```

The `exhibit` class goes on the overall exhibition section with the heading inside. The narrow card needs a parent element with the `exhibit-card-narrow` class. With this setup the designer decides which cards change width. Loading the font alone won't make the letters respond to screen size.

The `@font-face` declaration tells the browser which values the file can provide. The rules below choose specific settings for the text. If you declare only 400, the browser gets different information about the family's capabilities. When a slider works in an editor but all the website text looks alike, compare these lines and the name of the loaded file first.

Ordinary CSS properties are convenient for common parameters. The lower-level `font-variation-settings` property is useful for custom axes. If the same rule includes both `font-weight: 680` and `font-variation-settings: "wght" 400`, you've assigned conflicting values to one axis. Remove the second declaration and check whether the ordinary weight setting takes effect.

Check one more case. An editor has bolded a single date inside the section. The heading styles stay the same but the emphasized passage has its own weight. Select the date itself and compare its settings with the neighboring word. Add a separate rule for emphasis within headings if needed. Then open a regular paragraph with a bold date and check that the change for large text left the small type alone.

## Why optical size matters when you've already chosen a font size

Take a short caption below a print and a gallery heading. Place them together and temporarily enlarge a screenshot of the caption to the height of the heading. With an `opsz` axis, the smaller text may have wider openings, stronger fine strokes or more space between letters. The details depend on the typeface.

The property `font-optical-sizing: auto` lets the browser choose optical sizing based on text size when the font provides that axis. Compare it with `none`. If you see no difference, check for the axis in the loaded file and see whether someone fixed it manually. Read the caption on a phone at normal scale. Keep automatic sizing if small letters read clearly and wrapping still works.

## When one file reduces page weight

Let's use hypothetical file sizes to see what to measure on your project. Say one static upright style takes 32 KB, another 34 KB and a third 36 KB. That's 102 KB together. A variable file with the same characters takes 78 KB. If the first page uses all three styles, you save 24 KB in font files.

Now the visitor opens a page with one paragraph requiring only the first file. The choice changes. The static version needs 32 KB, the variable one 78 KB. The 46 KB difference now favors the static version. If the schedule uses italic quotations, add italics to the relevant option. Compare the same scripts, formats and character sets.

Check the calculation in the network panel of your browser's developer tools. Open the page with an empty cache, filter for fonts and record the transferred data. Repeat on the ticket page and when moving between galleries with the usual cache. Also watch how the heading wraps after loading. Our article on [lower-impact web design](../ekologichnyj-veb-dizajn/) covers other ways to reduce downloads.

## How to find out why a font disappeared on a phone

One particularly deceptive case is when the English exhibition title matches the design and the Russian one suddenly looks wider. Both elements specify the same family. Select the Russian text itself in developer tools and see which font the browser actually rendered for those characters. The requested family can differ from the file supplying a particular letter.

Imagine the vendor prepared separate Latin and Cyrillic files. The developer included one to save bandwidth. The specimen page contained only Latin letters and numerals, so the error surfaced with the actual titles. Check the second file and test again with the Russian word for "exhibition," a surname and a price. Sometimes a ruble sign alone gives away the fallback font.

Another cause shows up on a slow connection. While the main font loads, the browser may display a fallback. Wider letters make the heading occupy three lines at first, then shrink to two and shift the button beneath it. Open the page with network throttling and record the screen. Play it slowly and note the button's position before and after the swap.

Compare fallback families on the longest title and choose one with a closer line length and letter height. Try reserving room for another line under the title. Then enlarge the text in the browser again and check that the price and button remain available. If you had to clip the title to fix the problem, revisit the card layout.

If all you have from the previous exhibition is a photo of the poster, try [identifying the typeface from an image](../kak-uznat-shrift-logotipa/). A close match in letter shapes won't tell you which file the designer used. Ask for the version and axis settings.

## What to preserve in the logo and what to record in the guide

For the exhibition you can set the short name in the same family, choose an exact weight and adjust spacing between individual letters. Keep an original with editable text. For a static [wordmark](../wordmark-logo/) make a copy with outlined letters. After converting the letters to paths, font sliders no longer apply to that copy.

For a [dynamic mark](../dinamicheskij-logotip/), decide which parameters can change. In an exhibition title sequence the letters could expand from 95 to 105 percent at a constant weight. Check both ends, intermediate frames and a still version. At the widest point the last letter should remain in the frame. Save one approved drawing for the printed poster.

In the [brand design system](../dizajn-sistema-brenda/) keep the original long title, settings for the two card widths, font size, line height and a screenshot of the result. Add the filename and version. The next designer can open the page, insert a new exhibition title and see which property to change if one word ends up on the third line again.
