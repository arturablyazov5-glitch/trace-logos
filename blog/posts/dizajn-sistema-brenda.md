---
title: Что такое дизайн‑система бренда и как собрать её с одной карточки
title_en: What is a brand design system? Start with a single card
description: На примере афиши волонтёрских смен разбираем токены, компоненты и шаблоны. Как связать цвета и логотипы с макетами и проверить, куда дошли изменения.
description_en: Build a design system for volunteer shift listings. Connect colors and logos to components and templates, then check where an update actually landed.
date: 2026-08-03
updated: 2026-12-27
slug: dizajn-sistema-brenda
tags: Брендинг, Дизайн-система, Интерфейсы
tags_en: Branding, Design System, Interfaces
figure: example.webp 1440x810
---

Волонтёрская смена заполнена. На сайте вместо «Записаться» появилась серая кнопка, в письме по‑прежнему зовут записываться, а на картинке в соцсетях координатор вручную зачеркнул дату. Три человека получили одну новость и оформили её тремя способами. Заодно создали впечатление, что смену отменили.

Соберём для такой команды **дизайн‑систему бренда**. Это набор связанных правил, файлов и готовых элементов, из которых команда делает новые материалы. Начнём с одной карточки смены. На ней видно, зачем давать цветам имена, когда нужен отдельный компонент и почему правка единственного образца иногда оставляет весь сайт без изменений.

## Чем дизайн‑система отличается от брендбука

Пусть [благотворительный фонд](../logotip-dlya-nko/) проводит выходные в приюте для собак. У него есть зелёный знак, округлый шрифт, фотографии волонтёров и привычка писать о задачах простыми глаголами. Сочетание этих примет помогает узнать фонд даже в пересланной картинке.

В документе для дизайнеров записано, какой зелёный использовать на экране, сколько места оставлять вокруг знака и как выбирать фотографию. К документу приложена палитра и несколько образцов. Теперь новый сотрудник знает, как должна выглядеть карточка. Ему всё ещё предстоит собрать её руками, вписать дату, выбрать нужный вариант кнопки и решить, что делать при длинном адресе.

Дайте ему готовую карточку с полями для даты, места и задания. Пусть в ней можно выбрать состояние «Есть места», «Набор завершён» или «Смена отменена». При выборе меняется подпись и набор доступных действий. Для каждой ситуации есть пример и объяснение. С этого момента у команды появляется небольшой работающий фрагмент дизайн‑системы.

| Что есть у команды | На какой вопрос отвечает | Пример |
| --- | --- | --- |
| [Фирменный стиль](../chto-takoe-firmennyj-stil/) | По чему нас узнают | Зелёный знак и фотографии с места работы |
| [Брендбук](../chto-takoe-brendbuk/) | Почему мы выглядим и говорим именно так | Объяснение палитры и примеры обращений |
| Дизайн‑система | Как сделать следующую карточку по тем же правилам | Готовый элемент с полями, состояниями и инструкцией |

При этом сама система не узнает, что на субботу записались все желающие. Сведения о местах по‑прежнему поступают от координатора или из формы регистрации. Отделим то, что меняется каждую неделю, от того, что команда хочет решить один раз.

## Как найти первый элемент для общей библиотеки

Соберите несколько последних анонсов рядом. Откройте страницу записи, письмо с подтверждением, картинку для соцсетей и лист на двери приюта. На каждом образце отметьте название смены, день, время, адрес, доступность мест и контакт ответственного. В отдельную колонку выпишите, откуда сотрудник берёт каждое значение.

Допустим, время на сайте приходит из расписания. В письмо его копируют из прошлого сообщения. Для картинки открывают прошлогодний шаблон. На двери висит лист с расписанием на месяц. Стоит перенести начало на полчаса, и координатору потребуется вспомнить четыре места. В такой ситуации даже идеально выровненные карточки продолжают путать людей.

Назначьте одну запись в расписании источником даты, времени и адреса. Пусть координатор обновляет её и отмечает, какие уже выпущенные материалы пришлось заменить. Если часть публикаций связана с расписанием программно, запишите, какие именно. Для остальных сохраните ручную проверку.

