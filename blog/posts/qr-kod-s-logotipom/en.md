---
title: How to add a logo to a QR code and test the print
description: Make a plain QR code and a branded version, calculate the margins in millimetres and use phone tests to find out why a scan fails.
tags: QR Code, Branding, How-To
---

Save a copy of the QR code before adding your logo. Print the plain square beside the branded version at the same size. If a camera struggles to read the business card, that pair will quickly tell you whether to shrink the mark or look into the printing.

Suppose you're preparing a business card for an exhibitor. Someone at the stand wants to open the product catalog and save a link. There's room for a square measuring 24 millimeters on each side on the back of the card. The organizer wants the workshop emblem in the center. Let's follow this example from choosing a URL to approving the file. All dimensions refer to this particular card.

:::note Choose a place for the mark first
The most predictable print option keeps the code intact. Put the emblem above the caption outside the clear margin. If the client wants it inside the grid, prepare that version for comparison and keep the first one available.
:::

## What to encode to fit a business card

Start on a phone. Open the catalog page without signing in and try to find the product on display. The sales team might have sent a general store link with the relevant collection five pages in. Ask for a link directly to the collection. Now you can test the caption "View the lighting collection" literally.

Paste the complete URL, including HTTPS, into the link field. Check for a trailing space, a closing parenthesis from an email or a period copied from a sentence. Before generating the image, open the pasted address again in a separate window. Record the exact string beside the artwork name in the printer's job sheet.

A long URL with campaign parameters can require a denser grid. If the workshop has a website, discuss a short path on its own domain. Have it open the section directly or redirect to the long URL. In the second case, test both addresses. Whoever manages the site needs to know where visitors should go after the exhibition ends.

A third-party short link introduces a dependency on that service. Read the terms that apply after the trial period and check which domain a camera displays before opening the link. The contents of a printed static code stay the same. Control of the destination address lets you change the page later.

Sometimes a visitor needs the maker's phone number on the spot, somewhere with unreliable internet. Consider printing the number as ordinary text. You could encode a contact card directly in the QR code, in which case compare the new grid density and check how different phones interpret the contact fields. For our exhibition we'll keep the collection link and print a short address alongside.

Arrange the contact details on the back and print [the business card at actual size](../logotip-dlya-vizitki/). Keep a short address next to the square so a visitor can type it into a desktop browser.

## How to get two comparable files

