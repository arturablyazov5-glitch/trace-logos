---
title: Watermarking Photos — Placing a Logo So It Protects Without Ruining
description: How to watermark photos — opacity, size, placement, batch processing. What a watermark actually protects and what's an illusion.
tags: Watermark, Logos, How-to
---

A photographer signs their shots, a shop stamps its logo on product photos, a channel author marks memes that will spread without credit anyway. A watermark is the most accessible way to say "this is mine". But it's usually done in one of two extremes: a tiny corner signature cropped away in a second, or a grid across the whole frame that kills the picture itself. Let's place the mark intelligently — and talk honestly about what it actually protects.

:::note TL;DR
The working formula: **a semi-transparent white or black logo** (30–50% opacity), sized at 5–10% of the frame, in a zone that **can't be cropped away** — near the semantic center or on the subject's edge. Legally the mark creates no rights (you own them anyway), but it fixes attribution, deters lazy theft and — the business point — works as free advertising when reposted.
:::

## What a watermark is really for

The motives matter, because execution follows them:

1. **Attribution in reposts.** Images live their own lives online: a meme or product photo will spread without a link to you. The mark is the only signature that travels with the picture. That's **marketing**, not protection: a recognizable mark on a viral image is free brand impressions.
2. **A psychological barrier.** A thief picks the unmarked picture next door — because it's easier. A watermark won't stop determined theft; it stops the lazy kind.
3. **Proof of authorship.** In a dispute, a marked copy is an argument (though source files and metadata weigh more).

:::warning What a watermark does NOT do
It doesn't "register copyright" — rights arise automatically at the moment of creation; the mark adds nothing legally. It doesn't stop AI tools and determined people: standard watermarks are removed in seconds. It doesn't replace a contract when delivering photos to clients. See it soberly: a signature and an ad, not a safe.
:::

## The formula

### Opacity: 30–50%

A fully opaque logo argues with the photograph; at 30–50% the mark is visible on attention but doesn't block perception. For light photos — semi-transparent white; for dark — usually white as well; for busy frames — white with a soft shadow.

### Logo version: monochrome

A color logo almost always clashes with the frame's palette. The right version is **one-color**: white or black, no gradients, no fine detail. That's the monochrome variant every logo kit must include, covered in [the format guide](../v-kakom-formate-nuzhen-logotip/); missing it — make one in a minute by recoloring the SVG.

### Size: 5–10% of the frame

Smaller — invisible and croppable without loss; larger — it fights the picture. For social media, where photos are viewed on phones, stay near the upper bound.

### Placement: where cutting hurts

The corner is the worst spot: a two-percent crop removes the mark without a trace. The working zones are **on the main subject's edge** or in the lower third near the center: removing the mark from there damages the photo visibly. For product shots the classic is under the object; for panoramas — along the bottom edge, repeated.

### The repeating pattern — for previews only

A grid of translucent logos across the frame fits one scenario: **pre-purchase previews** (stock sites, photographers before payment). You can sell with such an image; nobody can use it. Final publications aren't pattern-marked.

## Tools

**One photo:** any editor — [Figma](../../logos/design/figma/), [Photoshop](../../logos/design/photoshop/), even phone built-ins. Logo on top, white, 40% opacity, done.

**Batch:**

- **[Photoshop](../../logos/design/photoshop/):** record an Action → File → Automate → Batch over a folder.
- **[Lightroom](../../logos/design/adobelightroom/):** watermarking right in export settings — the photographer's path.
- **Online batch services:** fast, but remember you're uploading photos to someone's server.
- **Command line:** ImageMagick stamps a thousand photos in one command (`magick photo.jpg logo.png -gravity southeast -compose over -composite out.jpg`).

The overlay source must be a transparent PNG or an SVG: a JPG with a white box turns the watermark into a patch — [here's why](../logotip-s-prozrachnym-fonom/).

## Alternatives and additions

- **Metadata (EXIF/IPTC):** write authorship into the file's fields — invisible and useful as evidence, though social networks often strip it.
- **A caption credit** — the mandatory minimum where a mark is inappropriate (art, portfolio).
- **Invisible watermarks** (steganography) — commercial services exist for serious licensing businesses; overkill for everyday needs.

## In short

A watermark is a signature and free advertising, not armor: a monochrome logo at 30–50% opacity, 5–10% of the frame, placed where cropping can't reach. Set up batch stamping once — and mark everything that leaves for the internet.

The easiest way to get a monochrome mark is from a vector: download the SVG in our [logo catalog](../../logos/), recolor it to white right on the page — and your watermark is ready.
