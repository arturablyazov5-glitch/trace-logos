---
title: Логотипы криптосервисов. Чем отличаются Binance, Coinbase, MetaMask, Crypto.com и Exodus
title_en: Crypto service logos. How to tell Binance, Coinbase, MetaMask, Crypto.com and Exodus apart
description: Разбираем пять знаков бирж и кошельков по файлам из каталога. Как увидеть разницу между двумя шестиугольниками и подготовить иллюстрацию для статьи.
description_en: Explore five exchange and wallet logos using the actual artwork. Tell two hexagonal marks apart and prepare a comparison graphic for an article.
date: 2026-08-20
updated: 2026-12-27
slug: logotipy-kriptoservisov
tags: Подборки, Брендинг, Финансы
tags_en: Collections, Branding, Finance
figure: example.webp 1440x810
---

Редактор просит поставить в статью «синий значок с белой фигурой» и «тот, который похож на шестиугольник». В подборке из пяти криптосервисов под каждое описание подходит сразу несколько картинок. Причём одна из них подходит под оба.

Поставим рядом знаки двух бирж и трёх других сервисов из каталога. Посмотрим, где искать разрыв в контуре, как из одного рисунка получаются пять отдельных фигур и почему у лисы в маленькой иконке видны щёки, а глаза легко потерять. Затем соберём из этих файлов иллюстрацию для статьи, которую удобно читать и на телефоне.

:::widget icon-row
pay/coinbase
finance/binance
pay/metamask
pay/cryptocom
pay/exodus
:::

Начните с двух картинок справа. Обе построены вокруг вертикальной оси, у обеих есть наклонные стороны и белая середина с вырезами. Если в маленьком размере они кажутся похожими, найдите глазами верхнюю точку. У одного знака там вершина, у другого сквозной разрыв.

## Как отличить Crypto.com от Exodus по одному краю

У [Crypto.com](../../logos/pay/cryptocom/) белая линия замыкается вокруг рисунка. От верхней вершины она идёт по диагонали к двум вертикальным сторонам и снова сходится внизу. Получается шестиугольник. Внутри него видна голова льва. Широкая верхняя деталь отделена от носа узким промежутком. По бокам стоят две одинаковые угловатые щёки.

Закройте рукой внешнюю рамку и оставьте только середину. Теперь рисунок держится на расстояниях между четырьмя светлыми участками. Чем меньше картинка, тем труднее узнать в них морду животного. Зато внешний шестиугольник, который вы только что закрыли, можно различить даже тогда, когда глаза уже не успевают разобрать внутренние детали.

У [Exodus](../../logos/pay/exodus/) две белые половины смотрят друг на друга. В каждой есть короткая горизонтальная перекладина, направленная к центру. Между перекладинами остаётся промежуток. Сверху и снизу половины тоже не сходятся. Если провести мысленно вертикальную линию через середину значка, она пройдёт по фиолетовому фону от края до края.

Так появляется точная подсказка для редактора. У льва есть замкнутая рамка. У второго значка просвет в центре соединяет верхний и нижний края. Проверить эту разницу можно на чёрно‑белой распечатке, где два тёмных фона окажутся почти одного оттенка.

Этот пример особенно полезен, если вы готовите собственный [геометрический знак](../psihologiya-formy-v-logotipe/). Иногда достаточно разомкнуть контур в двух местах, чтобы вместо одного многоугольника читатель увидел две самостоятельные детали. Высота, ширина и угол боковых граней могут остаться прежними.

## Зачем в букве Coinbase нужен просвет

В значке [Coinbase](../../logos/pay/coinbase/) на синем фоне стоит белая C. Сравните высоту разрыва справа с диаметром внутренней окружности. Разрыв заметно уже. Если закрыть его пальцем или залить белым, буква превратится в кольцо. Для такого рисунка свободное место внутри знака оказывается столь же важным, как сама заливка.

Попробуйте поставить эту иконку рядом с обычной буквой C из шрифта, которым набран заголовок статьи. Сравните толщину дуги, форму концов и положение внутренней окружности. Различия особенно заметны на крупной картинке. В маленькой строке заголовка две буквы могут казаться почти одинаковыми. Для иллюстрации всё равно стоит взять файл самого знака.

