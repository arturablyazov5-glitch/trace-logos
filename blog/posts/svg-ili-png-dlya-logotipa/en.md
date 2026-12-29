---
title: SVG or PNG for logos on websites, in email and in print
description: Choose the right logo format, size a PNG for a high-density screen and check whether your SVG contains vector paths. Includes a website and email example.
tags: SVG, PNG, Formats
---

You download a logo, drop it into a website header and admire the result. A week later you notice that on a phone the letters look as if someone has breathed on the glass. There's another file with the same name in the folder. Should you have used the SVG? If it contains the outlines of the mark, try it. Keep the PNG for your email signature.

:::note When to use SVG or PNG
For a logo drawn in vectors, keep an editable master and make copies for each destination. Give the website an SVG with paths. For applications that accept only pixel images, export a PNG at the size the application needs.
:::

## What's inside each file?

One file can hold **instructions for drawing** the mark. The other stores **the finished picture**. Think of a curved letter with an opening in the middle. Both files can reproduce it exactly the way you want at one particular size. Enlarge it and the difference becomes easier to see.

**SVG** stands for Scalable Vector Graphics. It's a text file that describes shapes in XML. Points and Bézier curves can define the outside and inside of our letter. Add a fill or a stroke and the letter appears. When a browser draws it on screen, it calculates the pixels for the requested size. The same curves work at a height of 16 pixels and at 1,600.

**PNG** stands for Portable Network Graphics. It holds a fixed grid of pixels. Zoom in on the curve and you'll see partly transparent pixels around the edge. The editor used them to smooth the outline when you saved the file. Enlarge it beyond the available resolution and the program has to estimate the colours between neighbouring samples. A 200-pixel letter stretched across 400 pixels has no extra information to offer.

## Why a vector file can look blurry too

Look inside the SVG. It can contain the very same raster letter. A vector editor can place a photograph or a screenshot on a page and save the whole document as SVG. The page scales beautifully. The screenshot still has the same number of pixels.

[Open the SVG as text](../chem-otkryt-svg-fajl/) and look for `<image`. This element lets a file [include another image inside the SVG](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image). A long string starting with `data:image/png` indicates an embedded PNG. Identify the part of the logo that depends on it. A subtle paper texture behind the mark is one thing. An entire wordmark stored that way deserves a closer look.

The screen itself is a second place where sharpness can disappear. Imagine a fine gap in an elaborate crest. At the requested size the gap occupies less than a physical pixel. A browser can faithfully calculate a grey edge, yet the gap looks closed. This is a job for a simpler [responsive version of the logo](../adaptivnyj-logotip/). An even larger source won't make the gap any wider on the screen.

## What changes when you edit the artwork?

An instruction to draw a circle of radius 45 and fill it green takes a few dozen bytes. The colour lives in a separate `fill` value. You can change it without touching the shape. Our [logo recolouring guide](../kak-izmenit-cvet-logotipa/) shows how. In a PNG you'll have to select the circle including the softened edges. Replace only the solid green and a thin green rim can survive around the new colour.

The finished picture has advantages of its own. Imagine a badge with a photograph of mountains inside the letters. A PNG can preserve the exact arrangement of highlights, shadows and cutouts across applications. A complex SVG may rely on a linked photograph, clipping paths and effects that another editor interprets differently. Try the file in the application that will actually receive it.

| Question | SVG with paths | PNG |
| --- | --- | --- |
| What kind of artwork? | Vector | Raster |
| What happens when enlarged? | Paths are rendered again | No new detail appears |
| What determines file size? | Complexity of the drawing | Pixel dimensions and image content |
| How do I recolour it? | Change a shape's fill | Select the relevant pixels |
| Can it be transparent? | Leave an area unpainted | Store pixel transparency |
| Does it work in email? | Test the receiving software | Useful for an image signature |
| Can I edit it in [Figma](../../logos/design/figma/)? | Move points on imported paths | Placed as a single picture |
| Can it go to print? | Prepare the layout to the printer's specifications | Check resolution at final size |

The table can't tell you which actual file will be smaller. A large area of one colour can compress very well in PNG. A tracing with thousands of unnecessary points can make an SVG surprisingly large. Measure the files you have and inspect what each contains.

## Calculating a PNG for a website header and an email

Take a logo four times as wide as it is tall. In the website design it occupies 160 × 40 pixels. A manager's email signature has room for 120 × 30. You have an SVG and a transparent PNG measuring 240 × 60. Will that one PNG do both jobs?

On a screen with two physical pixels for every layout pixel along each axis, the header needs 320 × 80 samples. Our PNG is short by 80 columns and 20 rows. In the signature it fits exactly. Multiply by the density along each axis to get the figures for another screen.

![Two file sizes for one space in a layout](/assets/blog/svg-ili-png-dlya-logotipa/example.webp "The logo occupies 160 × 40 CSS pixels. For a 2× display, double both file dimensions and keep the layout size.")

| Placement | Layout width | At 2× density | At 3× density |
| --- | --- | --- | --- |
| Website header | 160 | 320 | 480 |
| Email signature | 120 | 240 | 360 |

Use the SVG in the header and set its width to 160. One file now covers the different screens. If the site editor accepts raster images only, export the required sizes from the master and check which one it actually sends to the phone. A large original can be sitting in the library while the header requests a thumbnail.

For the signature, take the 240-pixel PNG for a 2× screen and set the display size to 120 × 30. Open a received message on a phone. If the mark pushes the manager's number onto another line, check whether the editor retained the display width. Without it the picture can occupy all 240 pixels. The [email signature guide](../logotip-dlya-email-podpisi/) covers testing across mail applications.