For a trial, use a generator that accepts your own image and exports SVG, such as [QRCode Monkey](https://www.qrcode-monkey.com/). Choose URL, paste the address, keep black squares on white and create the first code. Download it, open it outside the generator and read it with a camera. Compare the displayed address with the brief.

Prepare a compact symbol. A full wordmark with a tiny tagline would have room for just a few strokes in the center of the code. See how a [symbol differs from a full logo](../vidy-logotipov/) or compare versions in the [catalog](../../logos/). For the workshop we'll take a simple lamp silhouette without lettering, hanging cord or thin rays of light.

![The same QR code before and after adding a central mark](/assets/blog/qr-kod-s-logotipom/example.webp "Both lead to the Trace Logos homepage. Scan them from the same distance, then move the screen farther away.")

If the generator lets you choose error correction, set it to H for the overlay experiment before saving either sample. If the setting is hidden, check the documentation for the mode used when a logo is added. You can't assume every application automatically picks H. For a precise comparison, start with a saved code at a known level and duplicate it in an editor.

Add the logo through the Add Logo Image section or place it over the grid on a separate layer in the copy. Look under the transparent parts of the drawing. If black squares show between strokes of the lamp, try a light backing. When assessing coverage, count the entire backing to its outer edge, including white margins in the original file.

Stack the two exports and toggle the top layer. The grids outside the emblem should match if you want to test the drawing alone. A generator may choose a new arrangement of dark cells when creating the second code. Both can store the same URL. For a controlled test, return to a copy of the first export and compare versions with the same pattern.

## Why you can't cover a quarter of the square

A small cell in the grid is called a module. A scanner locates the pattern, determines the grid position and reads module values. QR codes include extra information for data recovery. Reed–Solomon error correction works with groups of bits called codewords. In a QR code each codeword contains eight bits.

In its [explanation of error correction](https://www.qrcode.com/en/about/error_correction.html), the format's developer gives approximate figures relative to the total number of codewords. Use these to compare levels when choosing generator settings.

| Level | Approximate share of recoverable codewords |
|---|---|
| L | 7% |
| M | 15% |
| Q | 25% |
| H | 30% |

The same white square might cover several bits of one codeword or touch parts of different ones. Position matters. Parts of the grid also help the camera locate the code and interpret its structure. A failure at that stage might stop the scanner before it can use the recovery data.

:::warning Percentages don't determine logo size
A backing that covers a fifth of the width and a fifth of the height occupies one twenty-fifth of the area, or 4%. Subtracting four from thirty tells you nothing about the remaining error correction capacity. Even an exact area measurement answers only a geometric question.
:::

Preserve the three large corner squares and the light strips around them. Keep the alternating cells between markers intact. Look for small alignment squares inside the field. Their number and positions depend on the version, so even the geometric center can be occupied. If you're unsure which parts are functional patterns and which carry data, put the logo outside.

Higher correction takes space. Moving from M to H for one URL may increase the number of cells. In a fixed area on a business card, that makes each cell smaller. Compare both plain codes on paper before adding artwork. Sometimes shortening an address by a few characters helps most if that allows a smaller version.

## How to convert cells to millimeters

Standard QR codes come in [40 versions](https://www.qrcode.com/en/about/version.html). The first has 21 modules on each side, each subsequent version adds four and the last has 177. These numbers exclude the clear margin. The [sizing instructions](https://www.qrcode.com/en/howto/code.html) specify an empty strip at least four modules wide on all four sides.

Suppose our generator produced version 3. The grid is 29 cells across. Add four on the left and another four on the right. That gives 37 modules across the full width. Divide the available 24 millimeters by 37. Each cell measures approximately 0.649 millimeters. The white strip on either side will be about 2.59 millimeters wide.

Let's check the calculation in reverse. If the printer proposes a 0.6-millimeter module, the entire square with margins will take 22.2 millimeters. That leaves another 1.8 millimeters in our area. Centering it gives 0.9 millimeters on each side beyond the required margin. Leave that space empty until you've agreed on cutting tolerances.

Now imagine version 6 with a 41 × 41 grid. At the same module size of 0.6 millimeters the total width comes to 49 × 0.6, or 29.4 millimeters. The back of the card doesn't have that much space. You could reclaim some room from the caption, shorten the URL and check the new version or discuss smaller cells with the printer. Stretching the code on one axis would turn the cells into rectangles.

### How to tell whether the generator included margins

Open the export on a gray editor background. Select the whole object and compare its bounds with the corners of the large black squares. If the selection box follows the outer black edges, the file may lack the clear margin. Measure it out yourself. If there's transparency around the pattern, make sure the finished card has a plain light surface underneath.

For a raster sample, use a whole number of pixels per cell. At ten pixels per module, those same 37 modules need a PNG 370 pixels wide including margins. Zoom in and inspect the cell edges. When sharing artwork in a chat, send it as a document to preserve the original file. Our comparison of [PNG and JPG](../png-ili-jpg-chto-luchshe/) explains image compression differences.

## How to distinguish a printing problem from a design problem

Save a color version as a third file. Keep the background white and replace black with a dark brand color. If you'd like pale yellow, use it for the lamp or a heading outside the field. Check the print under the lighting you'll have at the stand. Watch how clearly you can see boundaries as you tilt a glossy card slightly.

If you've replaced square cells with round dots, go back a step and print a separate sample with dots as the only change. At equal widths an inscribed circle covers less area than a square. In small print the gaps between dots can change substantially. A comparison with black squares shows whether the detail is worth keeping.

:::danger Check the final file
Open the exact PDF accepted by the printer. Check that the emblem backing survived export and that crop marks or a caption haven't moved into the white margin. Get a proof at production size with the same finish. Cover the second code with an opaque sheet during scanning or the phone might choose the neighboring sample.
:::

Take two different phones and use their built-in cameras. For every sample, try a normal business card reading distance, then an angle and a shadow. Point the camera away between attempts. Record whether the address appeared on the first try, whether you had to move the card and whether the correct section opened. Record recognition and website loading separately.

If both samples work on a monitor and fail on paper, inspect physical size, ink spread and glare. If the plain version on the same sheet reads consistently, restore square cells and shrink the entire emblem backing. If recognition is immediate but the page requests a password, alert the catalog owner.

Agree on how many attempts are enough before reviewing results. For a stand demonstration the team might require three consecutive successful scans on each of two phones under ordinary lighting. That's an internal test condition. It can't guarantee performance with every camera. For mandatory machine-readable labeling, obtain the applicable requirements and testing procedure from the system operator.

### Making sense of an ambiguous trial

Imagine the test log. Near a window, both phones immediately found the address on all three cards. Under a lamp the first phone needed three attempts to read the plain square and the second never displayed a link. As soon as someone turned the card, both recognized the version with a logo. It's tempting to conclude that the emblem improved the result. But the glare moved at the same time as the artwork changed.

Put a sheet on the table with marks for the card corners. Swap samples one at a time, keeping the phone and lamp in position. Ask the printer for an identical sheet before varnishing. If the failure occurs only on gloss under direct light, discuss a matte area around the code and order a new proof with that finish. Redrawing the lamp inside the square is unlikely to help in this experiment.

Keep inconvenient results in the log too. Suppose the second phone recognizes the address easily up close but hunts for focus when the card lies under glass on the counter. Make a separate enlarged sign for the counter and test it from where visitors stand. The handheld card and the display sign will have different sizes with the same link.

## What to keep in the job folder

Save the original URL, plain code, approved version with the logo and a photo of the proof beside a ruler. Record the grid version, known correction level, overall width including margins and the date you checked the link. If someone later asks you to change the URL encoded in the pattern, make a new pair of samples. Even a small edit changes the pattern beneath the emblem.

For the business card in our example, run the final check at the stand. Hand the card to someone who wasn't involved and ask them to find the lamp on display. If they open the collection and save the right page, the card is ready for approval. A jar or bag raises another question. We cover curved surfaces, nearby seams and action labels in our guide to [QR codes in packaging design](../qr-kod-v-brend-dizajne/).
