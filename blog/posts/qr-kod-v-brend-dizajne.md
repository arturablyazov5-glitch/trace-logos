---
title: QR‑код на упаковке. Как рассчитать размер и проверить тираж
title_en: How to size and test a QR code on packaging
description: Как разместить QR‑код на коробке или пакете, рассчитать свободное поле, проверить ссылку и найти причину сбоя на готовом образце
description_en: Plan the caption, calculate the quiet zone and check a printed QR code on a filled bag or box. Learn to tell a scanning problem from a broken destination.
date: 2026-11-18
updated: 2026-12-27
slug: qr-kod-v-brend-dizajne
tags: QR-код, Дизайн, Упаковка
tags_en: QR Code, Design, Packaging
figure: example.webp 1440x810
---

На пачке кофе написано «Рецепт для воронки». Покупатель наводит камеру на QR‑код и попадает на главную страницу обжарщика. Телефон прочитал код с первой попытки. Где теперь искать рецепт именно для этого зерна?

При приёмке упаковки пройдите весь путь до конца. Попросите человека найти рецепт, приготовить по нему первую порцию и показать, где он нашёл количество воды. По дороге станет видно, какие решения зависят от дизайнера упаковки, где нужна помощь типографии и что предстоит изменить редактору сайта.

Разберём вымышленную серию из трёх пачек кофе. У каждой свой рецепт. Команда хочет использовать один шаблон этикетки, оставить на лицевой стороне крупное название сорта и вписать QR‑код в фирменный стиль. К концу разбора у неё будет образец для печати и способ проверить следующую партию, даже если изменятся сорта, адреса страниц и материал пакета.

## Сначала напишите, что откроется

Положите перед собой пачку и телефон. Закончите фразу «Я достал телефон, потому что хочу…». Для одного человека ответом будет «понять, сколько кофе молоть на чашку», для второго «заказать такое же зерно», для третьего «узнать дату обжарки». Запишите эти ответы дословно. Теперь решите, какие сведения можно напечатать прямо на пачке. Дату удобно посмотреть у шва, пропорцию воды и кофе можно дать одной строкой. Пошаговый рецепт с фотографиями пригодится на экране.

Отсюда получается подпись «Как заварить этот кофе в воронке». В ней есть действие, способ приготовления и связь с конкретной пачкой. Сравните с призывом «Сканируй меня». Чтобы понять его смысл, покупателю придётся взять телефон и открыть ссылку. Проверьте подпись отдельно. Закройте квадрат листком и спросите, что человек ожидает увидеть на экране. Если он ждёт видео, а у вас текст, можно уточнить формат словами «Рецепт в пяти шагах».

Рядом оставьте короткий адрес, который можно набрать вручную. Попросите коллегу продиктовать его по телефону. Если нужно объяснять регистр букв, отличать ноль от буквы О и дважды повторять дефисы, обсудите с владельцем сайта более простой путь. Для человека, который смотрит на фотографию пачки с того же телефона, добавьте обычную ссылку в описание товара.

Заголовок страницы повторяет название с этикетки. Сразу под ним видны способ приготовления, количество кофе и объём воды. Предложение купить следующую пачку можно поставить после инструкции. Если для третьего сорта есть только общий рецепт, поменяйте подпись именно на его этикетке. Ещё лучше решить это до того, как дизайнер размножит макет на всю серию.

## Как связать три пачки с тремя адресами

Дайте каждому варианту короткий рабочий номер. Номер сопровождает этикетку, графический файл кода и страницу в таблице редактора. В нашем примере адреса условные, указаны только пути внутри сайта. В сам код команда записывает полный адрес с доменом.

| Номер на пробе | Подпись у кода | Путь | Что должно открыться |
|---|---|---|---|
| 01 | Воронка, пять шагов | /brew/sun | Светлая пачка, рецепт для воронки |
| 02 | Как заварить в чашке | /brew/hill | Зелёная пачка, рецепт для чашки |
| 03 | Способы приготовления | /brew/lake | Синяя пачка, выбор способа |

