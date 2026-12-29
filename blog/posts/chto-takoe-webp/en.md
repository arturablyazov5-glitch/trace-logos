---
title: What is WebP? How to open it and when to choose PNG or JPG
description: Open WebP files, save them as PNG and compare compression on photos, screenshots and transparent images. A product catalog shows how to choose export settings.
tags: Formats, Web, Optimization
---

Downloaded an image from a website and found yourself with a .webp file your editor won't open? For a still image, the quickest way back to work is often to open it in a compatible editor and export a PNG. Keep the original until you've checked the copy, especially if the picture moves or has a transparent background.

**WebP** stores an image as pixels. The same format can hold a photograph compressed with some loss of detail, a lossless screenshot, a cutout with a soft shadow or a short animation. The extension alone tells you very little about which of those you have.

## How to open WebP and save a PNG

Start with a browser. Current versions of [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/), [Edge](../../logos/search/edge/) and [Opera](../../logos/search/opera/) can display WebP. Drag the file from your downloads folder onto an empty tab. Watch for movement. A routine PNG export from an animation may give you just one still frame.

For a still, open the file in an editor that reads WebP. Choose Export or Save As, select PNG and keep the original pixel dimensions. If the editor offers to flatten the image onto a colour, leave that off when you need transparency. Open the copy in the application that rejected the original.

When your editor can't read WebP, try the free [dwebp utility](https://developers.google.com/speed/webp/docs/dwebp). Once it's installed, open a terminal in the folder containing the file and run `dwebp photo.webp -o photo.png`. The copy will appear beside the original. This command is for still images.

Changing the extension in the filename won't do the conversion. Rename `photo.webp` to `photo.png` and the data inside is still WebP. Some programs inspect the contents and manage to open the renamed file. Others rely on the extension to choose a decoder and report an error.

### Why did the file get bigger while the picture stayed the same?

Imagine a product photograph on a shop page. Someone already compressed it before publication. A decoder can reconstruct the picture you saw on the website. A PNG can preserve those decoded pixels, including any softened texture or rough edges left by the first compression. Storing that result losslessly can take considerably more space.

For a large poster, ask for the original photograph. For a small picture in a report, conversion may be enough. Take a close look at the edges of the object. If you need transparency, a JPG export will replace it with a solid background. Our [PNG or JPG guide](../png-ili-jpg-chto-luchshe/) compares the two options.

## Which WebP mode to try on a website

As a site owner you're approaching the problem from the other end. You have the source and a choice of exports. Start with the detail a visitor needs to see. You can tolerate a slight change in the grain of a wooden desk much more easily than a missing decimal point in a screenshot of a price.

| Picture | First export to try | Where to look |
| --- | --- | --- |
| Interior photograph | Lossy WebP | Wood surfaces and shadows on the wall |
| Cutout product | WebP with transparency | Outline against several backgrounds |
| Screenshot | Lossless WebP and PNG | Labels, thin dividers and small numbers |
| Flat illustration | PNG, lossless WebP or the original SVG | Edges between contrasting colours |
| Short animation | Animated WebP | First frame, last frame and loop |

In lossy mode the encoder can use neighbouring areas to predict what comes next. Storing the difference between the prediction and the source can be cheaper than recording everything directly. How precisely the encoder retains that difference affects what you see when you open the result.

In lossless mode you can ask a more exact question. Put the decoded version and the source on separate layers, align them perfectly and use a difference blend to look for visible changes. Check the transparency separately. For a precise comparison, decode both into the same colour space and compare the pixel channels, including alpha.

## How much can you save on photographs?