Похожее упражнение пригодится при выборе [монограммы](../chto-takoe-monogramma/) для нового продукта. Наберите рядом несколько букв, у которых общий круглый контур. Например, C, O и G. Уменьшите их до размера значка в списке. Посмотрите, какая деталь первой перестаёт различаться. У одной буквы потеряется перекладина, у другой появится лишнее замыкание. Теперь понятно, что проверять в своей версии до выбора цвета.

## Как устроен жёлтый знак Binance

У [Binance](../../logos/finance/binance/) жёлтые детали стоят на чёрном фоне. Три небольших ромба выстроены в горизонтальный ряд. Над центральным ромбом расположен угол вершиной вверх. Под ним такой же угол направлен вниз. Если смотреть на рисунок целиком, эти пять частей складываются в большой ромб с промежутками между сторонами.

Откроем SVG из каталога в [просмотрщике исходного кода](../chem-otkryt-svg-fajl/). В начале файла указана область 32 × 32 единицы. За ней идёт прямоугольник с чёрной заливкой и всего один элемент `path` с цветом `#F0B90B`. Почему элемент один, если жёлтых деталей пять?

Внутри описания контура найдите заглавную букву `M`. В этом файле она встречается пять раз. Каждая такая команда задаёт новую начальную точку. Редактор смог записать все пять частей с общей заливкой одной строкой. Это объясняет, почему при попытке выбрать мышью один маленький ромб иногда выделяется весь жёлтый рисунок.

Из этого же файла можно узнать, сколько места занимает символ внутри квадрата. Верхняя вершина лежит на высоте 4 единиц от начала координат, нижняя на отметке 28. Получается 24 единицы по вертикали. У изображения высотой 32 пикселя по четыре пикселя сверху и снизу займёт чёрное поле. Покажите весь файл высотой 16 пикселей, и у жёлтой части останется 12.

![Жёлтый знак высотой 24 единицы внутри квадрата со стороной 32](/assets/blog/logotipy-kriptoservisov/example.webp "Верхнее и нижнее поля занимают по четыре единицы. В копии высотой 16 пикселей на сам рисунок останется 12.")

| Высота всей картинки | Высота жёлтого рисунка | Поле сверху и снизу по отдельности |
| --- | --- | --- |
| 64 пикселя | 48 пикселей | 8 пикселей |
| 32 пикселя | 24 пикселя | 4 пикселя |
| 16 пикселей | 12 пикселей | 2 пикселя |

Соотношение относится к конкретной квадратной версии. В [каталоге у Binance](../../logos/finance/binance/) есть ещё и горизонтальная композиция с названием. У неё другие пропорции. Если в таблицу рядом с четырьмя квадратными иконками случайно попала эта версия, одного выравнивания ширины будет недостаточно.

## Сколько цветов у лисы MetaMask

У [MetaMask](../../logos/pay/metamask/) издалека заметны два треугольных уха и рыжие щёки. При увеличении между ними проступают узкие тёмные глаза, нос и светлая нижняя часть морды. Если перевести взгляд с левого уха на правое, видно, как оттенки внутри каждого треугольника создают ощущение объёма.

В векторном файле из каталога тот же квадрат 32 × 32. Чёрный фон тоже задан отдельно. А вот элементов `path` здесь двенадцать. В их заливках встречаются десять разных шестнадцатеричных кодов цвета. Два элемента могут пользоваться одним оттенком. И наоборот, под одним цветом можно объединить несколько участков рисунка с двух сторон морды.

Например, для глаз в этом файле записан цвет `#233447`. Посмотрите на него в палитре рядом с чёрным фоном. На крупном рисунке их легко различить. В уменьшенной версии тёмная полоска глаза становится совсем узкой. Если в этот момент ещё раз сжать иллюстрацию с потерями, тёмные детали могут стать менее отчётливыми.

Отсюда и разница в проверке файлов. У ромба мы считали поля и промежутки между частями. У лисы удобно начать с внешнего силуэта. Оба уха на месте? Видна ли характерная выемка между ними? Дальше посмотрите на крупные цветовые участки и только в конце на глаза. Если пропали оба уха, возможно, картинку слишком крупно вписали в круглую маску.

Сравните этот знак с другими [маскотами](../chto-takoe-maskot/). Животное можно показать в разных позах и ракурсах, но для короткого указателя в статье полезнее тот вид, который читатель встретит на соседнем снимке экрана. Если в тексте разбираете старую версию, так и подпишите её под картинкой.

