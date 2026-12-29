---
title: How to Remove a Background From an Image — 6 Free Ways
description: How to delete the background from a logo or photo: online tools, AI, Figma, Photoshop, built-in macOS and iPhone features. Step by step, free.
tags: How-To, Formats, Tools
---

The logo arrived on a white badge but you need it transparent. The product photo has a warehouse behind it but you need a clean catalog shot. Removing a background is one of the most common graphics tasks, and in 2026 it takes seconds: neural networks cut out objects more accurately than hand work. Here are six working methods — from a button on your phone to professional tools — plus the file formats that won't lose your transparency.

:::note TL;DR
Fast paths: **iPhone/Mac** — background removal is built into the OS (long-press the subject / Quick Actions); **online** — services like remove.bg and Adobe Express cut backgrounds with AI for free; **[Figma](../../logos/design/figma/)** and **[Photoshop](../../logos/design/photoshop/)** — when you need control. Save only to **PNG**, **WebP** or **SVG**: JPG does not support transparency.
:::

## First things first: what to save the result as

The most painful mistake: carefully cutting the background and saving as JPG — the format has no transparency, so the cut area becomes white fill. The rules are simple (details in [PNG vs JPG](../png-ili-jpg-chto-luchshe/)):

| Format | Transparency | When to use |
| --- | --- | --- |
| **PNG** | ✅ | the universal choice for photos and logos |
| **WebP** | ✅ | for websites — lighter than PNG |
| **SVG** | ✅ | vector logos only |
| **JPG** | ⛔ | never for background-free images |

If your task is specifically a transparent logo, we have a dedicated guide: [logo with a transparent background](../logotip-s-prozrachnym-fonom/). And famous brand logos are easier to download than to cut out — our [catalog](../../logos/) has them in SVG and PNG, background-free.

## Method 1. iPhone and iPad — long press

Since iOS 16, background removal is built into the system:

1. Open the image in Photos.
2. Press and hold the subject — the system traces it with a shimmering outline.
3. Choose **Copy** or **Share → Save Image** — the subject is saved as a transparent PNG.

Also works in Safari on web images. Quality on photos with a clear subject is excellent; complex backgrounds and translucent objects (glass, hair) may produce artifacts.

## Method 2. Mac — Quick Actions and Preview

On macOS the same neural network is available right in Finder: right-click a file → **Quick Actions → Remove Background**. A background-free PNG copy appears next to the original. The alternative is the [Preview](../../logos/design/preview/) app: its Instant Alpha (magic wand) tool selects and deletes flat-color backgrounds manually.

## Method 3. Online AI services

If all you have is a browser, online tools will do it: remove.bg (the benchmark for photos), Adobe Express, Canva (with free-tier limits), PhotoRoom and dozens of others. The flow is identical everywhere: upload → the AI cuts the subject in seconds → download a PNG.

:::warning Two catches with online services
**Resolution.** Free tiers often return a downscaled result (e.g. 0.25 megapixels at remove.bg) and sell the full size. Check the dimensions of what you downloaded.
**Privacy.** You are uploading the image to someone's server. Fine for a logo from the internet; for a passport or an unreleased design use local methods (iPhone, Mac, Figma).
:::

## Method 4. Figma — control, for free

[Figma](../../logos/design/figma/) now ships a built-in AI **Remove background** tool: select the image on the canvas, hit "Remove background" from the actions menu or the image's inline toolbar — no plugin needed, resolution and layers stay intact. Right next to it is **Boost resolution**, an AI upscaler for blurry images. Catch: these AI tools require a paid plan (Professional/Organization/Enterprise) with a Full seat and AI enabled. On the free tier, a plugin like Remove BG or Background Remover (find it in the plugins menu) still does the job — or, for logos on a white badge, a no-plugin trick: the **Multiply** blend mode makes white visually transparent on light layouts, though that's camouflage, not removal. For logo workflows in Figma see our guide: [how to insert a logo into Figma](../kak-vstavit-logotip-v-figma/).

## Method 5. Photoshop — when the edge must be perfect

[Photoshop](../../logos/design/photoshop/) remains the choice for hard cases: hair, fur, translucent edges, shadows you want to keep. For a quick result, one button does it: with a pixel layer selected, the Properties panel (Window → Properties) has a Quick Actions section with a **Remove Background** button — the AI finds the subject and builds a layer mask in a couple of seconds.

To refine the result by hand:

1. **Select → Subject** — AI builds the selection in one click.
2. Refine with **Select and Mask**: the radius and feather sliders fix harsh outlines.
3. Add a layer mask — the background is hidden, not deleted: any mistake is fixable with a brush on the mask.
4. **Export → PNG** with transparency.

Free alternatives in the same class: GIMP (Foreground Select) and the online Photopea, which mirrors Photoshop's interface almost completely.

## Method 6. For logos — convert to vector

If the background you're removing belongs to a logo, raster methods are a half-measure: even a perfectly cut PNG stays raster and [blurs when scaled](../pochemu-logotip-razmytyj/). The proper fix is vector tracing: the shapes are redrawn as curves, the background disappears by definition, and the result scales infinitely. How to do it in [Illustrator](../../logos/design/illustrator/), Inkscape or online — in [how to vectorize a logo](../kak-perevesti-logotip-v-vektor/).

## Which method to pick

- **A photo subject, need it fast** → built-in iPhone/Mac tools or remove.bg.
- **Lots of product photos** → PhotoRoom / Photoshop actions — batch processing.
- **A tricky outline (hair, glass)** → Photoshop or GIMP by hand.
- **A brand's logo** → don't cut it out, download it ready-made: thousands of logos in our [catalog](../../logos/) already have transparent backgrounds — see [how to download a logo properly](../kak-skachat-logotip-s-sajta/).
- **Your own logo on a badge** → [vectorize it](../kak-perevesti-logotip-v-vektor/) once and forget the problem.