Теперь вернитесь к четырём образцам. Строка «Суббота, начало в 10 утра» встречается во всех. Фотография есть только на сайте и в соцсетях. Кнопка записи нужна на сайте, но на двери приюта нажимать её бессмысленно. Общим у этих материалов окажется порядок информации. У каждого останется собственная компоновка.

## Что такое токен и зачем одному зелёному три имени

В дизайне **токеном** называют именованное значение, которое можно использовать в разных местах. Это может быть цвет, размер текста, отступ или радиус скругления. Когда значение хранится в одном месте, связанный с ним элемент можно обновить без поиска всех копий числа по макету.

Возьмём вымышленную [палитру фонда](../kak-podobrat-cvetovuyu-palitru-brenda/). Зелёный `#14633E` дизайнер выбрал для знака, кнопки записи и текста «Есть места». Можно назвать его `green-700` и использовать везде. Через месяц команда решает сделать кнопку заметнее. Если теперь изменить общий зелёный, вместе с кнопкой перекрасятся логотип и надпись о местах.

Дадим каждому применению отдельное имя по назначению. Пока они будут ссылаться на один оттенок, но впоследствии одно назначение можно будет отделить от остальных.

| Имя в системе | За что отвечает | Начальное значение |
| --- | --- | --- |
| `green-700` | Образец в палитре | `#14633E` |
| `brand-primary` | Основной цвет бренда | `green-700` |
| `action-primary` | Фон главной кнопки | `green-700` |
| `status-open` | Текст о свободных местах | `green-700` |

Теперь при смене фона кнопки измените ссылку у `action-primary`. Значения для статуса и фирменной графики останутся прежними. Если логотип хранится отдельным SVG с цветом внутри файла, правка в таблице его вообще не затронет. Новый вариант придётся подготовить и подключить отдельно.

### Как понять, где остановиться с именами

Придумайте изменение, которое потребует разного поведения. Например, на [тёмном фоне](../logotip-dlya-temnoj-temy/) можно оставить кнопку тёмно‑зелёной с белой надписью, а для обычного текста о местах понадобится светлый оттенок. Если есть такой пример, два отдельных имени оправданы. Если вы придумали десять названий одного отступа и во всех случаях намерены менять их вместе, оставьте одно.

Тот же подход работает для шрифтов. Договоритесь, чем набраны название смены, адрес и пояснение мелким кеглем. Укажите размер, межстрочный интервал и начертание. Если используете [вариативный шрифт](../variativnye-shrifty/), сохраните конкретные настройки вместе со стилем. Для письма покажите замену на случай, когда фирменная гарнитура недоступна.

## Как из правил получается компонент

Соберём карточку ближайшей смены. Вверху поставим дату и время. Ниже крупно напишем «Погулять с собаками». Затем укажем приют, адрес, сколько человек нужно и что взять с собой. Завершим карточку действием. Заголовок отвечает на вопрос, что предстоит делать, дата помогает понять, подходит ли день.

Сделайте из этого блока **компонент**, готовый элемент с заданными полями и вариантами поведения. Когда координатор создаёт очередное объявление, он заполняет поля и выбирает состояние. Ему не нужно каждый раз решать, каким цветом написать про отмену и что поставить на место прежней кнопки.

![Карточка смены до и после переноса с 10 на 11 часов](/assets/blog/dizajn-sistema-brenda/example.webp "Слева волонтёр записывается. Справа ему нужно подтвердить, что новое время подходит. Как подписать каждую кнопку?")

| Состояние | Что сообщить | Какое действие предложить |
| --- | --- | --- |
| Есть места | Нужно ещё три человека | Записаться |
| Набор завершён | Все места заняты, смена состоится | Посмотреть другие даты |
| Смена отменена | В эту субботу приезжать не нужно | Выбрать другую смену |
| Смена перенесена | Было 10 утра, теперь начало в 11 | Подтвердить новое время |