## Какие файлы взять для общего ряда

Вернёмся к заданию редактора. Нужна иллюстрация к материалу о дизайне пяти сервисов. Наверху пять иконок с названиями, ниже по одному увеличенному фрагменту каждой. У первого ряда задача помочь найти нужный раздел. У фрагментов показать детали, о которых идёт речь.

В каталоге у двух рассмотренных выше знаков есть SVG. У остальных трёх в этой подборке берём доступные растровые версии. Прежде чем раскладывать их по ячейкам, откройте каждый файл на светлом и тёмном фоне. Посмотрите, входят ли в картинку скругления плитки, цветная подложка и прозрачные края. [SVG и PNG](../svg-ili-png-dlya-logotipa/) могут отличаться оформлением даже у одного сервиса.

| Карточка | Примета для общего ряда | Что увеличить для читателя |
| --- | --- | --- |
| [Coinbase](../../logos/pay/coinbase/) | Белая C | Разрыв справа и концы дуги |
| [Binance](../../logos/finance/binance/) | Три ромба и два угла | Промежуток между углом и центром |
| [MetaMask](../../logos/pay/metamask/) | Рыжая лиса | Грани уха и тёмный глаз |
| [Crypto.com](../../logos/pay/cryptocom/) | Лев в шестиугольнике | Промежутки внутри рамки |
| [Exodus](../../logos/pay/exodus/) | Две белые половины | Открытый проход сверху вниз |

Сохраните рядом с каждым файлом адрес карточки и название выбранного варианта. Когда редактор попросит заменить иллюстрацию на версию покрупнее, будет ясно, какой именно рисунок нужно найти. Особенно это пригодится, если в мобильной и настольной версиях статьи разные размеры.

## Как разместить пять подписей на экране телефона

Представим, что под статью после полей осталось 320 пикселей. Разделить ширину на пять поровну легко. Каждому сервису достанется 64 пикселя, если между колонками нет промежутков. Поставим между ними по десять пикселей. Четыре промежутка займут сорок. Теперь у каждой колонки осталось по 56 пикселей.

Квадратная иконка со стороной 40 пикселей поместится с запасом. С названиями сложнее. Наберите их тем же шрифтом и кеглем, которые стоят в статье. В первую очередь посмотрите на длинное слово и на имя с точкой посередине. Если в одной подписи текст оказался в двух строках, соседние колонки станут разной высоты. Читателю придётся выяснять, где кончается одно имя и начинается следующее.

У статьи есть преимущество перед панелью приложения. Никто не обязывает держать все пять обозначений в одной строке. Попробуйте вертикальный список. Слева поставьте картинку шириной 40 пикселей, отступите ещё 12 и отдайте оставшиеся 268 пикселей названию с короткой приметой. Теперь рядом с именем помещается подсказка «лев в замкнутой рамке». Ссылка может вести прямо на раздел с увеличенной деталью.

Отдельно проверьте подписи у вырезанных фрагментов. Если рядом с абзацем показываете только верхнюю треть шестиугольника, под ней должно быть понятно, какому сервису она принадлежит. Подпись «Крупный план» здесь мало помогает. Полезнее назвать сервис и указать, на какое соединение линий посмотреть.

### Как не перепутать файл и его увеличенный фрагмент

Соберите для каждого раздела пару из полного знака и крупной детали. На контрольном листе рядом с полным знаком укажите словами, какую область вырезали. Например, у лисы покажите кончик левого уха вместе с участком лба. Угол одного уха без соседней части морды похож на абстрактный треугольник. Небольшой запас вокруг него помогает сориентироваться.

Проверьте, что при увеличении остались видны те же границы. Если мелкую деталь взяли из снимка всей страницы, для неё могло остаться всего несколько пикселей. Вернитесь к исходному файлу и вырежьте участок оттуда. Когда его разрешения всё равно не хватает, уменьшите иллюстрацию или покажите рисунок целиком. Искусственно дорисованная линия способна изменить именно тот просвет, которому посвящён абзац.

В конце откройте статью без увеличенных картинок. Прочитайте пояснения подряд и убедитесь, что названия и положения деталей понятны сами по себе. Если текст целиком сводится к словам «слева видно отличие», добавьте, какая сторона контура разомкнута и у какой фигуры.

