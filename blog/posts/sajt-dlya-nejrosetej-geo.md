---
title: Как подготовить сайт для нейросетей и проверить, откуда ИИ берёт ответ
title_en: How to prepare a site for AI search and trace an answer to its source
description: Проверяем GEO на одной странице. Как найти источник ошибки в ответе ИИ, проверить доступ роботов, сверить разметку и решить, нужен ли сайту llms.txt.
description_en: Audit one page for AI search. Find conflicting information, check crawler access and structured data, and decide whether an llms.txt file would help readers.
date: 2026-08-10
updated: 2026-12-27
slug: sajt-dlya-nejrosetej-geo
tags: SEO, Нейросети, GEO
tags_en: SEO, AI search, GEO
figure: example.webp 1440x810
---

Представьте, что у вашей мастерской спросили, можно ли забрать заказ в воскресенье. Ассистент уверенно ответил, что можно, и дал ссылку на ваш сайт. Вы открываете страницу и видите крупную надпись «По воскресеньям закрыто». С чего начать исправление?

Сохраните ответ целиком и откройте все ссылки под ним. Найдите фразу, на которую мог опереться ассистент. В нашем вымышленном примере на странице контактов указаны часы работы мастерской, в старой новости описана воскресная ярмарка, а на странице доставки осталась фраза «Самовывоз ежедневно». Исправлять в первую очередь придётся страницу доставки.

:::note Что называют GEO
GEO расшифровывается как Generative Engine Optimization. Так называют работу над видимостью сайта в ответах генеративных систем. Владелец сайта может сделать сведения доступными, точными и удобными для проверки. Выбор источников и формулировка ответа остаются за конкретным сервисом.
:::

## Как отделить ошибку на сайте от ошибки в пересказе

Начните с одного вопроса, который клиент действительно задавал сотруднику. Сохраните его формулировку, дату проверки, язык и регион. Запишите название сервиса и отметьте, был ли включён поиск в интернете. Ответ в длинном диалоге может зависеть от того, какой город или филиал обсуждали выше. Сохраните эту часть контекста отдельно, удалив личные данные.

Рядом напишите правильный ответ в пределах одного абзаца. Укажите источник, по которому сотрудник может его проверить. У нашей мастерской два адреса. Заказы выдают на Лесной со вторника по субботу. На Речной по воскресеньям проходят занятия, готовые заказы туда вообще не привозят. Теперь есть с чем сравнивать каждое утверждение.

![Недельное расписание выдачи заказов и занятий](/assets/blog/sajt-dlya-nejrosetej-geo/example.webp "Дни идут с понедельника. Воскресная отметка относится к занятиям. Получить посылку можно со вторника по субботу.")

| Что видит проверяющий | Что проверить следующим |
| --- | --- |
| Ассистент цитирует старое расписание | Дата события и ссылка на действующие часы работы |
| Ассистент путает два филиала | Есть ли адрес рядом с каждым расписанием |
| Ссылка ведёт на главную | Можно ли открыть расписание отдельной ссылкой |
| Источник указан верно, день перепутан | Какое предложение стоит рядом с названием дня |
| Источников в ответе нет | Воспроизводится ли ошибка в режиме с поиском |

Последняя строка особенно важна. По ответу без ссылок трудно установить, видел ли сервис вашу страницу. Даже при наличии ссылки нельзя уверенно приписать ей весь абзац. Сравните с источником каждую часть фразы. Адрес может совпадать, часы работы относиться к другому месту, а про выдачу в документе вообще ничего нет.

## Как найти противоречие, которое пропустил редактор

Выгрузите список страниц, где встречается название услуги. Для маленького сайта хватит поиска по текстам в системе управления. Поищите варианты «забрать», «получить», «самовывоз», «пункт выдачи». Отдельно пройдитесь по названиям улиц. Так вы захватите старую заметку о переезде, в которой услуга названа иначе.

Откройте найденные страницы на узком экране. На компьютере два столбца с часами стоят под крупными названиями филиалов. На телефоне при неудачном порядке блоков сначала идут оба адреса, затем оба расписания. Попробуйте скопировать текст в пустой документ. Можно ли понять, какое время к чему относится, если исчезли рамки и цветные метки?

