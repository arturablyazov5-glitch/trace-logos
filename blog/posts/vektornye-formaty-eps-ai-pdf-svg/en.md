---
title: SVG, PDF, EPS, AI and CDR. Which Logo File to Send and How to Check It
description: Learn which tools open five vector formats and what changes in conversion. Inspect a logo package for a website, printed labels and a vinyl cutter.
tags: Formats, Basics, Tools
---

An archive has two files called Logo. One is a few kilobytes, the other several megabytes. Both have an SVG extension, open in a browser and look the same. You can cut one out of vinyl. The other contains a photograph of the finished sign. How do you know which one you received?

The most useful question when choosing a format is **what does the next person need to do with the drawing?** A developer needs to put it in a site header, a printer needs to check color, a plotter operator needs cutting paths and a designer needs to replace one word. Each operation has a suitable file and a quick check you can run before sending it.

## Which format to send to whom

All five formats in the table can store vector lines. Any of them may also contain a raster image. If the distinction is new to you, start with our comparison of [vector and raster graphics](../vektor-i-rastr-raznica/). The way the drawing is stored determines whether you can enlarge it to fill a shop window and adjust a single curve in a letter.

| File | How to open it | When to use it |
| --- | --- | --- |
| SVG | Browser for viewing, vector editor for changes | A mark for a site, interface or layout |
| PDF | PDF viewer, preflight tool for print checks | Page approval and delivery to a printer |
| EPS | Vector editor with EPS support | Exchange with a supplier who requests it |
| AI | [Illustrator](../../logos/design/illustrator/) | Continuing work on the original |
| CDR | CorelDRAW | Editing in the original application or sending to a familiar production shop |

The last choice can depend on the particular supplier. If a shop accepts a specific version of CDR, record the number alongside its contact details. If it prefers PDF and sends you export settings, use those. Two shops can produce identical labels with different file requirements.

## What you see when opening SVG as text

SVG stores an image description in XML markup. Open a copy of your own logo in a text editor. In a simple drawing you might find a few lines with `path`, `circle`, `rect` or `polygon` elements. These define paths, circles, rectangles and polygons. A complex path will have a longer list of coordinates, though you can do the first check without reading every number.

Search for `image`. [This SVG element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image) can include another picture. If the `href` value starts with `data:image/png;base64` followed by a long string of characters, the file contains PNG data. A name like `photo.jpg` may mean the drawing needs a separate file. A photo available on the creator's computer might be missing on the recipient's machine.

![A flower with path nodes and one in an image frame](/assets/blog/vektornye-formaty-eps-ai-pdf-svg/example.webp "If the SVG contains an image element, check what it loads. It could be a bitmap.")

Finding one image still leaves the rest of the logo to investigate. Imagine a round mark over a photograph of fabric. The file could contain vector lettering and a photo underneath it. Select the image in an editor and temporarily hide it. If the whole name remains and you can edit the outlines, ask for a separate copy of the clean mark. If the name disappears too, look for the original lettering.

The reverse mistake is possible too. A client finds a `path` and assumes they have vector artwork. It turns out the only path is a frame that crops a photograph to a circle. After inspecting the code, check the actual object the next person needs. Our guide to [opening SVG files](../chem-otkryt-svg-fajl/) lets you explore the structure of your own file.

### Why the logo has extra space around it on the site

Suppose the mark consists of paths but looks half the size of its neighbor in the site header. Look at the selection box. If there's lots of empty space around the drawing, inspect the `viewBox`. Four numbers define the origin and dimensions of the rectangle the SVG maps into the available area.

A file with `viewBox="0 0 200 200"` might have artwork occupying only the central 100 × 100 square. Display the entire area in a 40 × 40 pixel box and the visible drawing takes up only 20 × 20. Increasing the width on the website enlarges the margins too. Ask the designer how much space the brand guidelines require. For a trimmed copy, fit the page to the drawing and leave enough room for projecting strokes.

After [adding SVG to the site](../kak-vstavit-svg-na-sajt/), compare the result with the original on light and dark backgrounds. An accidental white backing shows up immediately on the latter. Check the [optimized version](../kak-optimizirovat-svg/) after reducing file size too. If part of the lettering disappears, go back to the previous copy and find the stage where it happened.

## Why an approval PDF and a print PDF can be different

Picture a page with a photograph of a branded box at the top and the label dimensions written below. That PDF works for discussion with the client. Send it to the printer asking for a single label and the operator has to work out which part of the page is the artwork, where the paper ends and where to find the drawing at actual size.

Prepare a separate print document to the supplier's specifications. Ask about trim size, how much background should extend beyond the edge, accepted color settings and font requirements. If the printer specifies a particular PDF/X standard, pass the full designation to the person saving the document. A request for "a print PDF" leaves those questions open.

Check the page dimensions in document properties. If you're printing a sample at home, choose actual size and hold a ruler against the result. A fit-to-page setting can change the scale. A home print helps you assess letter size and margins. Check production colors with the printer on a proof using the chosen material.

An entire PDF page can consist of one photograph. Zoom in and you'll see individual pixels if the resolution is low enough. A crisp image at high magnification still leaves the question of paths open. Ask the printer to check object types and image resolution in a preflight tool. Our guide to [logos for print](../logotip-dlya-pechati/) covers more of the requirements.

## When EPS is useful and what happens to transparency

EPS stands for Encapsulated PostScript. You'll encounter it in older illustration libraries and at shops with workflows set up to receive it. If a supplier asks for EPS, find out whether they'll place the artwork in another document, edit lines or send them to a cutter. Those three operations can call for different versions of the same symbol.