Сравните вторую и третью строки. Новые участники в обоих случаях уже не могут записаться. Для человека, который записался вчера, разница решающая. В субботу ему либо выезжать из дома, либо оставаться дома. Одна серая кнопка не передаст эту разницу. Напишите состояние словами, даже если рядом меняется цвет.

Пройдите каждую строку ещё раз с позиции записавшегося участника. Для него в первой строке нужна возможность открыть свою заявку. В последней полезно видеть, подтверждено ли время. Если тот же компонент появляется в личном кабинете, добавьте туда сведения об участии. Публичная карточка по‑прежнему может обходиться без них.

### Как проверить длинный текст и пустые поля

Вместо короткого «Приют у реки» впишите «Центр временного содержания животных Северного района». Добавьте корпус, строение и номер проходной. Посмотрите на узком экране, где началась вторая строка и осталось ли место для кнопки. Если название обрезалось до общего «Центр временного содержания», часть волонтёров легко уедет по другому адресу.

Уберите фотографию. Продублируйте карточку рядом с вариантом, где фотография есть. Читается ли дата на том же месте? Проверьте анонс, у которого пока нет адреса. Если адрес объявят только участникам, так и напишите. Если он обязателен для публикации, предупредите координатора до отправки анонса. Пустая строка эти два случая не различает.

Подготовьте примеры с одним, двумя и пятью свободными местами. Убедитесь, что после подстановки цифры меняется форма слова. Для [другой языковой версии](../lokalizaciya-brenda/) может понадобиться переставить число и пояснение. Оставьте редактору возможность перевести фразу целиком.

## Где нужны разные шаблоны

Сайт показывает актуальное состояние карточки при открытии. Уже доставленное письмо останется у волонтёра с тем временем, которое было при отправке. Картинку в соцсетях могут переслать в соседний чат или сохранить на телефон. Поэтому одного общего компонента для всех трёх мест недостаточно.

Для письма с подтверждением вынесите дату и адрес в обычный текст, который легко скопировать. Добавьте ссылку на свежую запись в расписании. Подготовьте отдельное письмо на случай переноса. Начните его с того, что поменялось, и укажите прежнее время. Так человек узнает, к какому из нескольких писем относится поправка.

На картинке для соцсетей оставьте крупную дату, задачу и название фонда. Дайте в тексте публикации ссылку на расписание. Если места заканчиваются быстро, лучше предложить проверить их по ссылке, чем рисовать на обложке точное количество. А для печатного листа у двери добавьте дату его обновления и способ связаться с координатором.

В каждом варианте выберите подходящую версию знака. Для широкого письма пригодится полная, для маленького квадрата в ленте сокращённая, для вкладки с расписанием отдельный [фавикон](../favicon-v-poiske-i-nejrosetyah/). Храните эти файлы вместе с примерами размещения и подпишите, какой из них использовать на тёмной фотографии.

Попробуйте найти новое время смены через поиск. Если в ответе всё ещё стоит десять утра, сначала выясните, откуда взялась цифра. В [проверке сайта для поисковых систем и ИИ](../sajt-dlya-nejrosetej-geo/) разбираем, как отличить устаревшую страницу от устаревшей ссылки на неё.

## Почему изменение в библиотеке не дошло до сайта

Дизайнер обновил фон кнопки в общей библиотеке. На странице расписания кнопка по‑прежнему старая. Откройте макет страницы. Если образец в библиотеке поменялся, а на странице нет, проверьте, осталась ли у кнопки связь с исходным компонентом. Возможно, кто‑то когда‑то скопировал её как обычный рисунок.

Если макет правильный, откройте живую страницу и попросите разработчика показать, откуда она берёт цвет. В коде может стоять прежнее число. При ручном переносе значений из дизайна нужен отдельный шаг обновления. При автоматическом переносе проверьте, какая версия библиотеки использована на действующем сайте. Сам факт появления нового образца в редакторе ничего не говорит о выпуске страницы.