Перепишем проблемный фрагмент. Вместо общего заголовка «Наш график» и двух плашек с днями недели поставим заголовок «Где забрать готовый заказ». Под ним напишем «Заказы выдаём на Лесной, 8, со вторника по субботу с 10 до 18 часов. В воскресенье и понедельник выдача закрыта». Второй адрес получит свой заголовок «Где проходят занятия».

Теперь разберёмся с новостью о ярмарке. В ней есть фотографии, отзывы и ссылка на программу, поэтому у читателя есть повод туда вернуться. Сохраним заметку, добавим год события в заголовок и поставим в начале ссылку на текущие условия выдачи. Проблема возникла из‑за слова «воскресенье» без даты. Удаление всей истории ради одного слова лишило бы читателя полезного материала.

:::tip Проверьте ответ в отрыве от страницы
Отправьте коллеге один абзац без заголовка и попросите сказать, куда и когда он поедет за заказом. Если ему понадобится соседний абзац, перенесите в первый ключевое уточнение. Для расписания это адрес, для цены может понадобиться единица расчёта.
:::

## Что проверить, если правильной страницы вообще нет среди источников

У обычного поиска и ответов с поиском есть общая техническая часть. В [руководстве по генеративным функциям](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) компания [Google](../../logos/search/google/) объясняет, что использует свой поисковый индекс. Поэтому проверьте, как поисковик видит нужный адрес. Присутствие страницы в индексе ещё не гарантирует показ по вашему запросу.

Откройте точную ссылку в новом окне без авторизации. На сайте с выбором города вы можете видеть расписание из сохранённых настроек. У другого посетителя по той же ссылке откроется предложение выбрать район. Дайте каждому филиалу постоянный адрес страницы и свяжите его с общим разделом контактов обычной текстовой ссылкой.

Дальше посмотрите, какой ответ возвращает сервер. Если ссылка ведёт через перенаправление на общий список филиалов, проверьте конечный адрес. При успешном ответе с кодом 200 прочитайте и содержимое. Иногда сервер с таким кодом отдаёт заглушку, которая предлагает принять условия или войти в кабинет.

Сравните исходный HTML с тем, что появляется после загрузки страницы. Расписание может приходить отдельным запросом только после нажатия кнопки. Для публичных часов выдачи удобно поместить основной текст сразу в документ. Кнопку оставьте для подробного календаря или выбора свободного времени. Проверьте результат инструментом проверки URL в панели поисковой системы, если у вас есть доступ.

Посмотрите правила обхода в `robots.txt`, директивы в HTML и заголовок ответа `X-Robots-Tag`. Они решают разные задачи. Например, поисковый робот должен суметь загрузить страницу, чтобы увидеть на ней `noindex`. Если раздел закрыт для обхода, одной проверки исходного кода будет мало. Подробности и примеры есть в [документации по директивам индексации](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).

