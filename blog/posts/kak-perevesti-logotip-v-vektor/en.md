---
title: How to Vectorize a Logo — Tracing, Redrawing and When to Use Which
description: Only have a PNG or JPG of your logo but need a vector? Auto-tracing in Inkscape and online, manual redrawing in Figma, and honest criteria for choosing.
tags: Vector, Logos, How-to
---

The print shop wants "the logo in curves", the site builder wants SVG, and all you have is a PNG from a ten-year-old website. The source files vanished along with the designer. The situation is so common that "logo vectorization" is a standalone freelance service. Let's sort out when you can do it yourself in ten minutes, when it takes an evening, and when paying is the honest choice.

:::note TL;DR
Two paths. **Auto-tracing** (Inkscape, online tools): fast, but decent only on simple one-color marks with clean edges. **Manual redrawing** ([Figma](../../logos/design/figma/), [Illustrator](../../logos/design/illustrator/)): slower, but produces genuinely clean vectors. The rule: one-color mark without fine detail — try tracing; gradients, text, small details — redraw only.
:::

## First: are you sure the vector doesn't exist?

Before reconstructing from raster, spend ten minutes hunting the original — it exists more often than you'd think:

- **Email and archives.** Messages from the designer or studio, old cloud folders. Look for .ai, .eps, .svg, .pdf.
- **Vendors.** The print shop that made your business cards or the agency that built the site often keeps the vector.
- **Your own website.** The header logo may be an SVG — how to check and extract it: [how to download a logo from a site](../kak-skachat-logotip-s-sajta/).
- **A known brand?** Then the vector definitely exists in catalogs — our [vector logo catalog](../../logos/) holds hundreds of brands in SVG.

Check print artwork separately. A business card, brochure or proposal saved as PDF almost always keeps the logo as vector inside: open that PDF in [Illustrator](../../logos/design/illustrator/) or Inkscape and pull the mark out as an ordinary group of curves. The same trick works on decks — a PPTX unpacks as a zip, and the embedded images sit in the `media` folder in their original format.

A found original always beats any reconstruction.

## Path 1. Auto-tracing — 10 minutes

Tracing outlines pixel boundaries with curves by a formal signal: a change of color. The best free tool is **Inkscape**:

1. Open the PNG (File → Open).
2. Select the image → Path → **Trace Bitmap**.
3. One-color logo — Single scan (Brightness cutoff); multi-color — Multicolor with the color count matching the logo.
4. Adjust the Threshold while watching the preview: the goal is clean edges without ragged holes.
5. Apply → delete the source bitmap → Save As → SVG.

Post-processing is almost always needed: Path → Simplify (Ctrl+L) removes the excess nodes the algorithm placed on every pixel — otherwise the file weighs hundreds of KB (why that matters: [SVG optimization](../kak-optimizirovat-svg/)).

**Online alternatives** (vectorizer services) do the same without installing anything, minus fine controls and plus free-tier limits.

:::warning When tracing will fail
- **A small or compressed source.** From a 200×200 PNG or an artifact-ridden JPG the algorithm traces compression artifacts instead of the logo itself. Minimum for sane results: 500–1000 px on the long side.
- **Gradients.** Tracing shatters smooth transitions into dozens of stepped shapes.
- **Small text.** Letters lose their shape: serifs and hairlines merge into patches. Text is always re-typeset.
- **Photographic elements.** Not meaningfully vectorizable at all.
:::

## Preparing the source: half of tracing's success

Before feeding the PNG to the algorithm, spend five minutes on prep — the quality jump is real:

1. **Find the largest version.** Reverse image search often surfaces higher-res copies. Also check the brand site's web archive.
2. **Boost contrast.** Raise contrast and kill halftones at the edges — boundaries get easier to find.
3. **Clean the background.** Stains, watermarks and textures become extra shapes. Paint them white before tracing.
4. **Crop.** Keep only the mark in frame: everything else on the catalog page gets outlined along with it.
5. **For JPG — soften the artifacts.** A slight blur (Gaussian 0.5–1 px) paradoxically improves JPG tracing: the algorithm stops outlining compression blocks.

## Path 2. Manual redrawing — an evening

Prep rescues tracing where the mark is simple to begin with. No threshold saves a gradient, a hairline stroke or letterforms, so the second path takes over.

The honest reconstruction: the raster goes underneath, and shapes are rebuilt on top. In [Figma](../../logos/design/figma/):

1. Insert the PNG, lock the layer, drop opacity to 30–50%.
2. Build on top from geometric primitives: circles, rectangles, boolean ops (Union, Subtract). The pen tool (P) only for what geometry can't assemble.
3. **Don't trace the text** — identify the font (WhatTheFont, FontSquirrel Matcherator help) and re-typeset it. If the font is paid, pick a close free one.
4. Sample colors from large solid fills — or better, find the exact brand codes; [we cover how](../kak-uznat-cvet-logotipa/) in a separate guide.
5. Verify silhouettes: overlay your vector on the source and toggle visibility. Deviations show at edges and curves.
6. Export SVG — then assemble the full file kit per [the format guide](../v-kakom-formate-nuzhen-logotip/).