Наконец, откройте сайт на телефоне. Мобильная форма записи может собираться из другого шаблона. Нажмите кнопку и загляните в окно подтверждения. Если в нём остался старый цвет, внесите окно в список мест использования. При следующей правке команда будет знать, где искать забытый вариант.

:::tip Как проверить связь без риска для рабочих материалов
В копии проекта на время задайте главной кнопке заметный тестовый цвет. Откройте список смен, страницу отдельной смены и окно записи. Выпишите, где окраска не поменялась и где поменялась неожиданно. Верните рабочий цвет и сохраните список найденных зависимостей.
:::

## Как содержать небольшую систему в порядке

Назначьте человека, который принимает изменения в карточке. Для каждой правки запишите, почему она понадобилась, на каких примерах её проверили и кому нужно обновить шаблоны. Сохраните рядом прежнюю версию. Если новая подпись не помещается на телефоне, будет с чем сравнить результат.

В карточке библиотеки покажите и один случай, когда компонент использовать нельзя. Например, на сайте фонда собирают заявки на перевозку собаки в другой город. Здесь нет общего времени сбора, зато нужны маршрут, размер переноски и возможность выбрать участок дороги. Если просто вписать эти сведения в поле адреса обычной смены, часть условий потеряется. Оставьте для поездки отдельную форму. Общими у двух форм останутся кнопка, оформление полей и способ показать ошибку ввода.

Такое исключение помогает следующему дизайнеру решить, что заимствовать из готовой карточки. Он видит, где заканчивается задача волонтёрской смены, и может использовать отдельные элементы в другом порядке.

Первую проверку проведите на следующей реальной смене. Отдайте координатору расписание и попросите выпустить анонс без помощи дизайнера. Запишите, где пришлось спрашивать, какой файл взять, где править число мест и можно ли убрать картинку. По этим вопросам видно, какого примера не хватает в библиотеке.

Через несколько выпусков посмотрите, какие заготовки люди действительно повторяют. Если каждый раз вручную собирают схему проезда от метро, сделайте ещё один шаблон. Если открытку к годовщине рисуют раз в год и всякий раз по‑разному, оставьте её отдельной работой. Так даже [небольшая команда](../logotip-dlya-startapa/) сможет поддерживать систему без длинного списка ненужных вариантов.

Проверить [согласованность бренда](../soglasovannost-brenda/) теперь можно на исходной задаче. Сообщите, что последнего участника записали. На сайте должно появиться «Набор завершён», а в календаре записавшегося человека смена должна остаться. Если волонтёр открывает карточку и понимает, что в субботу его по‑прежнему ждут, команда решила ту самую задачу, ради которой взялась за систему.

---EN---

The volunteer shift is full. On the website the sign-up button has turned grey. The email still invites people to join. On social media a coordinator has crossed the date out by hand. Three people heard the same news and handled it three different ways. They've also managed to suggest the event is cancelled.

Let's build a **brand design system** for this team. It's a set of connected rules, files and reusable parts that people can use to make new materials. Start with one shift card. It will show us why colours need names, when a separate component is worth making and how a change to the original can leave the entire website untouched.

## How does a design system differ from a brand book?

Suppose a [charity](../logotip-dlya-nko/) spends weekends helping at an animal shelter. Every week a coordinator announces the next shift. Sometimes the team needs three more people to walk dogs. Sometimes it has enough people and needs those who signed up to confirm a new meeting time.

The guide for designers specifies a green for screens, shows the logo on photographs and gives examples of how staff speak to volunteers. A new coordinator can read all of it and still have to decide what to put in the space where the sign-up button used to be.

Give that person a ready-made card with fields for date, place and task. Let them choose a state called Full. The card now says the shift is going ahead, shows the time and offers other dates to new visitors. The coordinator can concentrate on whether the facts are right.

| What the team has | Question it answers | Example |
| --- | --- | --- |
| [Visual identity](../chto-takoe-firmennyj-stil/) | How will people recognise us? | Green mark and photographs from the shelter |
| [Brand book](../chto-takoe-brendbuk/) | Why do we look and sound this way? | Reasons for the palette and examples of messages |
| Design system | How do I make the next card using the same rules? | A reusable element with fields, states and instructions |

