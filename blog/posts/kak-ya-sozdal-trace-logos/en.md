---
title: How I built Trace Logos and reached 29,788 organic visits in a month
description: From 84 icons for my own layouts to 2,161 logos. I share my search reports, the pages people found, a bug in my SVG export and how I counted downloads.
tags: Case study, Development, SEO
---

In July 2026, [Trace Logos](../../logos/design/tracelogos/) received 2,562 visits from search engines. By November that figure had reached 29,788. My most popular page in [Google](../../logos/search/google/) web search that month was the [English page for the Claude logo](/en/logos/ai/claude/). The query report showed people looking for the icon in a specific format, ICO. When I started collecting icons for my own designs, all I wanted was a button to copy an SVG.

I'm [Rafael Mansurov](/rafael-mansurov/). I design and develop websites for businesses. On this project I collected the artwork, wrote the code, built the design tools and worked on organic search. Here's how I figured out what people came to the site to do and how I used that information.

:::widget catalog-stats
:::

## I kept looking for the same logos

When I design a checkout page, I need payment logos. A contact section needs messaging icons. A row of partners usually calls for a full logo including the company name. Sometimes all I get from a partner is a URL. I have to visit the site, track down a suitable image and check how it looks against the background of my design.

I got tired of searching the web for logos I knew I'd already used. I started a private catalog and put it on a domain so I could get to it from a single link. Then I opened it up to everyone.

