---
title: Sustainable web design. How to measure and reduce data transfer
description: Measure what a site transfers on first and repeat visits. Use a sample catalogue to prioritise changes to the header, product cards and gallery.
tags: Design, Optimization, Web
---

The logo in your site header weighs 300 KB. A developer has found a 10 KB vector original. If the site gets a hundred thousand page views a month, how much data will the switch save? The answer "29 GB" holds on one condition. Every page view has to trigger a full transfer of the image over the network.

Open a second product in the same store. The header is still there, but the browser may have retrieved the image from memory. Meanwhile, twenty new thumbnails have appeared under the product photo. While the designer cleans up logo paths, the shopper downloads an entire display of goods. A recording of one shopping trip can help you decide what to tackle first.

## What you can measure on your own site

Sustainable web design starts with a question about resources. For someone to choose a product, a server stores and serves photographs, the network carries data and a device decodes images and draws the page. We can eliminate some of that work. A shopper checking a boot size probably has little use for a video about the making of every pair in the recommendations.

Each part of the system has its own costs. In the browser you can see which files it requested and how many bytes it received. On the server you can count how many times it generated the same thumbnail. On a phone you can check whether a clip keeps playing after someone scrolls past it. No single counter covers all three observations.

Let's start with data transfer. It's easy to measure before and after a change on the same machine. A browser log can't tell you where a data center got its electricity, how much energy went into cooling or how much of the network's shared load to attribute to one visit. Our result will be kilobytes for one product selection. Estimating emissions would require a separate model with explicit assumptions.

Write a test task a colleague can repeat. Suppose a shopper opens the catalog from a bookmark, picks a pair of brown boots, checks the size chart, goes back and opens a second pair. They need a close-up of the sole only for that second pair. Stop recording there. All figures below are illustrative. Substitute readings from your browser as you go.

## How to record a first visit without spoiling the second

Open developer tools in [Chrome](../../logos/search/chrome/) before visiting the site. On the Network panel, turn on Preserve log so moving to another page keeps earlier rows. Record the window width, zoom, pixel density and connection type. If the site displays random selections, pick a section with a stable set of products for this test.

Start in a new profile with no previous visits to this shop. Leave Disable cache unchecked. The browser will fetch files on the first page and can reuse them during the purchase. A separate run with caching disabled can help with diagnosis. Leave it disabled for the whole trip and you'll create an artificial series of first visits.