One more detail can throw off the calculation. Open the PNG on a contrasting background. With 20 transparent pixels on either side, the drawing occupies only 200 of the 240 pixels. At a display width of 120, the visible mark takes up 100. Remove accidental margins during export or include them in your calculations. Keep the intended clear space around the mark in the layout.

### Finding the point where sharpness went missing

Suppose you've exported a 480-pixel version for the header. The numbers look good and the phone still shows blurry letters. Save the image the page actually loaded and compare it with the upload. If the file coming back measures 160 pixels across, you've found the loss. Ask the developer to check the thumbnail size in the header template.

Did the file come back intact? Take a screenshot on the phone and open the original screenshot on a computer. Measure how many pixels the mark occupies in that image. Avoid sending it through a messenger that resizes photographs. Include any transparent margins when comparing the result with your source.

Export a fresh copy from the vector at exactly that size. Place it beside the relevant section of the screenshot at actual pixels. If both lose the same fine lines, try a simpler drawing. If only the screenshot suffers, look for a second resize or a fractional position in the layout. The [blurry logo checklist](../pochemu-logotip-razmytyj/) covers more places to look.

## What to supply for slides, social posts and print

A received message settled the email decision. With slides you may need several trials. Open the file on the presenting computer, export the deck as a PDF and check the version that goes to attendees. If a graphic changes on import, keep a PNG at the required size as a backup. See [logos in presentations](../logotip-dlya-prezentacii/) for placement and contrast checks.

For a social cover, place the vector in the working layout. You can move the photograph, change the crop and enlarge the mark without going back for another export. Then save the finished cover in a format the platform accepts. Inspect the thumbnail people will actually see. A crisp logo can still land underneath a profile picture or a row of controls.

A printer will ask for the physical size first. Take the same 240-pixel PNG and suppose the printer requests 300 pixels per inch. Divide 240 by 300 and you get 0.8 inches, just over two centimetres. That might work on a business card. A ten-centimetre logo on a folder would need about 1,182 pixels to meet the same target. Typing 300 into the file properties won't add any samples.

If you have the outlines, give them to the person preparing the layout. They can supply a [print file](../logotip-dlya-pechati/) that meets the shop's requirements for colour, page size and finishing. Ask for a proof at actual size, especially for fine reversed lettering on a dark background.

## Exporting and checking a PNG from SVG

In the [logo catalogue](../../logos/), open the version of the mark you need and check the available formats. For a custom size, take the vector. In [Figma](../../logos/design/figma/), select the whole mark and set the export width in pixels. Compare the resulting dimensions with your calculation. The guide to [converting SVG to PNG](../kak-konvertirovat-svg-v-png/) covers other ways to do it.

Before sending the picture, put it on white, dark and coloured backgrounds in turn. Look for an unexpected white rectangle, a pale rim, a clipped accent or an invisible part of the drawing. Open the final export in another viewer. A white canvas in an editor can hide a surprisingly large area of white paint.

### Why keep editable lettering?

Suppose a logo consists of a circle and the company name. In your editor the lettering uses an installed font. Open the file on a colleague's machine without that font and the width of the word might change. The last letter can run straight into the circle.

Make a copy and convert the lettering to paths. Close the document, reopen the copy and compare the width and spacing with the approved design. Keep the version with editable text separately. If the company changes a descriptor, the designer can return to real letters.

You can now make a precise PNG whenever you need one. Even if a partner wants an unusual banner size next week, the export starts from the same approved shapes.

Going back from PNG to SVG is harder. An application has to infer curves from a grid. Tracing can fit a surprising number of points to the softened edge of a circle. Check the result at large size before calling it a master.

## When someone saved a PNG over the original

Sometimes the vector existed. It just vanished from the folder after someone saved a convenient copy. Before paying to redraw the logo, look for the file that left the business the last time it ordered a sign, a set of cards or a trade show stand.

Check correspondence with the designer, the [shared cloud folder](../logotipy-oblachnyh-servisov/) and previous production packages. Look for [EPS, AI, PDF and SVG files](../vektornye-formaty-eps-ai-pdf-svg/). A PDF proof can contain a perfectly useful set of paths or a single flattened photograph of the page.

Found the mark on a page of an old catalogue? Ask a designer to inspect it in a vector editor. Can they select the individual outlines? Compare the lettering with the current approved version before bringing it back into circulation.

If the search leaves you with one small picture, find the largest and cleanest available reference and plan the [conversion back to vector](../kak-perevesti-logotip-v-vektor/). Check repeated letters, round corners and symmetrical parts against each other. A blocky edge in a tiny PNG gives you very little evidence about the exact shape of the original curve.

### What does a second size cost?

Take the [Figma icon](../../logos/design/figma/). The SVG in our catalog is 510 bytes. We opened it in sharp 0.34.5 and exported three transparent PNGs with compression level 9 and adaptive filtering off. At 64 pixels wide the file took 786 bytes. At 256 pixels it took 3,677 bytes and at 512 pixels it took 8,065 bytes.

If partners need all three PNGs, label them by size and include the 12,528 bytes of raster copies in their kit. On a website that supports SVG one URL can serve all three sizes. We measured files on disk. A [page load test](../ekologichnyj-veb-dizajn/) will show how much data a particular browser received.

## Which files to keep close at hand

Back to the cloudy logo at the beginning. We chose the SVG for the header. Beside it in the team folder, put a PNG labelled “Email, display at 120 × 30”. The recipient now knows why the picture is twice the size of its slot and can leave the file alone before inserting it.

When a partner needs the logo, include a small example showing where the drawing ends and the required clear space begins. Specify a background and the intended display size. That example can save an entire round of messages about why the mark looks smaller than the one next to it.

Keep the editable original separately. When someone orders a shop sign a year from now, they'll have the curves the designer drew, all the way back before a mail editor or website thumbnail ever touched them.