The [first version I saved on May 19, 2026](https://github.com/arturablyazov5-glitch/trace-logos/blob/9158fc1ca72ab9ef9880151170f6d756d1ef6f60/logos.json) contained 84 icons in 13 categories. The first entry, [Telegram](../../logos/social/telegram/), already had search aliases including “телеграм”, “телега”, “тг” and “tg”. I wanted the first word that came to mind to work.

![Search field and icons from my original collection](/assets/blog/trace-logos-case/archive.png "This archive uses the icons and search terms I saved on May 19, 2026. I built this interface later.")

In the [archived collection](/rafael-mansurov/collection-2026-05-19.json), the Russian nickname “телега” appears alongside the layer name `Icon/Social/Telegram`. With dozens of tiny icons in a [Figma](../../logos/design/figma/) file, a descriptive name makes the right layer much easier to find.

## One logo can have several versions

A square icon fits a contact button. That same icon can look out of place next to several wide wordmarks in a row of partners. I wanted to compare both versions and choose the one that worked in the layout.

I gave each brand a single page and added variants to it. You can compare proportions, choose a symbol or a full logo, change the color and take the file. If I add another version, it lives at the same address.

:::widget logo-full
social/telegram
travel/aviasales
:::

Even counting the logos took some thought. My list included entries for assets I still planned to add. On [May 20 I fixed the counter](https://github.com/arturablyazov5-glitch/trace-logos/commit/7c485dfee65) to count available items. The [May 31 catalog](https://github.com/arturablyazov5-glitch/trace-logos/blob/5a811f14a514ef2ba98b9043c150f00dd8b86829/logos.json) contained 440 records. Only 288 were ready to download.

I split the data into categories. Each record holds a name, alternative spellings, a file path and a source URL when I have one. I use these records for the website and the [public catalog for developers](/logos.json). When a logo changes, I update the record and the artwork. The next build carries that change through the site.

![The catalog grew from 84 icons on May 19 to 2,161 logos on December 25, 2026](/assets/blog/trace-logos-case/catalog-en.svg "Catalog snapshots from 2026. Between November 10 and November 25, the number of available logos grew from 819 to 1,507.")

The biggest jump came when I [added 688 logos on November 25](https://github.com/arturablyazov5-glitch/trace-logos/blob/2c2b68f4503c411e17a5def3f6b76779cd621d01/logos.json). Counting files would have included color variants and previews. I used [catalog snapshots](/assets/blog/trace-logos-case/catalog.csv) and the [December 25 MCP response](/assets/blog/trace-logos-case/mcp-catalog.json) instead. The server reported 2,161 logos and 1,918 [emoji](../../emoji/). The chart covers logos only.

## Why I gave each logo a page

My nickname search worked once I was in the catalog. Someone using a search engine had already entered a query before reaching my site. Sending that person to the homepage would make them type it again.

On [May 27 I added logo and category pages](https://github.com/arturablyazov5-glitch/trace-logos/commit/bcf2516c2bec33bce2f3c956e3569805968fb523). The [messenger's own page](../../logos/social/telegram/) shows the logo, variants and export controls in one place. A designer can send the link straight to a colleague who needs the asset.

Someone designing a checkout might want a [set of payment logos](../../collections/payment-systems/) instead. A designer troubleshooting an unexpected change in size might need [instructions for pasting a vector](../kak-vstavit-logotip-v-figma/). I linked individual pages, collections and guides so people could move between them as they worked.

### What a crawler sees

I generate HTML for each address at build time. The server response already includes the title, description, heading and file links. You can check the page source with JavaScript disabled.

Each language version has its own `canonical` URL, with `hreflang` links connecting translations. I describe the image in structured data and list logo pages and images in the [sitemap](/sitemap.xml). My build checks for duplicate URLs, missing headings and broken file references.

I also check what search engines report. [Google Search Console](../../logos/search/google/) flagged pages as “Discovered – currently not indexed”. The search engine knew about those URLs but hadn't added them to the index. On October 12 I received confirmation that 1,892 pages had passed validation for this issue.

![Validation notice covering 1,892 pages on trace-logos.ru](/assets/blog/trace-logos-case/indexing.png "Part of the October 12, 2026 Search Console email. This count refers to a specific validation check. The total number of indexed pages varies.")

## How organic traffic grew

I added [Yandex Metrica](../../logos/ads/yandexmetrika/) on [June 12, 2026](https://github.com/arturablyazov5-glitch/trace-logos/commit/ffc464cf6fa). I compared five complete months, July 1 through November 30. The site received 118,194 visits during that period, including **90,921 from organic search**.

![Monthly visits from search engines, July through November 2026](/assets/blog/trace-logos-case/organic-en.svg "Metrica recorded 11.6 times as many organic visits in November as in July. June and December are partial months.")

| Month | All search engines | Yandex | Google |
| --- | --- | --- | --- |
| July | 2,562 | 2,409 | 142 |
| August | 11,980 | 11,254 | 694 |
| September | 21,190 | 17,469 | 3,597 |
| October | 25,401 | 21,473 | 3,661 |
| November | 29,788 | 24,167 | 5,231 |

The first numeric column includes other engines, which accounted for 390 visits in November. The 29,788 visits that month came from 25,843 visitors. I used last-click attribution, Moscow time and bot filtering. The [five-month CSV](/assets/blog/trace-logos-case/organic.csv) lists visits and visitors separately.

October caught my attention. Total visits fell from 33,695 in September to 30,772 in October. Direct visits fell from 10,666 to 2,996. Yet organic visits increased by 4,211. [Yandex](../../logos/search/yandex/) alone accounted for 4,004 of those additional visits. Looking at total traffic alone, I could easily have missed the growth in search.

### Where people landed

I looked at [all organic landing pages](/assets/blog/trace-logos-case/entries.csv) over the 28 days from November 27 through December 24, 2026. Of 29,945 visits from search engines, **21,994 visits, or 73.4%, started on an individual logo page**. Just 173 began on a homepage.

![Logo pages received 21,994 search entrances, articles 4,087, collections 962, other pages 2,729 and homepages 173](/assets/blog/trace-logos-case/entries-en.svg "Landing pages in Metrica. Other pages include tools, emoji and catalog sections. Percentages are rounded.")

I grouped paths by page type across languages. The Russian [Max logo page](https://trace-logos.ru/logos/social/max/) alone received 1,623 entrances. Another 1,024 visits started on my [custom emoji guide](https://trace-logos.ru/blog/kak-sdelat-svoi-emodzi-v-telegram/), 521 on the [messaging collection](https://trace-logos.ru/collections/messengers-social/) and 475 on the [watermark tool](https://trace-logos.ru/tools/watermark/).

![Organic landing pages in Yandex Metrica for November 27 through December 24, 2026](/assets/blog/trace-logos-case/metrika-organic-entry-pages.png "The table below the chart shows 29,945 organic visits. The 37,318 visits at the top include all sources over those 28 days. Grouping URLs by path brings the Max page from 1,622 visits to 1,623.")

Now I open an individual page in a fresh tab when I test the site. Someone landing here may never have seen the homepage. Can they tell how to select a variant and copy it into their design on the first try?

## Why two reports pointed in different directions

Search engines count clicks on results. My analytics tool measures visits. For example, in November [Metrica](../../logos/ads/yandexmetrika/) attributed 5,231 visits to [Google](../../logos/search/google/), while the search engine reported 5,655 web clicks.

The gap was wider for [Yandex](../../logos/search/yandex/). Its [Webmaster report](/assets/blog/trace-logos-case/yandex.csv) recorded 759,262 impressions and 35,809 clicks in November. My site analytics attributed 24,167 visits to that search engine for the same month. I use a single analytics tool to measure visits and each engine's own reports to explore queries and pages.

![Daily search clicks in Yandex Webmaster](/assets/blog/trace-logos-case/webmaster-search-clicks.png "Yandex Webmaster recorded 117,809 clicks over the full reporting period, May 19 through December 22, 2026. The first impressions appeared on June 11.")

### Which queries brought people from Google

I compared four complete months from August through November 2026 using Search Console dates in Pacific time. October web clicks fell 3.6% from September. In November clicks rose 38.4% from October.

![August 759 clicks, September 4,237, October 4,085 and November 5,655](/assets/blog/trace-logos-case/search-en.svg "Monthly sums of daily Search Console data. One person can click multiple times.")

| Month in 2026 | Impressions | Clicks | Clicks per 100 impressions |
| --- | --- | --- | --- |
| [August](/assets/blog/trace-logos-case/aug.png) | 55,829 | 759 | 1.36 |
| [September](/assets/blog/trace-logos-case/sep.png) | 354,184 | 4,237 | 1.20 |
| [October](/assets/blog/trace-logos-case/oct.png) | 286,151 | 4,085 | 1.43 |
| [November](/assets/blog/trace-logos-case/nov.png) | 352,798 | 5,655 | 1.60 |

The links in the table open excerpts from the monthly emails. September's email shows about 4,450 clicks. The [daily export](/assets/blog/trace-logos-case/search-daily.csv) for the same month adds up to 4,237. I couldn't establish why the figures differed, so I used the daily export throughout the [monthly comparison](/assets/blog/trace-logos-case/search.csv). The following examples of pages and queries come from the emails.

Two collections led the [August report](/assets/blog/trace-logos-case/aug-pages.png). Marketplace logos received 28 clicks and Russian bank logos received 26. Both pages serve the need I had when I started collecting icons. You can pick up several logos for one section of a site in a single visit.

In [September](/assets/blog/trace-logos-case/sep-pages.png), my [guide to symbols and emoji for usernames](https://trace-logos.ru/blog/simvoly-i-emodzi-dlya-nika/) led with 417 clicks. In [October](/assets/blog/trace-logos-case/oct-pages.png) that fell to 226. Meanwhile the English [Claude page](/en/logos/ai/claude/) gained 85 clicks to reach 132.

In [November](/assets/blog/trace-logos-case/nov-pages.png) that page received 313 clicks. The Russian [Max page](https://trace-logos.ru/logos/social/max/) received 125. Among the [November queries](/assets/blog/trace-logos-case/nov-queries.png), I spotted `claude icon ico` and `claude ico file`, with 25 and 20 clicks respectively.

Those queries gave me a useful interface test. If people specify a format in their search, they should be able to see right away whether I offer it. I check how easily I can spot the export option beside the preview. Neither report tells me which of those visitors actually downloaded an ICO file.

![Google Search Console performance chart showing web clicks and impressions](/assets/blog/trace-logos-case/gsc-performance.png "Web search from May 19 to December 23, 2026, Pacific time. The report shows clicks, impressions, click-through rate and average position.")

The [daily data](/assets/blog/trace-logos-case/search-history.csv) adds up to 22,312 clicks and 1,528,659 impressions over this period. The first available row is June 9. There are no earlier rows in the export.

In December I received a [notice of 7,000 clicks in 28 days](/assets/blog/trace-logos-case/december.png), dated December 18, 2026. That window overlaps November, so I kept it out of the monthly chart.

### A photo tool nearly caught up with my most popular logo

I also compared [two consecutive 28-day periods](/assets/blog/trace-logos-case/web-28d.csv). The site received 4,741 web clicks from October 29 to November 25, 2026 and 8,679 from November 26 to December 23. The watermark removal page surprised me. It went from 2 clicks to 442. Over the same periods, the English [Claude page](/en/logos/ai/claude/) went from 264 to 472.

That comparison helps me decide what to build next. People who already have an image may need help editing it.

## Why the same SVG behaved differently in a design

In June I had two buttons labeled “Copy SVG”. In the catalog I prepared the vector for pasting into [Figma](../../logos/design/figma/). The button on the individual page handled the file differently.

The [June 9 fix](https://github.com/arturablyazov5-glitch/trace-logos/commit/4a7e6c98181ff94785931c2fd4826b931b2b9771) shows how I added a layer name and set the dimensions. I used 32 × 32 pixels for a square icon. For a wide logo I set the height to 24 pixels and calculated the width from the original aspect ratio. Forcing a wordmark into a square would distort it before the designer even pasted it.

Another problem involved spaces in image filenames. On [October 10 I fixed URL encoding](https://github.com/arturablyazov5-glitch/trace-logos/commit/763e7d61853eed92c4031392143d0dfcce800a12) in the sitemap, structured data and embed code. You can easily miss a problem like that if you only look at the preview on the page.

## How I brought the catalog into design tools and chat

Copying a logo still meant switching between a browser and a design file. On May 31 I checked in the [first plugin version](https://github.com/arturablyazov5-glitch/trace-logos/commit/bf1a3b6932a). [The following day](https://github.com/arturablyazov5-glitch/trace-logos/commit/49bb94e1c2e5747f3c843252815b02dbf23117b2) I worked on previews, dragging assets onto the canvas and editing colors. The [Figma plugin](../../tools/figma-plugins/trace-logos/) lets designers choose a variant inside a design file.

Developers work elsewhere. In October I built a [command-line package and a VS Code extension](../../developers/). Try `npx trace-logos search telegram` in a terminal to find an entry. Both tools read the same catalog, so adding a logo doesn't require an extension update.

In December I connected an [MCP server](../../mcp/) to the library so an agent could find files from a chat request. To test it I tried my original Russian nickname “телега” and the English name. Both returned `logos/social/telegram`. The variant list identified the horizontal logo and its available formats. Here's the [December 25 response](/assets/blog/trace-logos-case/mcp-search.json).

Sometimes the only clue I have is a partner's website. I built a [logo search by URL](../../tools/logo-finder/) that checks the catalog first and looks for artwork on the site if needed. With [Aviasales](../../logos/travel/aviasales/), a single URL gets me both the symbol and the full logo.

![Two versions of a logo found using a website address](/assets/blog/logo-finder/en.webp "Logo Finder has separate download controls for each result.")

I wrote up this example in my [guide to finding a logo on a website](../kak-skachat-logotip-s-sajta/).

## Counting downloads and copies

### What visitors from search clicked

I looked at the same 29,945 organic visits from November 27 through December 24, 2026. This time I checked the conversions report in [Metrica](../../logos/ads/yandexmetrika/) for two buttons.

| Button | Visits with a click | Share of visits | Clicks |
| --- | --- | --- | --- |
| Copy SVG | 2,955 | 9.87% | 4,646 |
| Download SVG | 463 | 1.55% | 1,116 |

Someone clicked Copy SVG in nearly one out of ten organic visits. Visits with a copy click were 6.4 times as common as visits with a download click. That's why I test what actually appears on the canvas after pasting. A click alone can't tell me whether the paste or file transfer succeeded.

The [figures in this table](/assets/blog/trace-logos-case/svg-goals.csv) were transcribed from the Metrica interface. Someone could click repeatedly or use both buttons in one visit, so I report the shares separately.

### Downloads and copies across all traffic sources

I record downloads, clipboard copies and embed code separately in [Supabase](../../logos/dev/supabase/). While writing this case study I checked the dashboard total against the breakdown by format. It showed 142,843 exports. Calling every one of them a download would inflate the result.

![Dashboard showing 142,843 total exports](/assets/blog/trace-logos-case/exports.png "Internal report captured on December 25, 2026 at 03:13 Moscow time. The cumulative report includes historical entries, so its list differs from the current catalog.")

By that point I counted **113,530 file downloads and 28,379 SVG or PNG clipboard copies**. I excluded 933 embed code copies and one symbol copy. That left 141,909 logo downloads and copies. You can check the [breakdown by format](/assets/blog/trace-logos-case/exports.csv). The counter doesn't store its exact start date.

Roughly one in five actions was a clipboard copy. That's a good reason for me to test pasting into a design as carefully as I test downloading a file. Dividing those actions by search clicks would give a misleading conversion rate. The counter covers every traffic source and a different time period.

## What I take into client projects

When we discuss a new website, I ask for an actual customer query and the result that customer needs. Suppose someone wants a technical drawing and knows the part number. I'll open the part page on my phone, select the right model and try to download the drawing. If I have to enter the part number again, I've found something to fix.

I'd track organic entrances and visits with a drawing download separately. After launch I could then investigate where people stop. That's the same small test that started my catalog. I wanted to type one familiar word and paste the right icon into my design.

If you're planning a website, here's [how I work with clients, in Russian](/rafael-mansurov/#cooperation).