### Что произойдёт при печати

Распечатайте страницу в оттенках серого. У двух тёмных фонов может пропасть разница по цвету, у лисы сольются соседние оттенки на щеках. Если пояснение начинается словами «посмотрите на фиолетовый квадрат», часть читателей остановится. Формулировка «найдите значок, у которого две половины разделены сверху донизу» продолжает работать.

Проверьте и [одноцветную версию](../cherno-belyj-logotip/) собственного рисунка, если в конце статьи показываете свой вариант решения. Перевод всей фотографии в серый и рисунок одной краской дают разные результаты. В первом случае останутся переходы светлоты. Во втором придётся решить, где оставить бумагу незапечатанной, чтобы соседние части фигуры различались.

## Что сказать в заголовке над логотипами

Один и тот же ряд картинок можно подписать «Пять примеров геометрии в знаках» или «С нами работают». Во втором случае читатель решит, что все эти компании сотрудничают с автором сайта. В нашей задаче точнее перечислить, что сравниваем. Например, «Как устроены контуры пяти логотипов». Если собираете собственную страницу с упоминаниями компаний, заранее уточните [условия использования чужой символики](../mozhno-li-ispolzovat-chuzhoy-logotip/).

Не приписывайте компаниям намерения, которых нельзя увидеть в рисунке. Синий цвет можно сравнить с [логотипами платёжных систем](../logotipy-platezhnyh-sistem/) и показать читателю конкретные совпадения. Делать из него вывод о свойствах сервиса оснований нет. По одной лисе тоже нельзя определить, для кого авторы придумали продукт.

Для последней проверки отправьте собранный лист редактору без названий файлов и попросите найти льва и две разомкнутые половины. Затем верните подписи и откройте каждую карточку по ссылке. В начале нам пришлось угадывать, какой шестиугольник имели в виду. Теперь у каждой картинки есть своё имя, проверяемая примета и место, где читатель увидит её крупнее.

---EN---

An editor asks for "the blue icon with a white shape" and "the one that looks like a hexagon." In a selection of five crypto services several pictures fit each description. One of them fits both.

Put the five designs side by side. We'll look for a break in an outline, see how one drawing contains five separate shapes and find out why a fox keeps its cheeks in a tiny icon but can lose its eyes. Then we'll use the files to make an illustration that readers can follow on a phone.

:::widget icon-row
pay/coinbase
finance/binance
pay/metamask
pay/cryptocom
pay/exodus
:::

Start with the two pictures on the right. Both have a vertical axis, sloping sides and white shapes with cutouts in the middle. If they look alike at a small size, find the highest point. One design has a vertex at the top. The other has a gap that runs all the way through.

## How to distinguish Crypto.com and Exodus by one edge

A white line closes around the drawing on [Crypto.com](../../logos/pay/cryptocom/). It slopes from the top vertex to two vertical sides and meets again at the bottom, forming a hexagon. Inside is a lion's head. A narrow gap separates the broad upper piece from the nose. Two matching angular cheeks flank the center.

Cover the outer frame with your hand and leave just the middle visible. The drawing now relies on the spacing between four light areas. The smaller the picture, the harder it becomes to recognize the face of an animal. The hexagon you just covered remains visible even when your eyes struggle to pick out the inner details.

On [Exodus](../../logos/pay/exodus/) two white halves face each other. Each has a short horizontal crossbar pointing toward the center. A gap separates those crossbars. The halves also stay apart at the top and bottom. Trace an imaginary vertical line through the middle of the icon. It runs along the purple background from one edge to the other.

Now we have a precise clue for the editor. The lion has a closed frame. In the other icon the space in the middle connects the top and bottom edges. You can check the distinction on a grayscale print where the two dark backgrounds may appear almost identical.

This comparison is useful when developing a [geometric mark](../psihologiya-formy-v-logotipe/) of your own. Opening an outline in two places can be enough to turn a single polygon into two distinct pieces in the reader's eyes. The height, width and slope of the sides can all stay the same.

## Why the opening in the Coinbase letter matters