Sounds long, but a mid-complexity logo takes 1–3 hours even without experience. Bonus: you end up with a perfectly clean file — better than many "originals".

## Path 3. Ordering it

"Vectorization" on freelance marketplaces is cheap and takes 1–2 days. Order it when the logo is complex (gradients, illustration, lettering) and time is short. Send along the largest raster you found, the font name or a sample of it, the brand HEX codes if you know them, and the list of formats you need. Without that the contractor picks the font and colors by eye, and the mismatch surfaces at the print shop. Agree on revisions before the work starts: one or two silhouette iterations are included in the price with most contractors.

Check the delivery: curves (`<path>`), text outlined or the font attached, colors as exact codes. A single `<image>` tag inside means you got the same raster back in a different wrapper.

## Comparing the paths

| | Tracing | DIY redraw | Ordering |
| --- | --- | --- | --- |
| Time | 10–30 min | 1–3 hours | 1–2 days |
| Price | free | free | cheap |
| Simple mark | ✅ great | ✅ great | ✅ |
| Gradients, detail | ⛔ poor | ⚠️ patience | ✅ |
| Text | ⛔ blobs | ✅ re-typeset | ✅ |
| File cleanliness | ⚠️ needs cleanup | ✅ perfect | ✅ verify |

The last row is the one that matters: it explains why the fast path rarely ends up being the final one. Tracing returns a result in ten minutes, and cleaning it up to a usable file then takes as long as redrawing a simple mark from scratch.

## After vectorization: finishing to professional grade

Getting curves isn't the finish line. The polish checklist:

- **Simplify** (Ctrl+L in Inkscape) — remove per-pixel nodes.
- **True up the geometry.** Replace almost-circles with real circles, almost-straights with straights: the tracer doesn't know the arc was meant to be perfect — you do.
- **Close contours, sweep the dust.** Zoom to 800% — you'll find micro-shapes and contour gaps.
- **Assign exact colors.** Take the brand HEX from the guidelines or the source SVG instead of whatever the trace produced — [how to find it](../kak-uznat-cvet-logotipa/) is a separate guide.
- **Run the optimizer** — the final file gets several times lighter with [our SVGO guide](../kak-optimizirovat-svg/).
- **Overlay-compare with the original** — the last check before delivery.

## AI vectorization: the state of 2026

AI vectorizers deserve their own note — in a couple of years they've moved from demos to production work of a certain class. Models generating SVG from raster already handle flat marks of medium complexity decently: fewer "beads" on curves than classical tracing, meaningful shapes instead of blind pixel-outlining. The weak spots remain: text (always re-typeset), fine decorative detail and gradient transitions. The practical mode: run the AI variant alongside Inkscape and take the better of the two as the base for manual finishing. No tool cancels the finishing stage: the checklist above is identical for every path.

## FAQ

**Is an online "PNG to SVG converter" the same thing?** Yes — the same tracing, minus settings. And some services just wrap the raster in an SVG shell: the extension changes, the pixels don't. Check: open the result in a text editor; you should see `<path>`, while an `<image>` tag gives away the fake.

**Which files should I deliver after vectorization?** The minimum set: SVG for the web, PDF or EPS for the print shop, PNG on transparency for documents. Add a single-color version — fabric printing, engraving and stamps need a silhouette with no gradients. The full list is covered in [the format guide](../v-kakom-formate-nuzhen-logotip/).

**The logo isn't mine — may I redraw it?** For legitimate referential use (showing the brand in a deck, a bank icon in a list) — yes, but the redraw must be exact, with no distortion. The legal side in detail: [can you use someone else's logo](../mozhno-li-ispolzovat-chuzhoy-logotip/).

**How many nodes should a good vector have?** Benchmark: a simple mark — dozens, not hundreds. Open the result in Inkscape and press N (node editor): a curve beaded with points means unfinished tracing. A smooth arc takes 2–4 nodes.

**How do I redraw a gradient?** Eyedrop both end colors from the source and rebuild the gradient with the editor's tool — don't "repeat it in pixels". In SVG a gradient is a mathematical `<linearGradient>` with exact stops, cleaner than any trace.

## In short

Hunt for the original vector first — it exists more often than you think. Not found: a simple one-color mark — Inkscape Trace Bitmap plus Simplify; everything else — a manual redraw over a translucent source with re-typeset text. Either way, the final file is a clean SVG with exact brand colors.

For known brands, skip the whole process: our [logo catalog](../../logos/) already holds the official vectors: download the SVG and move on.
