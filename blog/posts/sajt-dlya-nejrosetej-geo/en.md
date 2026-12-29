---
title: How to prepare a site for AI search and trace an answer to its source
description: Audit one page for AI search. Find conflicting information, check crawler access and structured data, and decide whether an llms.txt file would help readers.
tags: SEO, AI search, GEO
---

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