The icon for [Coinbase](../../logos/pay/coinbase/) has a white C on blue. Compare the height of the gap on the right with the diameter of the inner circle. The gap is considerably narrower. Cover it with your finger or fill it with white and the letter becomes a ring. For a drawing like this the open space matters as much as the fill.

Put the icon beside a regular capital C from the typeface used in the article heading. Compare the width of the curve, the shape of the ends and the position of the inner circle. The differences become particularly clear in a large picture. At the size of a small heading the letters can look almost alike. For the illustration, use the actual artwork.

Try a similar exercise when choosing a [monogram](../chto-takoe-monogramma/) for a new product. Type a few letters with related circular outlines, such as C, O and G. Reduce them to the size of an icon in a list. See which feature becomes hard to distinguish first. One letter may lose its crossbar. Another might look as if the opening has closed. You now know what to test in your version before choosing a color.

## How the yellow Binance mark is drawn

On [Binance](../../logos/finance/binance/) the yellow pieces sit on black. Three small diamonds line up horizontally. Above the central diamond is an angle pointing upward. Below it a similar angle points downward. Viewed together, these five pieces form a larger diamond with gaps between the sides.

Open the catalog SVG in the [source viewer](../chem-otkryt-svg-fajl/). The beginning of the file defines an area of 32 × 32 units. Next comes a rectangle filled with black and just one `path` element filled with `#F0B90B`. Why is there only one element when we can count five yellow pieces?

Look for a capital `M` in the path data. It appears five times in this file. Each command sets a new starting point. The editor could store all five pieces on a single line because they share a fill. This explains why trying to select a small diamond with the mouse can select the entire yellow design.

That same file tells you how much room the symbol occupies inside its square. The upper vertex sits 4 units from the origin along the vertical axis. The bottom vertex sits at 28. That leaves 24 units for the yellow shape. In a picture 32 pixels tall the black field occupies four pixels above the drawing and four below it. Show the entire file at 16 pixels tall and the yellow part gets 12.

![A yellow mark 24 units tall in a 32-unit square](/assets/blog/logotipy-kriptoservisov/example.webp "The top and bottom margins take four units each. In a 16-pixel copy the mark itself is 12 pixels tall.")

| Height of entire picture | Height of yellow drawing | Margin at each end |
| --- | --- | --- |
| 64 pixels | 48 pixels | 8 pixels |
| 32 pixels | 24 pixels | 4 pixels |
| 16 pixels | 12 pixels | 2 pixels |

This ratio applies to the specific square version. The [Binance catalog entry](../../logos/finance/binance/) also contains a horizontal arrangement with a name. Its proportions differ. If that version accidentally appears alongside four square icons in a table, matching their widths will leave you with an uneven row.

## How many colors are in the MetaMask fox?

At a distance the [MetaMask](../../logos/pay/metamask/) fox has two triangular ears and orange cheeks. Zoom in and narrow dark eyes, a nose and a pale lower muzzle emerge between them. Move your gaze from the left ear to the right. The different shades inside each triangle give the face a sense of depth.

The vector file in the catalog uses the same 32 × 32 square and also defines the black background separately. This time there are twelve `path` elements. Their fills use ten distinct hexadecimal color codes. Two elements can share a shade, and a single fill can cover several parts of the drawing on opposite sides of the face.

For example, the eyes in this file use `#233447`. Examine that shade in a palette beside the black background. At large sizes you can easily distinguish the two. At small sizes an eye becomes a very narrow dark strip. Another round of lossy compression can make those details even harder to see.

This affects the order of the file review. For the diamond we measured margins and gaps. With the fox it makes sense to begin with the silhouette. Are both ears intact? Can you see the distinctive dip between them? Check the large patches of color next and look at the eyes last. If both ears have disappeared, the image may have been scaled too far inside a circular mask.

Compare this drawing with other [brand mascots](../chto-takoe-maskot/). An animal can appear in different poses and at different angles, but a short visual guide works best with the view readers will find in the accompanying screenshot. If the article discusses an older version, label it accordingly in the caption.

## Which files to use together

Back to the editor's assignment. We need an illustration for an article about the design of five services. Five icons with names sit at the top. Farther down the page we want one enlarged detail from each. The first row helps readers find a section. The crops show what the text describes.