The design system has no way of knowing on its own that Saturday is full. Someone has to enter that information or connect the page to the booking records. Write down who can close registration and where the decision gets recorded. That's the first dependency to settle before drawing a button.

## Finding the first item for a shared library

Put a few recent announcements side by side. Open the booking page, the email, a social post and the printed notice at the shelter. Mark the pieces they have in common. Use a second colour for facts that disagree. A mismatch in arrival times is worth investigating even if the typography is immaculate.

Suppose the website gets the time from the schedule. The email author copies it from last week's message. The social editor asks in a group chat. The person at the shelter prints a screenshot on Friday morning. When the start moves an hour later on Friday afternoon, which of those four will change?

Choose a single schedule entry as the source for the date, time and address. Have the website read it directly where possible. Give the other editors a link to that exact entry and a way to hear about changes. Agree who calls the shelter to replace the printout when an update comes in late.

Now return to the four examples. “Saturday, starts at 10” appears in several places. The full description of what to bring appears in just one. That gives us a useful boundary. Make the time and status part of the shared card. Leave a longer equipment list for the shift details page.

## What is a token and why give one green three names?

In design, a **token** is a named value you can reuse. A designer can pick it from a library and a developer can refer to an equivalent name in the website styles. The useful part is what happens when two things that look the same today need to change independently.

Take an imaginary [palette for the charity](../kak-podobrat-cvetovuyu-palitru-brenda/). The main green is #14633E. It appears in the brand artwork, the background of the main button and the words “Places available”. The team decides the new button needs a different background. Should the logo and the availability message change at the same time?

Give each use a name that describes its job. All three can point to the same swatch for now.

| Name in the system | Job | Starting value |
| --- | --- | --- |
| `green-700` | Swatch in the palette | `#14633E` |
| `brand-primary` | Main brand colour | `green-700` |
| `action-primary` | Background of the main button | `green-700` |
| `status-open` | Text announcing open places | `green-700` |

To change the button, point `action-primary` at another approved colour. The other two references stay where they were. To revise the original green everywhere it still applies, change the swatch itself. Those two edits have very different consequences. Check the contrast of the button label against its new background in every state.

### When to stop inventing names

Think of a change that would require different behaviour. On a [dark background](../logotip-dlya-temnoj-temy/) the availability text may need to become much lighter while the logo sits on its own pale panel. Separate roles earn their place here. Two identical cards on consecutive Saturdays can share the same names.

Try the same approach with type. Agree on the style for the shift name, date and supporting details. If the team uses a [variable font](../variativnye-shrifty/), record the settings for those roles. A colleague should be able to set a new headline without trying to reconstruct a slider position from a screenshot.

## Turning rules into a component

Build a card for the next shift. Put the date and time at the top. Below that, give the task a clear name, then the meeting place and a short line about availability. Finish with the next useful action. Fill everything with actual details from one shift before deciding how much space to reserve.

Make that block a **component**, a reusable element with defined fields and variations. A coordinator creating next week's card should be able to change the shelter and task without moving the date, choosing a new green or redrawing the button. Put the different states next to one another.

![A shift card before and after a move from 10 to 11](/assets/blog/dizajn-sistema-brenda/example.webp "The first action is to sign up. The second is to confirm the new time. How would you label each button?")

| State | What to tell the reader | Action to offer |
| --- | --- | --- |
| Open | We need three more people | Sign up |
| Full | All places taken, shift going ahead | See other dates |
| Cancelled | Please stay home this Saturday | Choose another shift |
| Rescheduled | Start moved from 10 to 11 | Confirm the new time |

Compare the second and third rows. New visitors can't join either shift. Someone who's already signed up needs to leave home for one and stay home for the other. A disabled button in both places hides the most important difference. Keep the words visible when colour and interaction are unavailable.

Go through each row again as a registered volunteer. For a full shift, that person may want directions or a way to give up a place. A prospective volunteer wants another date. If the page knows who's signed in, use that information to choose the action. If it doesn't, label both routes clearly.