Note when each action starts and ends. At the bottom of the panel, check total transfer with no filter. Then select images and check their share. The [Network panel reference](https://developer.chrome.com/docs/devtools/network/reference/) describes columns, filters and the summary bar. Filtering changes the figures at the bottom, so note which requests you were looking at alongside each number.

Find the header file. Compare the full address on the first and second pages, the response status and the Size column. A disk or memory cache label explains why a logo appeared on screen without transferring any image bytes. A 304 response means the browser contacted the server to check and can reuse a saved copy. Headers still traveled over the network.

:::tip If you can't find a row for the logo
Select the image on the page with the inspector. See whether it has a separate address. Inline SVG comes with the HTML. An image encoded as a data URL might live inside a stylesheet. Switch to the corresponding document and check its transfer size. The same inline markup repeated in several documents will travel with each of them.
:::

Now clear the list of requests in the panel while keeping the site's data in the browser. Start the route again with a regular visit from the bookmark. Make the same stops and open the same photograph. Avoid a hard reload. You now have two recordings to help separate one-time downloads from recurring costs.

## How much one image replacement saves

Back to the 300 KB header image. For simplicity we'll use decimal units and count only transferred response bodies. Suppose both files stay in the cache equally long, the browser requests them in the same circumstances and the size of the vector already reflects transfer compression. Each full download saves 290 KB.

| What happened during the month | Full transfers | Difference |
|---|---|---|
| A download on every page view | 100,000 | 29 GB |
| One download per five views | 20,000 | 5.8 GB |
| Most visitors returned with a saved copy, leaving five thousand full downloads | 5,000 | 1.45 GB |

Which row comes closest to your shop? Two local recordings can't tell you. Ask the team for aggregate data for the same month by image URL, response size and status. If a content delivery network serves the files, get data from the side that responds to visitors. An origin server may send one copy to an intermediate node that serves many shoppers.

![Data saved over 100,000, 20,000 and 5,000 downloads](/assets/blog/ekologichnyj-veb-dizajn/example.webp "Each full download saves 290 KB. It takes 100,000 of those downloads to save 29 GB.")

Separate ordinary full responses from responses without a body. If the server delivers several sizes or formats at one URL, compare actual volumes for each group. Without statistics, keep several scenarios in the calculation. Sometimes you can choose between tasks just by knowing how many downloads would bring their benefits level.

Say twenty recommendation thumbnails weigh 45 KB each. At the right dimensions each will take 16 KB. Loading the entire row saves 580 KB. That's exactly two 290 KB logo savings. If shoppers download the entire row ten thousand times a month, the result matches the logo replacement in the second row of the table.

But the phone recording shows only four thumbnails. The rest are waiting for someone to scroll. Multiplying 580 KB by the product view count would repeat our original mistake. Add up the actual transfers of individual thumbnails. With four full downloads you save 116 KB per view. Now it's worth checking how many shoppers reach that row and which pictures arrive too early.

## Where full-size originals hide in a catalog

Sort images by transferred size. Open the heaviest and find it on the page. In our example a 2,400-pixel-wide photo of the sole sits in a strip below the main picture. It displays at 80 CSS pixels wide. Clicking opens a close-up, so the developer decided to use one file in both places.

Prepare a test thumbnail 160 pixels wide for a display with two physical pixels per CSS pixel. Let the large file load when someone opens the close-up. Repeat the trip. On the first product page the shopper now gets only the small sole image. On the second they download both files. Find out how often the extra download pays off.

Suppose the original is 600 KB and the thumbnail is 20 KB. Ten shoppers out of a hundred expand the photo. The previous arrangement took 60 MB for a hundred first visits to the product page. The new one takes 2 MB for thumbnails and 6 MB for ten originals. If every shopper opens the photo, however, the total becomes 62 MB with an extra wait on click. The decision depends on how often people take that action.

To see which image the browser picked from the available options, inspect the image element's `currentSrc` property. Compare the URL with the panel entry. If a narrow screen still gets a wide shot, check the description in `sizes` against the actual column width. Fix the mismatch first. It's easier to [compare WebP with other formats](../chto-takoe-webp/) at equal dimensions.

Treat the main image visible on arrival differently. Lazy loading may delay the moment shoppers can see the boots themselves. Ask a test participant when they could tell the material and choose a color. Record that point alongside transfer size. Saving data helps little if blurred details force someone to open a close-up of every pair.

### Why a picture downloads twice

The log for a single product may contain two pictures with different addresses and identical content. Expand the Initiator column first. It helps identify the document or script that triggered the request. In our example the initial HTML contained a photo of a black pair. After loading, a script restored the shopper's selection and substituted the brown pair. The shopper noticed only the second photo.

Test that explanation with a clean profile and after selecting a color. If the second request appears only on a return visit, try storing the selected color in the product URL and showing the corresponding photo immediately. Open the bookmarked link and check that the correct color remains. This change also helps people sharing a link to a particular pair with family or friends.

A similar symptom can have a different cause. The page asks for a big picture in advance and the browser later chooses a smaller one from a responsive set. Find the preload hint in the original document. On a test page, align it with the size selection or remove it and measure again. Compare the time the main photograph appears. The hint may have helped wide screens, so repeat the experiment on one too.

## When to return to the logo

Look at the URLs of the same emblem in the header and footer. In our fictional shop they have different names because two people exported them independently. Compare the drawings, margins and colors against both backgrounds first. If the contents match, use a shared address for both locations. Check the log again after the change. Storage and revalidation depend on [HTTP caching settings](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).

If the image gets a new address on every visit because of a current timestamp, discuss a version tied to file contents with your developer. An updated logo will get a new address. Pages saved long ago may still refer to the old one. Check where else the file is in use before removing it from the server.

For simple geometry, compare [SVG and PNG](../svg-ili-png-dlya-logotipa/). Get the original paths from the designer. Embedding a heavy photograph in SVG keeps the photo data inside it. Open the vector file as text and look for embedded images. When lengthy path descriptions account for most of the file, try [optimizing the SVG](../kak-optimizirovat-svg/) on a copy.

Compare the smallest letters, masks and edges on white and dark backgrounds. If texture or a platform requirement calls for raster artwork, see [how to reduce PNG size](../kak-umenshit-ves-png/) while preserving the visible design. Compare what the browser actually received over the network. Server compression can change the ranking you'd get by looking at file sizes in a designer's folder.

The [Trace Logos catalog](../../logos/) illustrates this division of labor. We display small previews in the grid and keep original files available for download. Open the grid first, then an individual mark, and watch the requests. Repeat the experiment in your store with the product grid and a close-up. That shows you exactly when shoppers spend data on detail.

:::warning What the table leaves out
The same transfer volume can conceal different amounts of work on the device. Compare a static poster with autoplay of a video that's already downloaded. Leave the page open after scrolling past it and check playback and CPU activity. If the clip keeps playing out of sight, test a click-to-play version. Record that as a separate observation.
:::

### Which file deserves attention on a page with a cover and an icon?

We weighed two assets from our blog and catalog. The 1200 × 675 cover of our [WebP article](../chto-takoe-webp/) takes 115,582 bytes on disk. The [VK vector icon](../../logos/social/vk/) takes 409 bytes. Trimming 1% off the cover saves about 1,156 bytes, nearly three times the size of the entire icon.

Now imagine the cover is cached and the page adds a random string to the icon URL on every visit. On the next page view a stable URL could save a transfer. Label your measurements. The size of an asset folder, a first visit and a repeat visit answer different questions.

## How to keep the improvements when the collection changes

Give the editor a sample product page with dimensions labeled for the grid, gallery and zoom views. Identify the original each image came from and the details people need to see in the small version. For our boots those are the stitching on the toe, leather texture and lace color. The next collection will have its own distinguishing features, so the editor needs a way to compare versions.

Set a limit for a specific journey using the results of a successful trial. Say that after the changes, browsing two pairs took 2.4 MB on a first visit and 400 KB on a repeat. Record which phone you used and which photo you enlarged. A single number without those conditions will tell a colleague little in a month's time.

When the new collection launches, repeat the route and compare the largest transfers at the top of the list. If the original sole photograph returns, open the product template. If only repeat visits grew, start with URLs and response headers. If traffic stayed level but the shopper zooms in on every pair, look at the thumbnails together. This time it might be worth giving the photograph some of those kilobytes back.