The catalog offers SVG files for the two marks we just inspected. For the other three in this selection we'll use the available raster versions. Before arranging them in cells, open each file against light and dark backgrounds. Find out whether rounded tile corners, a colored backing or transparent edges are part of the picture. [SVG and PNG](../svg-ili-png-dlya-logotipa/) versions of the same service can have different treatments.

| Catalog entry | Feature to find in the row | Detail to enlarge |
| --- | --- | --- |
| [Coinbase](../../logos/pay/coinbase/) | White C | Right-hand opening and the ends of the arc |
| [Binance](../../logos/finance/binance/) | Three diamonds and two angles | Space between the upper angle and the center |
| [MetaMask](../../logos/pay/metamask/) | Orange fox | Facets of an ear and a dark eye |
| [Crypto.com](../../logos/pay/cryptocom/) | Lion in a hexagon | Gaps inside the frame |
| [Exodus](../../logos/pay/exodus/) | Two white halves | An open passage from top to bottom |

Keep the catalog address and variant name with each file. If the editor requests a larger illustration later you will know exactly which drawing to find. This is especially helpful if the mobile and desktop editions of the article use different sizes.

## Fitting five labels on a phone screen

Suppose the article has 320 pixels of width after margins. Divide it equally into five columns. Each service gets 64 pixels if there are no gaps. Add ten pixels between columns. Four gaps take forty pixels, leaving each column just 56 pixels wide.

A square icon with 40-pixel sides fits comfortably. The names are harder. Set them in the same typeface and size as the article. Look first at the longest word and at the name with a period in the middle. If a single label breaks onto a second line, neighboring columns can have different heights. Readers may need a moment to tell where one name ends and the next begins.

An article offers an advantage over a compact application toolbar. You can lay out the five entries vertically. Leave 40 pixels on the left for an image and a 12-pixel gap beside it. The remaining 268 pixels can hold the name and a short clue. Now there is room for "lion in a closed frame" next to a name. The whole row can link directly to the section with the enlarged detail.

Check the captions under the individual crops too. If a paragraph shows just the upper third of a hexagon, readers should know which service it belongs to. "Close-up" tells them very little. Name the service and point out which junction of lines deserves a closer look.

### Keep each file with its enlarged detail

For each section pair the complete icon with the enlargement. On a reference sheet beside the full picture, record the area you cropped in words. For the fox you might show the tip of the left ear together with part of the forehead. An isolated ear tip looks like an abstract triangle. A little surrounding space helps readers orient themselves.

Check whether the same boundaries survive enlargement. If you extracted a small detail from a screenshot of the whole page, it may contain just a handful of pixels. Return to the original file and crop the area there. If that still leaves too little resolution, reduce the illustration size or show the full image. An artificially reconstructed line can change the very gap the paragraph discusses.

Finally read the article with the enlarged pictures hidden. Follow the explanations in order and see whether the names and positions of details make sense on their own. If a sentence says only "you can see the difference on the left," add which side of which outline has an opening.

### What changes in print?

Print the page in grayscale. Two dark backgrounds might lose their color distinction and neighboring shades on the fox's cheeks could merge. An explanation beginning "look at the purple square" will leave some readers behind. "Find the icon whose two halves stay apart from top to bottom" still works.

Check a [single-color version](../cherno-belyj-logotip/) of your own drawing too, if the article ends with a proposed design. Converting a complete picture to grayscale and drawing with a single solid ink produce different results. Grayscale preserves changes in lightness. With a solid ink you need to decide where to leave the paper bare so neighboring parts of the figure remain distinct.

## How to title a row of logos

The same lineup could carry the heading "Five examples of geometry in brand marks" or "Our partners." The second suggests that every company pictured works with the site owner. For this assignment a precise headline would be "How five logo outlines work." When preparing a page featuring other companies, check the [conditions for using their artwork](../mozhno-li-ispolzovat-chuzhoy-logotip/) in advance.

Avoid assigning motives to companies on the evidence of a drawing. You can compare the blue with [payment service logos](../logotipy-platezhnyh-sistem/) and show readers specific similarities. A color tells you little about the service's properties. A fox alone gives you no reliable information about the intended audience either.

For a final review, give the editor a sheet without file names and ask them to find the lion and the two open halves. Restore the labels and open each catalog entry from its link. At the start we had to guess which hexagon the editor meant. Each picture now has a name, a feature readers can verify and a place where they can see it at a larger size.
