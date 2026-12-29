---
title: How to Insert a Logo into Figma — SVG, Components and Common Mistakes
description: Three ways to add a logo to Figma — drag an SVG, paste from clipboard, import a PNG. Turning logos into components, and why raster is a bad idea.
tags: Figma, Logos, Design
---

Use the same SVG for all three methods below. For example, open the [Lenovo card](../../logos/tech/lenovo/) and choose the wide wordmark. In Figma, the quickest way to check the import is to select a shape inside the logo and enter vector edit mode. Anchor points show you have an editable path.

## Method 1. Drag the SVG file onto the canvas

Click **Download SVG** on the logo card, then drag the file from your downloads folder onto the canvas. Expand the imported layer in Layers, select a child shape and double-click it to check its anchor points.

## Method 2. Paste the SVG content

Click **Copy SVG** for the same variant, or open the SVG in a text editor and copy the full markup from `<svg>` to `</svg>`. Focus the Figma canvas and press Cmd+V on Mac or Ctrl+V on Windows. Select a path in the pasted logo and check that its fill is a color rather than an image fill. [Figma’s guide to copying SVG](https://help.figma.com/hc/en-us/articles/360040030374-Copy-assets-between-design-tools) covers pasting markup from the clipboard.

## Method 3. Insert the SVG from the Trace Logo’s plugin

Open the [Trace Logo’s plugin](https://www.figma.com/community/plugin/1643124536537861799/trace-logos), search for the same brand and choose the same SVG variant. Click its preview to insert it on the canvas. Open the inserted layer in Layers and select a vector path. Change its fill, then undo the change to restore the brand color.

If the source only has a PNG, import the largest transparent image you can get. In Figma it will have an image fill and cannot be edited point by point. See the [guide to transparent logos](../logotip-s-prozrachnym-fonom/) for export tips.

## Logos as components

If a logo appears more than twice (header on every screen, a bank list), componentize it:

1. Insert the SVG, tidy it up (a group with a sane name like `logo/sber`).
2. Ctrl+Alt+K / Cmd+Option+K — create component.
3. Place instances across the file: update the master, all copies follow.

Advanced: variants — the color and monochrome versions as switchable variants of one component. That's how partner and payment logos usually live in design systems.

:::tip Aligning logos of different proportions
A logo row (banks, partners, "trusted by") should never be width-aligned — a wide wordmark becomes giant, a square mark microscopic. Give them equal **height**, center-align, and manually shrink visually heavy marks by 10–15%. Optical alignment beats mathematical.
:::

## Common mistakes

:::danger Don't
- **Screenshot a logo off a website.** You get a blurry raster with a background. An SVG exists for almost any brand — find it.
- **Flatten someone's SVG needlessly.** The layers and groups in the original are structure you'll want for recoloring.
- **Stretch disproportionately.** Easy to grab one side by accident. Hold Shift or lock proportions in the panel.
- **Recolor to "almost brand" colors.** Brands have exact HEX codes — take them from the SVG or guidelines, not by eye; [here's how](../kak-uznat-cvet-logotipa/) in a separate guide.
:::

## Exporting back

[Figma](../../logos/design/figma/) exports the logo any way you need: select → Export → SVG for web, PNG at a multiplier for raster, PDF for print. For developers, hand over SVG, not PNG — embedding SVG gives crispness and flexibility; [the embedding guide](../kak-vstavit-svg-na-sajt/) covers the details.

## Logos in a design system: storing them right

If the project is bigger than one mockup, logos belong in a library, not scattered across pages:

1. **A dedicated "Logos" page** in the design-system file: full logo, mark, monochrome, inverse — each a component named `logo/<brand>/<variant>`.
2. **Variants via properties:** one `logo/sber` component with color (full/mono/white) and layout (full/mark) properties beats four separate components — switching happens in one click inside the mockup.
3. **Fixed-size slots:** wrap the logo in a fixed-height auto-layout frame (say, 32 px) — headers and lists align without manual fiddling.
4. **Don't detach instances** to recolor: wanting a different color means the component lacks a variant. Add it to the master and the change propagates everywhere.

The structure pays off at the first client rebrand: swapping the master updates a hundred screens in a minute.

## Fine points of handling third-party SVGs in Figma

- **The SVG landed as one flat layer.** The author flattened before export. Individual recoloring won't work — find a layered source (our catalog's SVGs keep their layers).
- **Colors won't change via Selection colors.** The SVG may define colors through style constructs [Figma](../../logos/design/figma/) doesn't map; re-copying as SVG and pasting back usually normalizes the structure.
- **The logo arrived giant or tiny.** The SVG had no width/height, so [Figma](../../logos/design/figma/) used the viewBox. Just set the size with Shift held — proportions stay.
- **Thin strokes drift when scaled down.** Check strokes are Inside the shapes; outside strokes misbehave under scaling. For small sizes, a version with slightly thicker strokes works better — which is exactly why brands keep separate small-size variants.

## FAQ

**How do I place a logo on all mockups at once?** You don't — and that's correct: make a component and place instances. Mass-pasting without a component is tech debt that fires at the first edit.

**Can [Figma](../../logos/design/figma/) animate a logo?** Prototyping animates transitions between variants (Smart Animate) — enough for simple reveals. Real motion means After Effects and Lottie export, covered in [the animated logo article](../animirovannyj-logotip/).

**Why is the PNG export blurry?** Check the export multiplier: 1x from a small frame yields a small file. Use 2x–4x or set an exact width in the Export field.

## In short

Import the SVG as a file, paste its markup, or insert it with the Trace Logo’s plugin. Once you can edit its paths, turn repeated logos into components and export SVG for handoff.

The quick vector source is our [logo catalog](../../logos/): hundreds of brands in SVG with one-click code copy — then Ctrl+V into [Figma](../../logos/design/figma/). For emoji in mockups there's a [separate catalog](../../emoji/) with high-res Apple and Google PNGs.