:::warning Разрешения зависят от сервиса
В [описании поисковых роботов](https://developers.openai.com/api/docs/bots) для поиска предусмотрен `OAI-SearchBot`, для обучения моделей указан `GPTBot`. Владелец может задать разные правила. Перед изменением выясните назначение каждой директивы. Личные кабинеты и закрытые документы защищайте проверкой прав доступа на сервере.
:::

Бывает, что сайт открывается у редактора и при этом отдаёт роботу страницу проверки посетителя. Попросите администратора сопоставить время обхода с журналом ответов сервера и защитного сервиса. Для обсуждения достаточно адреса публичной страницы, времени и кода ответа. Уберите из примеров персональные данные и параметры частных заказов.

## Какие сведения стоит размечать

После исправления текста найдите на странице блоки структурированных данных. Разметка со словарём [Schema.org](https://schema.org/LocalBusiness) позволяет явно указать, к какой организации относятся адрес и часы работы. Выберите один филиал и прочитайте его запись целиком. В нашей мастерской ошибка могла появиться, когда разработчик скопировал карточку Лесной для Речной и поменял только видимое название.

Заполните небольшую таблицу сверки. В первой колонке поставьте поле из системы управления, во второй его значение на странице, в третьей значение в разметке. Начните с названия, адреса и часов. Если два поля получают расписание из разных мест, договоритесь с разработчиком, откуда брать актуальное значение при следующем изменении.

Есть тонкость с видами деятельности. Мастерская может быть открыта до восьми вечера, хотя сотрудник выдачи уходит в шесть. Если вы просто скопируете часы выдачи в общие часы работы организации, посетители вечерних занятий получат неверную информацию. Сохраните различие в видимом тексте и размечайте только те сведения, которые точно соответствуют выбранному полю.

Для повторяющихся вопросов пригодится раздел с ответами. Если вопрос один, поставьте ответ рядом с кнопкой заказа. Делать копию всех условий в конце каждой страницы рискованно. При следующем изменении у редактора появится ещё несколько мест, где можно забыть прежнее расписание.

## Кто заметит устаревшие сведения после праздников

Предположим, мастерская решила открыть выдачу в последнее воскресенье декабря. Менеджер уже написал об этом в рассылке. Если редактор заменит на сайте слово «суббота» на «воскресенье», со следующей недели обещание окажется ложным. Оставьте основной график на месте и добавьте рядом исключение с полной датой и временем. Повторите в нём адрес.

Решите заранее, что произойдёт с сообщением в понедельник. На странице контактов временное объявление можно снять по расписанию. В архиве новостей останется датированный текст. Для рассылки подготовьте ссылку на актуальный график. Даже если человек откроет письмо через месяц, он сможет сверить часы перед поездкой.

Заодно осмотрите перевод страницы. У русского текста и его английской версии нередко разные редакторы. Попросите одного из них пройти путь иностранного посетителя от выбора языка до адреса самовывоза. Если переключатель языка возвращает его на главную, сохраните прямую ссылку на переведённую страницу в задании разработчику. Вопросы о том, что менять для другого рынка, разобраны в статье про [локализацию бренда](../lokalizaciya-brenda/).

В конце составьте короткую памятку для дежурного менеджера. В ней достаточно указать, кто утверждает исключение, в каком поле меняется дата и на каких страницах нужно проверить результат. Добавьте пример с декабрьским воскресеньем. Через год коллега увидит, почему нельзя просто менять день закрытия в общей карточке филиала.

## Когда пригодится файл llms.txt

В отличие от расписания, справочник для разработчиков может содержать сотни страниц с похожими заголовками. Человеку, который подключает каталог к приложению, пригодится короткий указатель. В [предложении о формате llms.txt](https://llmstxt.org/) авторы описывают текстовый документ с заголовком, кратким пояснением и ссылками на материалы в формате Markdown.

Посмотрите, как устроен [указатель Trace Logos](https://trace-logos.ru/llms.txt). Для вопроса об истории знака читателя можно направить на страницу в [каталоге](../../logos/). Для программной загрузки нужны другие сведения. В указателе перечислены адреса файлов с данными и объяснено, какие поля искать. Например, наличие формата в списке `formats` и наличие прямой ссылки `pngUrl` отвечают на разные вопросы.

Представьте, что вы описываете подобную выгрузку. Откройте одну запись с вектором и одну с растровым оригиналом. Попробуйте получить файл, пользуясь только указателем. Если читателю приходится угадывать расширение или собирать ссылку по названию бренда, добавьте объяснение про поле с адресом. Так можно проверить пользу документа ещё до появления первых обращений к нему.

Для мастерской с двумя филиалами такой указатель вряд ли окупит время редактора. В руководстве [Google](../../logos/search/google/) прямо сказано, что для генеративных функций поиска специальные файлы вроде `llms.txt` и особая разметка не требуются. Файл не управляет доступом роботов. Если вы решите его вести, назначьте человека, который проверит ссылки при переезде документации.

## Как понять, помогли ли изменения

Составьте небольшой набор вопросов до редактирования. В нашем примере нужны три разных намерения. Один человек спрашивает, где получить заказ в выходные. Второй хочет прийти на занятие в воскресенье. Третий знает адрес на Речной и спрашивает, выдадут ли там его покупку. Для каждого сохраните ожидаемый ответ и страницу, где это можно проверить.

После исправления откройте страницы из новой сессии и убедитесь, что все три ответа можно найти на сайте. Запишите дату правки и отдельно дату, когда поисковик в следующий раз увидел обновлённый документ, если такая информация доступна. Старый снимок страницы и свежая версия могут некоторое время расходиться.

Повторите вопросы в отдельных диалогах при тех же настройках языка и региона. Для каждой попытки запишите, упомянул ли сервис мастерскую, дал ли ссылку на нужную страницу и верно ли назвал условие выдачи. Это три разных результата. Ответ с верными часами и ссылкой на старую ярмарку всё ещё неудобен человеку, который хочет проверить адрес.

Оцените, узнаёт ли человек вашу ссылку среди других. Короткое название филиала в заголовке поможет выбрать нужную страницу. Если интерфейс показывает [фавикон](../favicon-v-poiske-i-nejrosetyah/), проверьте, как выглядит маленькая иконка рядом с названием. Убедитесь, что на сайте и в справочниках одинаково написано имя организации. Подробнее об этом в материале про [согласованность бренда](../soglasovannost-brenda/).

Одна удачная попытка мало скажет о дальнейших ответах. Если завтра ассистент снова ошибётся, но каждый указанный им источник уже верен, сохраните конкретный пример для обратной связи сервису. Не переписывайте заодно все страницы. Сначала посмотрите, какой факт сервис добавил от себя и можно ли подтвердить его хотя бы одной из приведённых ссылок.

Сохраните исходный вопрос дословно. «Можно забрать в воскресенье?» и «Когда откроется пункт на Речной в воскресенье?» задают разные условия. Если в начале проверки вы указали филиал, повторите его и в конце. Иначе легко принять подсказку в самом вопросе за результат правки сайта.

Для самой мастерской полезен ещё один показатель. Попросите сотрудников некоторое время отмечать обращения людей, которые приехали за закрытой дверью. Записывайте, откуда человек узнал расписание, если он сам об этом рассказал. Иногда следующая полезная правка ждёт вас на старой фотографии вывески в справочнике. Журнал вопросов подскажет, где её искать.

---EN---

Suppose someone asks whether they can collect an order from your workshop on Sunday. An assistant confidently says yes and links to your site. You open the page and see "Closed Sundays" in large letters. Where do you start fixing the problem?

Save the full answer and open every link beneath it. Look for a phrase the assistant might have relied on. In our fictional example, the contact page lists workshop hours, an old news item describes a Sunday fair and the delivery page still says "Pickup available daily." The delivery page needs attention first.

:::note What GEO means
GEO stands for Generative Engine Optimization. It refers to work on a site's visibility in answers from generative systems. Site owners can make information accessible, accurate and easy to check. Each service still chooses its sources and how to phrase its answer.
:::

## How to distinguish a website error from a mistake in the summary

Start with one question a customer actually asked a staff member. Save the wording, test date, language and region. Record the service name and whether web search was on. An answer in a long conversation can depend on which city or branch came up earlier. Save that part of the context separately after removing personal details.

Write the correct answer alongside it in a single paragraph. Identify the source an employee can use to check it. Our workshop has two locations. Customers collect orders on Lesnaya Street from Tuesday through Saturday. The Rechnaya Street branch holds Sunday classes and never receives finished orders. Now we have something to check each claim against.

![Weekly timetable for pickups and classes](/assets/blog/sajt-dlya-nejrosetej-geo/example.webp "The week starts on Monday. The Sunday tick belongs to classes. Pickup runs Tuesday through Saturday.")

| What the reviewer sees | What to check next |
| --- | --- |
| The assistant quotes an old schedule | The event date and a link to current hours |
| The assistant confuses two branches | Whether each schedule has an address beside it |
| The link goes to the homepage | Whether the schedule has its own URL |
| The right source is cited with the wrong day | The sentence next to the day of the week |
| The answer gives no sources | Whether the error recurs with web search enabled |

That last row is especially important. Without links it's difficult to establish whether the service saw your page. Even when there's a link, you can't confidently attribute a whole paragraph to it. Check each part of the sentence against the source. The address might match, the hours might belong to another location and the document may say nothing about pickup.

## How to find a contradiction an editor missed

Collect a list of pages mentioning the service. For a small site, a text search in the content management system will do. Try variations such as "collect," "pick up," "store pickup" and "collection point." Search separately for the street names. That can catch an old announcement about a move that used a different name for the service.

Open the pages on a narrow screen. On a computer, two columns of hours might sit under large branch names. On a phone, a poor arrangement of blocks can show both addresses first and both schedules afterward. Copy the text into an empty document. Once borders and colored labels disappear, can you still match each set of hours to its location?

Let's rewrite the part causing trouble. Replace the general heading "Our hours" and two panels listing weekdays with "Where to collect your order." Under it write "Collect orders at 8 Lesnaya Street, Tuesday through Saturday from 10 a.m. to 6 p.m. The pickup desk is closed on Sundays and Mondays." Give the second address its own heading, "Where classes take place."

Now consider the old news story about the fair. It contains photographs, reviews and a link to the program, so readers have a reason to return. Keep the story, add the event year to the heading and link to current pickup arrangements at the top. The problem came from the word "Sunday" without a date. Deleting the entire story over one word would cost readers useful material.

:::tip Test the answer away from the page
Send a colleague one paragraph without the heading and ask where and when they'd go to collect an order. If they need a neighboring paragraph, move the crucial detail into the first one. For a schedule that's the address. For a price it might be the unit you're charging for.
:::

## What to check if the right page never appears among the sources

Traditional search and answers based on web search share some technical requirements. In its [guide to generative search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google](../../logos/search/google/) explains that it uses its search index. Check how the search engine sees the URL you need. Being in the index still leaves open whether the page will appear for your query.

Open the exact link in a new window while signed out. On a site with a city selector, saved preferences might bring up your local schedule. Another visitor following the same link might be asked to choose a district. Give each branch a permanent page address and connect it to the main contact section with an ordinary text link.

Next, inspect the server response. If the link redirects to a general list of locations, check the final address. Even with a successful 200 response, read the contents. Sometimes a server returns that status with a placeholder asking visitors to accept terms or sign in.

Compare the original HTML with what appears after the page loads. The schedule might arrive in a separate request triggered only by a button click. For public pickup hours, put the essential text directly in the document. Keep the button for a detailed calendar or a choice of available times. Check the result with the search engine's URL inspection tool if you have access.

Look at crawl rules in `robots.txt`, directives in HTML and the `X-Robots-Tag` response header. They serve different purposes. For example, a crawler has to fetch a page to see a `noindex` directive on it. If crawling is blocked for the section, inspecting the source alone won't tell you enough. The [indexing directives documentation](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) has details and examples.

:::warning Permissions vary by service
The [crawler documentation](https://developers.openai.com/api/docs/bots) identifies `OAI-SearchBot` for search and `GPTBot` for model training. The owner can set different rules. Find out what each directive does before changing it. Protect private accounts and restricted documents with server-side access checks.
:::

A site can open normally for its editor while serving a visitor verification page to a crawler. Ask the administrator to compare the crawl time with response logs from the server and protection service. The public page URL, time and status code are enough for the discussion. Remove personal data and private order parameters from examples.

## Which details to include in structured data

After correcting the copy, locate the structured data blocks on the page. Using the [Schema.org](https://schema.org/LocalBusiness) vocabulary, you can explicitly associate an address and opening hours with an organization. Pick one branch and read its entire entry. At our workshop, the mistake might date back to a developer copying the Lesnaya listing for Rechnaya and changing only the visible name.

Make a small comparison table. Put the content management field in the first column, its visible value in the second and the value in the markup in the third. Start with name, address and hours. If two fields pull schedules from different places, agree with the developer on which source to use next time the schedule changes.

Different activities introduce a subtlety. The workshop might stay open until eight while the person staffing pickup leaves at six. Simply copying pickup hours into the organization's general opening hours would mislead people attending evening classes. Keep the distinction in visible copy and mark up only information that fits the field you've chosen.

An FAQ section can help with recurring questions. For a single question, put the answer beside the order button. Duplicating every condition at the bottom of every page adds risk. The next time something changes, editors will have several more opportunities to leave the old schedule in place.

## Who will notice outdated information after the holidays?

Suppose the workshop decides to open the pickup desk on the last Sunday in December. The manager has already announced it in a newsletter. If the editor changes "Saturday" to "Sunday" on the website, that promise will be wrong the following week. Keep the usual schedule in place and add an exception with the full date and time beside it. Repeat the address in the notice.

Decide in advance what happens to the message on Monday. You can schedule the temporary notice to come down on the contact page. A dated story can stay in the news archive. Include a link to current hours in the newsletter. Even someone who opens the email a month later can check before setting out.

Inspect the translated page too. The Russian and English versions often have different editors. Ask one of them to follow a foreign visitor's route from choosing a language to finding the pickup address. If the language switcher returns them to the homepage, include a direct link to the translated page in the developer's task. Our guide to [brand localization](../lokalizaciya-brenda/) covers what to change for another market.

Finally, write a short note for the manager on duty. Identify who approves an exception, which field holds the date and which pages to check afterward. Include the December Sunday example. A year from now a colleague will see why changing the closing day on the general branch listing would cause problems.

## When an llms.txt file can help

A developer reference can have hundreds of pages with similar titles. Someone connecting a catalog to an application could use a short index. In the [llms.txt format proposal](https://llmstxt.org/), the authors describe a text document with a heading, a short explanation and links to materials using Markdown.

See how the [Trace Logos index](https://trace-logos.ru/llms.txt) works. For a question about a mark's history, you can send someone to its [catalog](../../logos/) page. Downloading files programmatically takes different information. The index lists data file URLs and explains which fields to look for. For instance, finding a format in the `formats` list and finding a direct `pngUrl` link answer different questions.

Imagine documenting a similar export. Open one entry with a vector and one with a raster original. Try getting a file using only the index. If readers have to guess an extension or construct a link from a brand name, explain the address field. You can test the document's usefulness before anyone asks for help.

For a workshop with two branches, an index like this is unlikely to repay the editor's time. The [Google](../../logos/search/google/) guide explicitly says that generative search features require no special files such as `llms.txt` or custom markup. The file doesn't control crawler access. If you decide to maintain one, assign someone to check its links when documentation moves.

## How to tell whether the changes helped

Prepare a small set of questions before editing. Our example needs three distinct intentions. One person asks where to collect an order on the weekend. Another wants to attend a Sunday class. A third knows the Rechnaya address and asks whether they can get their purchase there. Save the expected answer and a page where someone can verify it for each question.

After making the changes, open the pages in a new session and check that all three answers are available on the site. Record the edit date and, separately, the next time the search engine saw the updated document if that information is available. An older snapshot and the live version can differ for a while.

Repeat the questions in separate conversations with the same language and region settings. For each attempt, record whether the service mentioned the workshop, linked to the right page and stated the pickup condition accurately. Those are three separate outcomes. An answer with the right hours and a link to the old fair still makes life difficult for someone checking the address.

Assess separately whether people can recognize your link among others. A short branch name in the page title helps them choose. If the interface shows a [favicon](../favicon-v-poiske-i-nejrosetyah/), check the tiny icon beside the name. Make sure the organization spells its name consistently on the site and in directories. Our article on [brand consistency](../soglasovannost-brenda/) goes into more detail.

One successful attempt tells you little about future answers. If the assistant makes another mistake tomorrow and all its cited sources are already accurate, save the specific example for feedback to the service. Hold off on rewriting every page. First identify what fact the service added and whether any cited link supports it.

Keep the exact wording. "Can I collect it on Sunday?" and "When does the River Street branch open on Sunday?" give the assistant different clues. Repeat the branch name if you used it in the first test. Otherwise your new prompt could explain the improvement.

The workshop has another useful measure. For a while, ask staff to record reports from customers who arrived to find a locked door. If someone volunteers where they found the hours, note that too. Sometimes the next useful correction is waiting in an old photograph of a sign in a directory listing. The question log will tell you where to look.