Перепутанные коды легко пропустить, если проверять каждый файл отдельно. Все три квадрата считываются, все три страницы работают. Поэтому положите перед проверяющим пробы вразнобой и дайте таблицу другому человеку. Первый называет номер на бумаге и читает вслух заголовок с экрана. Второй сверяет пару с таблицей. Так обнаружится, например, что в шаблоне сменили цвет и подпись, но забыли заменить сам код.

У короткого пути есть ещё одно применение. Редактор может обновлять рецепт по прежнему адресу. Если сайт переедет, владельцу придётся сохранить старый адрес доступным или настроить переход с него на новую страницу. Проверьте, кто распоряжается доменом и кто сможет поменять назначение ссылки через год. Напечатанный квадрат останется на полке, даже когда подрядчик закончит работу.

## Сколько места занимает код вместе с полями

Откройте готовое изображение первого кода. При увеличении вы увидите сетку квадратных ячеек. Одна такая ячейка называется модулем. С каждой стороны обычного QR‑кода оставляют свободную полосу шириной в четыре модуля. Этот размер и пример расчёта приведены в [руководстве разработчика QR‑кода](https://www.qrcode.com/en/howto/code.html). Отсчёт начинается от границы матрицы. В полосе нет текста, рамки, фонового узора или края фотографии.

Допустим, дизайнер получил матрицу размером 29 на 29 модулей. Для пробной печати он выбрал ячейку со стороной 0,5 мм. На сам рисунок уйдёт 14,5 мм. Каждое поле займёт ещё 2 мм. Полная ширина составит 18,5 мм, столько же понадобится по высоте. Рамка и подпись займут дополнительное место снаружи. Размер ячейки в этом примере выбран для расчёта. Рабочий размер команда определит с типографией по пробам.

![Сетка QR‑кода и четыре пустые ячейки у края](/assets/blog/qr-kod-v-brend-dizajne/example.webp "В строке 29 ячеек рисунка. Вместе с полями по четыре ячейки с каждой стороны понадобится 37.")

Проверьте, включены ли поля в полученный файл. Если ширина всей картинки уже равна 18,5 мм и по краям видны четыре пустые ячейки, повторно добавлять их для выполнения этого условия незачем. Но если дизайнер обрежет белый фон по границе тёмных модулей, ему придётся восстановить свободную полосу в макете. На белом монтажном столе потерю легко пропустить. Подложите под картинку яркий прямоугольник и посмотрите, как близко он подошёл к сетке.

На второй этикетке адрес длиннее. Допустим, после генерации получилась сетка из 33 ячеек по ширине. При прежнем шаге ей понадобится уже 20,5 мм с полями. Если механически вписать её в прежний квадрат, размер модуля уменьшится примерно до 0,45 мм. Проверьте новую пробу. Число ячеек зависит от версии кода, объёма и типа данных и уровня коррекции. Для сверки есть [таблица версий и вместимости](https://www.qrcode.com/en/about/version.html).

:::warning Что означает запас на исправление ошибок
В [описании коррекции ошибок](https://www.qrcode.com/en/about/error_correction.html) доля относится к кодовым словам, единицам данных. По ней нельзя вычислить, какую площадь рисунка разрешено закрыть картинкой. Если в задании требуется знак внутри матрицы, отдельно изучите [создание QR‑кода с логотипом](../qr-kod-s-logotipom/) и закажите контрольную пробу без вставки для сравнения.
:::

## Что можно оформить в стиле бренда

Для нашей серии вынесем знак за пределы свободного поля. Над квадратом поставим название способа приготовления тем же шрифтом, что и название сорта. Под квадратом оставим адрес. Цветную плашку продолжим до края этикетки со стороны текста. Сам код напечатаем тёмным на ровном светлом фоне. Так у трёх пачек появится знакомое место для инструкции, даже если покупатель каждый раз выбирает новое зерно.

Предположим, арт‑директор хочет попробовать тёмно‑зелёные модули и скруглённые углы. Подготовьте контрольный чёрный квадрат и второй образец с зелёной краской при той же геометрии. Для третьего образца вернитесь к чёрной краске и меняйте только форму. Поставьте номера на обороте. Если менять сразу цвет, форму и бумагу, по неудачной пробе будет трудно понять, какое решение отменить.

При выборе между узорной рамкой и простой подписью положите пачку на расстоянии вытянутой руки. Что видно раньше, обещанный рецепт или декоративную рамку? Проверьте, легко ли прочитать подпись после поворота пачки. Рекомендации по расположению названия на лицевой стороне есть в разборе [логотипа на упаковке](../logotip-na-upakovke/). Здесь нам нужна поверхность, которую покупателю удобно удержать перед камерой.

## Как освободить место на узкой этикетке

Вернёмся к расчёту для второй пачки. Предположим, до сгиба осталось ровно 20 мм. Квадрат со стороной 20,5 мм уже не помещается. Сначала посмотрите, нет ли в адресе длинного названия рекламной кампании. Обсудите с редактором, можно ли заменить его коротким постоянным путём на том же сайте. Получите новый код и пересчитайте модули. Даже заметное сокращение адреса может оставить прежнюю сетку, если данные всё ещё попадают в диапазон той же версии.

Если короткий путь не помог, распечатайте две полоски бумаги шириной с этикетку. На одной расположите подпись сбоку от квадрата, на другой перенесите её наверх. В нашем случае первый вариант занимает часть сгиба. Во втором придётся сдвинуть вниз абзац с историей обжарщика. Вырежьте из него предложение, которое повторяет лицевую сторону, и посмотрите, хватило ли освободившейся высоты. Сведения о продукте согласуйте с человеком, который отвечает за маркировку. Не отдавайте под рекламную ссылку место, которое он зарезервировал для обязательных данных.

Бывает, что места на самом пакете всё равно мало. Положите карточку с рецептом в коробку заказа и повторите на ней название сорта. Попросите сотрудника собрать заказ из двух разных пачек и подобрать к ним карточки. Если ему приходится вскрывать коробку, чтобы перепроверить пару, такое решение добавит лишнюю работу при каждой отправке. Возможно, проще сохранить на пачке короткий печатный адрес и дать прямую ссылку в письме с заказом.

Для партии, которая поедет в розничные магазины без коробки, вкладыш вообще не решит задачу. Сравните, какие части комплекта покупатель действительно уносит домой в каждом канале продаж. У нашей серии общий носитель один, поэтому команда переносит блок на более широкую заднюю этикетку и печатает пробу для каждого сорта.

## Почему плоской распечатки мало

Заполните пакет до обычного веса и закройте его так же, как при продаже. На столе этикетка была плоской. На полной пачке её край завернулся за боковую складку. Если для сканирования приходится разглаживать пакет двумя руками, чем покупатель будет держать телефон? Перенесите блок ближе к середине ровной части и повторите опыт. Откройте пачку, отсыпьте половину содержимого и снова поставьте пакет перед камерой.

Для коробки соберите развёртку и заклейте клапан. На пробе из примера полоска скотча пересекает один угол кода. Под лампой вдоль скотча появляется блик. Сначала сдвиньте скотч, сохранив положение кода. Затем попробуйте другую сторону коробки. Сравните, какой вариант проще повторять при ручной упаковке сотен заказов. Упаковщику пригодится фотография готовой коробки с отмеченной границей для скотча.

У прозрачной наклейки посмотрите, что просвечивает через светлые ячейки. Приложите одну наклейку к белому листу, вторую к заполненной банке. Если на банке контраст заметно снизился, обсудите с печатником непрозрачную подложку. Попросите пробу с той же отделкой, которую заказали для партии. Матовый лист из офисного принтера ничего не скажет о блике на глянцевой плёнке.

## Как записать результат проверки

Выберите несколько телефонов, которыми пользуются ваши покупатели. На каждом откройте обычную камеру и начните с положения, в котором человек сам взял пачку. Дайте ему закончить попытку без подсказок. Отметьте, пришлось ли отойти к окну, повернуть пакет или изменить расстояние. Для сравнения повторите попытку с контрольным образцом в том же месте.

Разделите наблюдения по тому, где человек остановился.

- **Код не нашли.** Проверьте, куда смотрит покупатель после чтения названия сорта. Перенесите подпись к инструкции или добавьте на обороте понятный ориентир.
- **Камера не предложила ссылку.** Сравните с контрольным образцом. Проверьте складку, отражение света, свободные поля и размер ячейки в напечатанном файле.
- **Адрес появился, страница не открылась.** Перепишите адрес с экрана и откройте его вручную. Сравните с таблицей редактора, проверьте соединение и переходы между страницами.
- **Рецепт открыли, но он для другого сорта.** Остановите приёмку этой этикетки. Сверьте номер варианта в исходнике, в файле для печати и на самом пакете.

Запись «всё работает» почти бесполезна при повторном заказе. Попробуйте записать наблюдение так, чтобы через месяц его мог воспроизвести другой человек. Например, «Проба 02, полная пачка, свет над столом. Камера предложила ссылку после поворота пакета. В исходном положении блик закрывал верхний угол. На матовой пробе ссылка появилась сразу. Открылась инструкция для чашки». Это вымышленная запись, но по ней уже понятно, какой образец показать типографии.

## Как пережить смену тиража и сайта

Сохраните рядом с утверждённым макетом [векторный файл](../vektor-i-rastr-raznica/) кода, размеры с полями, фотографию заполненной пачки и таблицу адресов. Укажите, на каком материале проверяли результат. В [дизайн‑системе бренда](../dizajn-sistema-brenda/) оставьте образец блока с подписью и полем для короткого адреса. Для нового сорта дизайнер заменит содержание и пересчитает сетку до отправки файла в печать.

Когда придут коробки из типографии, возьмите пачки разных сортов из нескольких коробок. Сравните каждую с подписанной пробой и откройте рецепт с реальной этикетки. Сохраните по одной пачке на случай переезда сайта. После переезда редактор сможет достать их и пройти тот же путь, который доступен покупателю дома.

А что делать, когда зерно закончилось? Оставьте рецепт на месте и честно напишите, что партия распродана. Предложите похожий сорт отдельной ссылкой. Человек, который сегодня открыл последнюю пачку, по‑прежнему хочет узнать, сколько воды налить в воронку.

---EN---

A bag of coffee promises a pour-over recipe. You point your phone at the QR code and land on the roaster's homepage. The camera read the code on the first attempt. Where do you go for the instructions for these particular beans?

Follow a customer all the way through that journey before approving the packaging. Ask them to find the recipe, brew the first cup and show you where they found the amount of water to use. You will see which problems the packaging designer can fix, where the printer can help and which questions belong with the website editor.

Take a fictional range of three coffees with a different recipe for each. The team wants a common label template, a prominent variety name on the front and a QR code that fits the visual identity. They need a print proof they can sign off and a test they can repeat when the beans, page addresses or bag material change.

## Write the promise first

Put a bag and a phone on the table. Finish the sentence "I got my phone out because I wanted to..." One customer may want to know how much coffee to grind per cup. Another wants to reorder the same beans. A third wants to check the roast date. Write down their exact words. Then decide which answers fit on the bag. The date can go along the seam. A single line can give the ratio of coffee to water. A step-by-step recipe with photographs earns the trip to a screen.

That gives you a caption such as "How to brew this coffee in a pour-over." You have an action, a method and a reason to use the code on this bag. Compare that with "Scan me." A customer has to take out a phone and open the link to discover what the second message means. Test the caption by covering the square with paper. Ask what people expect to see. If they expect a video and you have written instructions, try "A five-step recipe."

Leave a short address beside the code for anyone who wants to type it. Ask a colleague to read it aloud over the phone. If they have to explain capital letters, distinguish a zero from an O and repeat the hyphens twice, ask whoever manages the site for a simpler path. Add a regular link to the product listing for shoppers already looking at the bag on a phone.

Use the name on the label as the page heading. Show the method, weight of coffee and volume of water immediately below it. The offer to buy another bag can wait until after the instructions. If the third coffee has only a general brewing guide, adjust the caption on that label before the designer duplicates the layout across the range.

## Match three bags to three destinations

Assign each version a short production number. Carry it through the label, the code artwork and the editor's page list. These example paths are relative to the website. Encode the full URL including the domain in each square.

| Proof | Caption | Path | Expected destination |
| --- | --- | --- | --- |
| 01 | Pour-over in five steps | /brew/sun | Light bag, pour-over recipe |
| 02 | Brew in a cup | /brew/hill | Green bag, cup recipe |
| 03 | Brewing methods | /brew/lake | Blue bag, choice of methods |

A mix-up is easy to miss if you check each file in isolation. All three codes scan and all three pages load. Shuffle the proofs and hand them to one person. Give the table to another. The first reads out the number on the paper and the heading on the screen. The second matches the pair to the table. This will catch a template in which someone changed the colour and caption and left the previous code in place.

A stable path lets the editor update a recipe at the same address. If the site moves, the owner will have to keep the original URL working or redirect it to the new recipe. Find out who controls the domain and who can change the destination a year from now. The printed square will still be on kitchen shelves long after the contractor leaves.

## Include the clear margin in your measurements

Zoom in on the first code. Each small square in the grid is a module. A standard QR code needs a clear strip four modules wide on each side. The [developer's sizing guide](https://www.qrcode.com/en/howto/code.html) includes a worked example. Measure from the edge of the matrix. Keep text, borders, background patterns and the edges of photographs out of that strip.

Suppose the first matrix is 29 modules across. The designer chooses a module width of 0.5 mm for the proof. The pattern takes up 14.5 mm. Each margin adds 2 mm. Allow 18.5 mm in both directions. The caption and any frame go outside that square. We chose the module size for the arithmetic. The team will agree on the production size with the printer after testing.

![QR grid and a four-module margin](/assets/blog/qr-kod-v-brend-dizajne/example.webp "The pattern spans 29 modules. Add four on each side and the print needs space for 37.")

Check whether the supplied artwork already includes the margins. If the full image measures 18.5 mm and you can count four empty cells around the pattern, the allowance is already there. If someone crops the white background to the dark squares, restore the clear space in the layout. It is easy to miss that mistake on a white artboard. Slip a bright rectangle behind the artwork and see how close it gets to the grid.

The second label has a longer address. Suppose the new grid is 33 modules across. At the same pitch it needs 20.5 mm including margins. Fitting it into the original square reduces the module size to about 0.45 mm. Make a fresh proof. Grid size depends on the code version, amount and type of data and error correction level. Check the [version and capacity tables](https://www.qrcode.com/en/about/version.html) for the details.

:::warning What the correction percentage measures
The [error correction specification](https://www.qrcode.com/en/about/error_correction.html) describes recovery in terms of codewords, units of data. That percentage cannot tell you how much surface you can cover with artwork. If the brief requires a mark inside the matrix, follow the separate guide to [making a QR code with a logo](../qr-kod-s-logotipom/) and order a control proof without the insert.
:::

## Where the brand can show up

For this range the logo stays outside the clear margin. Above the square, set the brewing method in the same type as the coffee name. Put the address below. Extend the coloured panel to the edge of the label on the text side. Print the code in dark ink on a plain light background. The instructions will be in a familiar place whichever coffee the customer picks next time.

Suppose the art director wants dark green modules and rounded corners. Make a black control and a green proof with identical geometry. For the third proof go back to black and change only the shape. Number the backs. If you change the colour, shape and paper together, a failed scan tells you little about which change to reverse.

Hold the bag at arm's length. Which catches your eye first, the recipe or the decorative frame? Turn the bag and try to read the caption. Our guide to [logos on packaging](../logotip-na-upakovke/) covers the name on the front. Here you need a surface a customer can comfortably hold in front of a camera.

## Finding space on a narrow label

Go back to the second calculation. There are exactly 20 mm before the fold. A 20.5 mm square will cross it. Check the address for a long campaign name. Can the editor replace it with a short permanent path on the same site? Generate a fresh code and count the modules again. Even a much shorter address can leave the grid unchanged if the data still fit the same version.

If that fails, cut two strips of paper to the width of the label. Put the caption alongside the code on one and above it on the other. The first crosses the fold. The second pushes the roaster's story down the bag. Cut the sentence that repeats the front and see how much height that frees up. Check product information with the person responsible for labelling. Keep the space they have reserved for required details.

Could the recipe go on a card in the shipping box? Repeat the variety name on the card. Ask a packer to assemble an order of two different coffees with the right inserts. If they have to reopen the box to check the pairing, the decision adds work to every shipment. A short printed address on the bag and a direct link in the confirmation email might be easier.

Retail bags arrive without that box. List the pieces customers actually take home through each sales channel. Only the bag goes everywhere in this example. The team moves the panel to the wider back label and orders a proof for each coffee.

## Why a flat printout misses problems

Fill the bag to its normal selling weight and seal it. The label was flat on the desk. Now its edge wraps around a side gusset. If it takes both hands to smooth the bag, how will the customer hold the phone? Move the panel towards the centre of the flat area and repeat. Open the bag, pour out half the contents and try once more.

For a carton, assemble the blank and tape the flap shut. Suppose the tape crosses a corner of the code. A strip of glare appears under a lamp. Move the tape first, keeping the code in place. Then try another side of the box. Which arrangement can staff reproduce by hand hundreds of times? Take a photo of a finished carton showing where the tape should stop.

With a transparent label, check what shows through the pale squares. Stick one sample on white paper and another on a full jar. If contrast drops on the jar, ask the printer for an opaque backing. Request the same finish you plan to order. A matte office print tells you very little about reflections on glossy film.

## Record where the attempt stops

Try several phones your customers actually use. Start with the regular camera and let the customer pick up the bag naturally. Allow them to finish without coaching. Record whether they move to a window, turn the bag or change the distance. Repeat with the control in the same spot.

- **They never found the code.** Watch where they look after reading the coffee name. Move the caption closer to the instructions or give them a clear cue on the back.
- **The camera offered no link.** Compare with the control. Check folds, reflections, clear margins and the printed module size.
- **The address appeared but the page failed to load.** Copy it from the screen, open it manually and compare it with the editor's table. Check the connection and redirects.
- **The recipe was for a different coffee.** Hold that label back. Match the number in the design file, print file and finished bag.

"Works fine" gives the next shift little to go on. Try a record someone can reproduce a month later. "Proof 02, full bag, overhead light. Link appeared after turning the bag. Glare covered the upper corner in the starting position. Matte proof scanned immediately. Cup instructions opened." This fictional note already tells you which sample to show the printer.

## What to keep for the next print run

File the [vector artwork](../vektor-i-rastr-raznica/), dimensions including margins, a photo of the filled bag and the address table with the approved layout. Record the material tested. Put a sample panel with a caption and space for the short address in the [brand design system](../dizajn-sistema-brenda/). The designer can replace the content and recalculate the grid for the next variety.

When the delivery arrives, pull different varieties from several cartons. Match them to the signed proofs and open the recipes from the production labels. Save a bag of each variety for the next website move. The editor can then repeat the exact journey available to someone at home.

What happens when the beans sell out? Keep the recipe online and label the batch sold out. Offer a similar variety through a separate link. Whoever opened the last bag this morning still wants to know how much water to pour.