The [EPS saving guide](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-eps-format.html) explains compatibility, font and transparency options. Pay attention to a translucent shadow crossing colored lettering. Preparing a drawing for exchange can split it into smaller areas and turn some into raster images. The result might look similar while the operator still needs a continuous line.

Have the recipient open the export in their actual application. Compare the area where the shadow meets the letters and see whether the required boundary can be selected. For cutting, send a separate copy without shadows. If a client has only an EPS and wants the logo on a website, open a copy in a compatible editor, save an SVG and inspect the drawing in a browser.

## What AI and CDR preserve for the next designer

In [AI format](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-illustrator-ai-format.html), [Illustrator](../../logos/design/illustrator/) can preserve artboards, layers, editable text and effects. [CDR](https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html) is the working format for CorelDRAW. An original becomes valuable when you have to change a shop address, add a word in another language or recover a version for dark packaging.

Check this on a copy. Try placing the cursor inside the address and replacing a digit. If the editor selects only a collection of nodes, someone has already converted the text to outlines. The finished lettering will keep its shape on a computer without the font, though changing a digit will require drawing it or resetting the line.

:::tip Keep two versions of the lettering
Save the working document with editable text and a note identifying the font. To deliver a finished logo, you can save a copy with outlined letters. If the designer drew the lettering by hand, ask for the original paths. There may be no corresponding font file at all.
:::

Before closing the job, open the working file in a new folder and see whether it requests missing images. Even with all linked files present, you could lack the font. Ask the designer for its name, version and a way to buy a license if you plan to edit the text yourself.

If the archive contains only outlined lettering, ask for a separate working file with live text. In the [Illustrator logo tutorial](../kak-sdelat-logotip-v-illustrator/), look for the move from typing the word to editing individual points. Beyond that point you can no longer replace a letter from the keyboard.

## How to check one package for a website, a label and a shop window

Imagine a florist called Stem has an oval emblem with lettering, a fine sprig and a shadow. The developer needs a drawing 120 pixels wide. The printer is preparing a round label 45 mm across. A sign maker will cut a meter-wide name from white vinyl. Each sends the same email asking for "the logo in vector format."

Open the master file first. Hide the background and shadow. In our example the sprig has a stroked centerline and the leaves are closed shapes. The name is live text. Keep the master separately and make three copies so changes to the window lettering don't end up on the site.

**Web version.** Place the SVG in the header at its intended width. If tiny veins disappear, remove them from the compact version and keep the leaf shape. For a listing on a platform that accepts only raster images, make a transparent [PNG from the SVG](../kak-konvertirovat-svg-v-png/). Save it at the size the platform requests. You have the original, so there's little reason to enlarge a small copy for another page.

**Printed label.** In this example the printer asks for two millimeters of bleed on each side. For a circle 45 mm across, the background needs a diameter of 49 mm. The outer edge of the background and the cut line now differ. Ask where the printer expects each one and check that the guide won't print on the label. Restore the shadow in this version only and compare the PDF with a proof.

**Shop window.** The sign maker needs the edges of every letter. Send the sprig as a single centerline and the cutting software might see one pass of the blade down the stem. A strip of vinyl needs both edges. After talking to the operator, convert the stroke to a closed outline on a copy and inspect the base of each leaf. Internal boundaries left at a join could cause the blade to split a whole leaf into pieces.

Check the openings in letters and ask the operator for a cut preview. Look out for duplicate paths lying exactly on top of each other. They're difficult to spot from the fill on screen, yet the cutter might pass over one area twice. Confirm dimensions, units and which side of the glass gets the vinyl. Agree on who mirrors the lettering for installation on the inside.

## How to compare a conversion with its original

Make a reference image of the working version and reopen the export in a different application. If you're preparing an icon for a layout, check how the [logo imports](../kak-vstavit-logotip-v-figma/) into [Figma](../../logos/design/figma/). Give both pictures the same width and place one over the other. Temporarily lower the opacity of the upper one. A double edge around the whole drawing suggests the export changed the bounds or scale.

If a single word differs, check which font the receiving program selected. If one photo shifted, compare its position with the frame that crops it. A white rectangle behind the entire picture is easier to spot with a temporary colored background. Remove that background and restore the original opacity after checking.

Suppose two letters on the sign have lost their openings while the reference still shows them. Inspect them in outline view. If the inner boundaries remain, the problem may be how the editor fills a shape with holes. If the lines vanished, repeat the export from the previous copy. It's easier to undo one step here than cut all those openings by hand.

Save the reference picture beside the file you sent. It lets the recipient flag differences before printing or cutting even without your application.

For large window lettering, add one dimension someone can verify independently. For instance, specify the distance from the left edge of the first letter to the right edge of the last. If your width included a shadow or empty margins, the operator can catch the discrepancy when laying out the outlines alone.

## What to do if a picture is all you have

Look through old emails from the printer first. A business card PDF might still hold vector lettering even if the website has carried a tiny PNG for years. Check that the design matches the current version. If you can't find a suitable original, you can [convert the picture to vector paths](../kak-perevesti-logotip-v-vektor/) by tracing it automatically or drawing by hand. Compare letter shapes, openings and sharp tips with the clearest available sample.

Put the working file, three checked versions and a small labeled picture in the delivery folder. Names like "website," "45 mm label" and "1000 mm window" tell staff which drawing to send to a supplier. When the sign changes, the next copy can come from the original again, complete with editable lettering, the shadow and every vein on the leaves.
