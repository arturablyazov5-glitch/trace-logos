---
title: Why your favicon appears in a browser tab but disappears from search
description: Troubleshoot missing or outdated favicons in Google, Yandex and AI source lists. Check sizes, file URLs and a worked example after a rebrand.
tags: Favicon, SEO, Search
---

Your browser tab has shown the new icon for a month. Search results still show the old one. A colleague checks on a different computer and sends a screenshot with a third version, a generic gray symbol. Which of the three should you fix?

First find out where each image came from. A **favicon** identifies a site in browser tabs and bookmarks. Search engines can also display it next to a link. The browser and the search crawler may choose different files and retrieve them at different times. With a list of sources in an AI answer, there is one more thing to check before you touch the artwork. Where does the citation actually lead?

## Find the page that still has the old mark

Open the result and copy the address once the page has loaded. Compare it with the address of the homepage where you checked the new design. Pay particular attention to the part between the double slash and the next single slash. A store, a magazine and a help center for the same company can all use different subdomains.

Imagine a photography school at `example.org`, a collection of lessons at `example.org/lessons/` and a timetable at `classes.example.org`. All three pages share a layout. To a student, they belong to the same school. The first two share a hostname. The timetable has a hostname of its own.

In its [favicon guidelines](https://developers.google.com/search/docs/appearance/favicon-in-search), [Google](../../logos/search/google/) associates a single icon with each hostname. Two directories on that host share a favicon in search results if the engine displays one. The timetable on its separate subdomain can have a different icon.

Suppose you updated the lesson template alone. The new artwork appears in the tab when you open a lesson. The crawler looks for a favicon reference on the homepage of that host. So start there, even if most visitors land directly on individual lessons.

| Where the problem appears | What to inspect |
| --- | --- |
| Browser tab for a lesson | That lesson and the images referenced in its source |
| Search result for the lesson | The school homepage and the files it references |
| Link to the timetable | The homepage of the timetable subdomain |
| Source in an AI answer | The citation URL and the final address after redirects |

Save a screenshot of each affected result with the page title visible. A few days from now a tiny crop of the icon alone will tell you little about whether it came from a lesson or the timetable. Record the date, address and service so you can distinguish a new observation from an old screenshot.

## Find all the files the browser can choose from

Open the homepage source using your browser menu. Find `icon` and look through the `link` elements near the beginning of the document. In `<link rel="icon" href="/school.png" sizes="120x120">`, the useful pieces are the file path in `href` and the declared dimensions in `sizes`.

A path beginning with a slash starts at the site root. For our school that means `https://example.org/school.png`. Open the address in a new tab to see the image the server returns. Repeat for every icon you find, including `apple-touch-icon`. Record what you get at the conventional address `/favicon.ico` as well.

That first slash makes a difference. If the page at `https://example.org/lessons/` references `school.png` and the document has no special base URL, the browser requests `https://example.org/lessons/school.png`. On the homepage the very same reference resolves to `https://example.org/school.png`. One line in a shared template has produced two addresses. The developer may only have uploaded one file.

An address that brings up a login screen or the homepage menu still needs attention. The site may have returned a web page in place of a missing image. Look at the content type and response body in the network panel. For a PNG, expect `image/png` and the image itself. A successful response with status 200 and a page of text will leave you without the picture.

## How a school ended up with three icons

The school used to have a black camera inside a circle. A designer created a red aperture, prepared an SVG for the header and exported several small images. A developer updated the top of the site. Here is what our investigation might turn up.

| File | What opened | Where the reference appeared |
| --- | --- | --- |
| `/mark.svg` | Red aperture | Homepage and lessons |
| `/favicon.ico` | Black camera | Old homepage template |
| `/school-120.png` | Page with a menu | Homepage |
| `/apple-touch-icon.png` | Black camera | Homepage and lessons |
| `https://classes.example.org/favicon.ico` | Blue calendar | Timetable |

We now have an explanation worth testing. A browser can display the new design. The homepage still references two old copies. The 120-pixel raster file fails to open altogether. The search result alone cannot tell us which file the crawler picked, but the list already tells us which copies need replacing.

![A new aperture, an old camera and a menu at three icon URLs](/assets/blog/favicon-v-poiske-i-nejrosetyah/example.webp "Open each URL separately. In this example the address ending in .png returns a web page.")

Consider the calendar separately. If the school runs the timetable and controls the subdomain template, give it the same aperture. If an outside provider handles bookings, find out who owns the page first. Editing the school homepage cannot change the artwork of another company's website.

On the school's domain, export the full set from the same drawing. Restore the PNG at its declared address. Visit each URL again and check the contents against light and dark backgrounds. Record which files kept their names and when the new artwork became available. That date will be helpful when you review the next crawl.

## Which sizes to prepare for search

[Google](../../logos/search/google/) requires a square image of at least 8 × 8 pixels. Its documentation recommends a file larger than 48 × 48. The supported formats for search include PNG and ICO. Even if your browser displays an SVG, give the crawler a suitable raster option too.

[Yandex](../../logos/search/yandex/) lists 120 × 120, 32 × 32 and 16 × 16 pixels in its [guide for site owners](https://yandex.ru/support/webmaster/ru/search-results/favicon). The larger size or an SVG can improve definition across its services. The same guide explains something particularly relevant to the school. A crawler can select any suitable file from several options, including the image specified as `apple-touch-icon`.

A square PNG measuring 120 pixels per side meets both size recommendations. It makes a useful export even if the designer keeps a [vector master](../svg-ili-png-dlya-logotipa/). Remove obsolete duplicate references and make sure every remaining size shows the same mark.

:::tip Check the result before publishing
The [favicon generator](../../tools/favicon-generator/) accepts your artwork, previews it in a tab and shows 16, 32 and 48 pixel versions side by side. Download the package and follow our [installation guide](../kak-sdelat-favicon/) to connect the files to your pages.
:::

## What survives at 16 pixels?

The red aperture has six blades separated by narrow white gaps. In a 120-pixel square each gap measures three pixels. Scale the image to 16 pixels and the calculated width falls to 0.4 pixels. A white line may become a pale red edge. Lose all six lines and the tab contains a red dot.

Make another version with a wider central opening and more room between the blades. Place both versions among the icons of other [education services](../logotipy-obrazovatelnyh-servisov/). View the page at normal zoom. Can you pick out the aperture when there are three more red circles nearby?

If the image still blends in, keep a distinctive cutout or try a [monogram](../chto-takoe-monogramma/). Choose a detail that also appears in the full logo. Someone going from a result to the site should recognize the same school. This is a practical reason to prepare a [responsive logo](../adaptivnyj-logotip/) before building the site.

Put the design against a dark surface. A transparent opening in the aperture will now look dark. A white opening will stay white. Decide which effect you want. If the edge disappears in [dark mode](../logotip-dlya-temnoj-temy/), try a solid backing or adjust the contrast of the shape itself. Check the simplest PNG too. It may show up in search regardless of the browser theme.

### Compare tabs, bookmarks and the home screen

Use a lesson that students frequently revisit on their phones. Open it among several other pages, save it to bookmarks and add the site to a test phone's home screen if your students use that option. Compare the three results with the source files. A phone shortcut can have a different amount of space around the aperture because it draws from a separate set of icons.

Suppose the bookmark and phone shortcut look different. Open both images at the same size in an editor and temporarily remove color. Compare the number of blades, the position of the opening and the direction in which they turn. These details should identify the school even if the backgrounds differ. If one aperture has a round opening and the other a hexagon, check which drawing the designer approved.

The outer margins can vary. An [app icon](../ikonka-prilozheniya/) may need room for cropped corners. In a tab the same margins could take several precious pixels away from the drawing. Keep the outline consistent and choose spacing to suit each size.

Finally ask a student to find the school among open tabs and return to a particular lesson. If every lesson shares an icon, the page titles have to distinguish them. Put "Night Photography" or "Studio Lighting" at the beginning of the title. Leading with the school name on every page can leave a row of identical title fragments. A simple change of wording saves you from drawing a separate set of icons for each lesson.

## What can the crawler retrieve?

Open the homepage and image in a browser window where you have signed out of your account. Make sure both are publicly accessible. Check the `robots.txt` rules on the main host and on the image host if the files live elsewhere. A successful visit from your computer only establishes what your browser can see.

For [Google](../../logos/search/google/) search, Googlebot needs access to the homepage and Googlebot-Image needs access to the file. The search engine recommends keeping the favicon URL stable. After a replacement you can request another crawl of the homepage through the URL inspection tool. Meeting all the requirements still leaves the decision to display an icon with the search engine.

For [Yandex](../../logos/search/yandex/), check the diagnostics in the webmaster dashboard. The guide allows up to two weeks after the crawler retrieves the favicon. Count from that event. The day the designer delivered the archive tells you little about the date of the crawl.

Once the tab and homepage look right, the address works and the crawler has retrieved the new file, allow time for search results to change. Renaming the image daily will make the investigation harder. You would need to look for five different versions in the request logs.

## Why an AI answer might use a different picture

Imagine asking where to sign up for an evening photography class. An answer might mention the school, quote a review and link to a booking form. Expand the sources before investigating the picture. Which page appears beside it? If a city magazine published the review, its own mark makes sense beside that citation.

Even a citation to the right site can lead straight to the timetable. Check the hostname again. If it matches, record the date, prompt, service and full address. Compare the picture with every version in your file inventory. Sometimes that comparison alone reveals a forgotten copy of the old camera.

Each service can present sources differently. One view may include a small image while another lists a domain alone. The icon cannot explain why a particular source made it into an answer. Our article on [preparing a site for AI search](../sajt-dlya-nejrosetej-geo/) looks at the content of the page itself.

Copy the destination of the result. If it leads to a school subdomain, repeat the check on that subdomain's home page. It can have its own icon even when the timetables look identical.

## What to send the developer

The school can now write a precise request. "The homepage and lesson tabs show a red aperture. Search results for the lesson still have a black camera. The homepage source references two old files, and the school PNG address opens the navigation menu. Attached are the URL inventory, a screenshot of the result and the new aperture files. We are checking the timetable on its separate host."

After the fix, record when you verified each address and when the next crawl took place. The next time someone sees a new icon in a tab and an old one elsewhere, you can show which copy still needs work or which service has yet to refresh its result.