In its [overview of the format](https://developers.google.com/speed/webp/), [Google](../../logos/search/google/) reports that lossless WebP files in its comparisons were 26% smaller than PNGs. For lossy WebP compared with JPEG at comparable quality, the reported reduction was 25 to 34 per cent.

Those are two different experiments. In one you can compare decoded pixels. In the other you have to decide how close the images look under the chosen quality measure. Results also depend on how much work went into the original file. Try [optimising the PNG](../kak-umenshit-ves-png/) before deciding what a change of format buys you.

Take a hypothetical shop page with twelve product photos. Each tile used to take 180 kilobytes and now takes 120. That saves 720 kilobytes if someone browses the entire page and downloads all twelve files. If the site initially loads only three pictures, the saving on arrival is 180 kilobytes.

Now put a large photograph of the shop window above the grid. Bringing that down from 900 to 600 kilobytes saves 300 kilobytes on the first screen. The percentage reduction is identical for every image. For a shopper who opens the first product and leaves the listing, work on the window photograph will save more.

## Preparing a transparent product image

Suppose the shop sells desk lamps. The photographer supplies a cutout on a transparent background in a PNG 2,400 pixels wide. The grid shows the lamp at 300 pixels across and the product page lets shoppers zoom in. For a sale, the white background will turn pale blue.

Keep the source in a separate folder. Make a 600-pixel copy for the grid if you want to cover screens with twice the pixel density. The large image can wait for the zoom view. A visitor scrolling through the grid has little use for the full photograph of every lamp.

Save the resized copy as PNG first. This will be the reference. Comparing a new WebP directly with the 2,400-pixel original would also count a fourfold reduction along each side. One pixel now occupies the place of sixteen source pixels. It would be hard to tell how much the format itself saved.

### Three exports from one source

The [cwebp utility](https://developers.google.com/speed/webp/docs/cwebp) makes it easy to repeat a comparison. Call the 600-pixel reference file `lamp.png`. Run each export from that same file and keep the results side by side.

- `cwebp -lossless lamp.png -o lamp-lossless.webp` gives you a lossless version.
- `cwebp -q 85 lamp.png -o lamp-85.webp` makes a first lossy sample.
- `cwebp -q 65 lamp.png -o lamp-65.webp` shows what happens with stronger colour compression.

The numbers 85 and 65 are encoder settings. They don't tell you what percentage of the original detail remains. A JPEG slider with the same number can give you quite a different result. Open the pictures.

Our lamp has a thin black cord, a matte shade and a faint shadow beneath the base. Put the reference on white and pale blue. If a white fringe already runs along the cord on blue, look at [how the background was removed](../kak-ubrat-fon-s-kartinki/) before changing the compression.

The shade is a good test for smooth transitions. Compare two versions at their intended size and look for steps in the gradient. Enlarge a suspect area to find the difference, then go back to the product grid to decide whether it matters. Make sure a faint shadow hasn't turned into a dirty patch around the base.

:::note When the exact colour of invisible pixels matters
A completely transparent pixel has a colour you can't see on screen. Some editing workflows need to preserve it for further processing. For a lossless export with cwebp, add the `-exact` option if those hidden colour values need to survive and verify them in the decoded file.
:::

### What to write down with the result

Keep a small table in the folder. For each file record width, size in bytes, encoder settings, background and the first visible defect. If the smallest version breaks the cord and the middle one looks fine, you now have a reason to keep the middle one. A colleague can reproduce the choice when another colour arrives.

Try the same settings on a white lamp with a fabric shade and on a polished metal one. Fine weave and sharp reflections can behave differently from a smooth surface. Before automating the whole catalogue, include the difficult examples from each product family.

## Check what the visitor actually receives

After uploading the image, open the public page as a visitor. In the browser's developer tools, open the network panel, reload the page and filter for images. Select the request for the lamp. Check the response type, transferred size and preview. A service can deliver `image/webp` from an address that still ends in .jpg.

If you need a fallback, HTML offers the `picture` element. A `source` inside it can specify `type="image/webp"` and the address of the WebP copy in `srcset`. The `img` element supplies a fallback image and the text alternative. Test the actual page after any image service or site editor has processed it.

Open the page on a phone. Did it download the 2,400-pixel photograph for a tiny tile? Now open the product and zoom in. If the [image looks blurry](../pochemu-logotip-razmytyj/), the viewer may have received the grid copy. Correct dimensions in the source folder don't guarantee the page selected the right file.

Go from the product back to the listing. Some files may already be in the browser cache. Compare a first visit with a repeat visit and keep the figures separate. The article on [reducing website data transfer](../ekologichnyj-veb-dizajn/) explains why multiplying file size by page views can overstate the savings.

## How much space does the same image take in two formats?

We took the [GitHub](../../logos/dev/github/) icon from the catalog and this article's cover. We rendered the icon at three sizes and decoded the cover at its native resolution. We saved each raster twice with sharp 0.34.5, using PNG compression level 9 with adaptive filtering off and WebP in lossless mode. After decoding each pair, we compared every RGBA byte, including alpha. All four pairs matched.

![Cover size in bytes for PNG and lossless WebP](/assets/blog/chto-takoe-webp/example.webp "The two encodings differ by 495,239 bytes. Every channel value matched after decoding.")

| Size in pixels | PNG, bytes | WebP, bytes |
| --- | --- | --- |
| 64 × 64 | 1,479 | 686 |
| 256 × 256 | 5,981 | 2,522 |
| 512 × 512 | 13,745 | 5,118 |
| 1200 × 675 | 1,191,401 | 696,162 |

At 64 pixels wide, the icon shrank by more than half. That saved just 793 bytes. The cover saved 495,239 bytes. On a page with one of each, the cover deserves your attention first.

We started with the decoded cover image. This comparison says nothing about detail lost when the original illustration was first compressed. A different photograph may give quite different savings.

## What if the WebP is larger?

First check that the two pictures have the same pixel dimensions. An editor may show both previews at the width of the window while exporting one at twice the resolution. Check the file properties and the resize settings saved with the export preset.

If the dimensions match, look at the modes. A heavily compressed JPG has already lost information. A lossless WebP can spend quite a few bytes preserving every tiny block and halo left by that earlier pass. Return to the camera file and make a fresh pair of exports.

A simple icon can give a similar result. A two-colour PNG with an efficient palette may be very small already. If it looks right and wins on bytes, keep it. For artwork drawn as paths, include the original vector in the comparison.

### Is AVIF worth adding?

If your editor offers AVIF, add it on the same terms. Make a 600-pixel copy of the lamp, put it on both backgrounds and inspect the same cord and shade. Compare with the best previous result. Include the time required to prepare pictures when a shipment arrives.

If someone makes each extra version by hand, count how often product photos change. A small reduction on a page that few people reach may cost hours of work every month. A frequently requested main image with an automatic export deserves a different calculation.

## Why our logo catalogue uses three WebP sizes

In [our catalogue](../../logos/), a thumbnail and a download do different jobs. A visitor scans many small marks to find a brand, then opens one to choose a file for their own project. Making every tile carry a production file would make the first task needlessly expensive.

For the main grid we prepare WebP with a maximum side of 192 pixels. A block showing other logos in the category uses 120 pixels. The smaller previews of other categories have a limit of 48 pixels. These are three destinations. A single tile needs just one of them.

For downloads we keep [SVG and PNG](../svg-ili-png-dlya-logotipa/). Someone putting a logo on a large sign needs a different original from someone comparing a row of icons on a phone.

Use the same distinction for the lamps. Give the grid the lightest copy that preserves the cord and shadow on both backgrounds. Let the product viewer request the larger photograph when someone wants a closer look. Keep the photographer's original for the next job.
