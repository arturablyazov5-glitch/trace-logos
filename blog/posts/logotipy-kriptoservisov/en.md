---
title: Crypto service logos. How to tell Binance, Coinbase, MetaMask, Crypto.com and Exodus apart
description: Explore five exchange and wallet logos using the actual artwork. Tell two hexagonal marks apart and prepare a comparison graphic for an article.
tags: Collections, Branding, Finance
---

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