### Long text and missing fields

Replace “Riverside Shelter” with “Temporary Centre for the Care of Animals from the Northern District”. Try the narrowest phone layout. Does the address push the start time out of sight? Let the name wrap and check where an adjacent card begins. A tidy row of equal heights can come at the cost of the last word of the address.

Remove the photograph. Duplicate the card beside a version with a photograph. Check whether a blank gap survives or a line of white type disappears onto an empty white background. Use the same test for an optional note from the coordinator. An empty field should have a defined result.

Prepare examples with one, two and five places left. Make sure the sentence reads naturally in each case. Try another language with a longer date or different word order. The [localisation guide](../lokalizaciya-brenda/) covers ways to test names and labels that grow when the language changes.

## Where separate templates make sense

A website can show the current state when someone opens a card. An email that has already arrived may sit unchanged in an inbox for days. A social image can keep circulating long after a volunteer forwards it. Decide which facts each medium can safely carry and how a reader can reach the current schedule.

For the confirmation email, put the date and address in ordinary text people can copy. Include a link to the specific shift. If the time changes, send an update to the people affected and put both the old and new times near the beginning. An updated template won't edit yesterday's message.

For a social image, keep the date, task and charity name large. Put the live booking link in the accompanying text. Consider how the image will read after the last place goes. A promise that three places are still open can outlive the fact by several days.

Choose a version of the mark for each template. A wide email can accommodate the name. A small browser tab needs a simple shape. The guide to [favicons in search](../favicon-v-poiske-i-nejrosetyah/) explains where that small file comes from and how to check it separately from the page header.

Try looking up the new start time in search. If the answer still says ten, first find out where that number came from. The [guide to checking a site for search and AI answers](../sajt-dlya-nejrosetej-geo/) shows how to distinguish an outdated page from an outdated reference to it.

## Why didn't a library change reach the website?

The designer has changed the button background in the shared library. The old colour still appears on the schedule. Open a specific card in the working design and follow the button back to the original. It may be a detached copy, have a local override or still be waiting for an update to the library.

If the design is correct, open the live page and ask a developer to trace the colour the browser is using. Does the button refer to the action colour or to a fixed value copied months ago? Check whether the implementation has received the change. Publishing an update within a design tool can leave the website code exactly as it was.

Finally, open the site on a phone. The mobile form may come from a different template or a sign-up service with its own settings. Write that down beside the example. Next time the team changes the button, they'll know which second place to check.

:::tip Testing a connection without disturbing live materials
In a private working copy, briefly give the main button a conspicuous test colour. Open the listing, shift details and sign-up form. Record which buttons changed and which stayed put. Restore the original value before sharing the file. Repeat the test separately in a development copy of the site if you need to check the implementation.
:::

## Keeping a small system useful

Name the person who accepts changes to the card. For each change, keep a short reason, an example and a list of places to check. “Added a rescheduled state after two volunteers arrived at ten” tells the next designer why both times need to stay on screen.

Show one case where the component doesn't belong. The charity also takes applications to transport a dog to another town. There's no common meeting time. Volunteers need the route, carrier size and a way to choose one leg of the journey. Stuff those facts into the address field and some of the conditions will get lost. Give the journey its own form. The button, field styles and error messages can stay shared.

That exception helps the next designer decide what to borrow. They can see where the job of the shift card ends and use the smaller pieces in a different order.

Run the first trial on the next real shift. Give the coordinator the schedule and the library. Can they announce the date, close registration and notify the people who signed up without asking a designer to move anything? Watch for the moment they reach for a screenshot or type over a label by hand.

After a few rounds, check which templates people actually use. A small team can postpone the ones that have never left the example file. The [startup logo guide](../logotip-dlya-startapa/) applies a similar test to the first set of brand materials.

You can now check [brand consistency](../soglasovannost-brenda/) with a single question. Saturday is full. Can a volunteer looking at the card, the email or a shared announcement tell whether they should still come? If the answer is clear in all three places, your first component has done useful work.
