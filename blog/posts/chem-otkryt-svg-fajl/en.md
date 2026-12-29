---
title: How to Open an SVG File — Viewing and Editing on Any System
description: SVG won't open or shows as text? Every way to view and edit SVG on Windows, macOS and mobile — from the browser to Figma and Inkscape.
tags: SVG, Tools, How-to
---

You downloaded a logo, clicked the file — and instead of a picture, a text editor opened with a wall of baffling code. Or the system just asks, bewildered: "what should I open this with?" The first thought is that the file is broken. But it's fine, and the whole confusion grows from one property of the format worth understanding once and for all: **an SVG is both a picture and text at the same time**. Once that settles in, the "what do I open it with" question splits into two simple ones, each with an obvious answer.

:::note TL;DR
**Just view it** — drag the SVG into any browser: [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Yandex Browser](../../logos/search/yandexbrowser/). **Edit it** — [Figma](../../logos/design/figma/) (free, in-browser), Inkscape (free, offline) or [Illustrator](../../logos/design/illustrator/). **Opened as text** — not a breakage: an SVG is text; the system just tied the extension to a text editor.
:::

## Why SVG opens "as code"

Let's start with that wall of code, since it scares people most. An SVG is an XML document: inside are `<svg>`, `<path>`, `<circle>` tags with shape coordinates. A browser reads these tags and draws a picture; a text editor honestly shows them as text — because to it, that's what they are. Neither is wrong; the system just sent the file to the wrong program on double-click.

Hence the fix, with no "conversion" whatsoever: right-click the file → "Open with" → pick a browser → check "Always open with this app." The file doesn't change by a single byte — only the program the system shows it in does. And now that it's clear nothing is broken, let's split the two tasks.

## Task one: just view it

If you only need to see the logo, the most universal viewer is already on your device — the browser.

Drag the file into a [Chrome](../../logos/search/chrome/), [Safari](../../logos/search/safari/), [Firefox](../../logos/search/firefox/) or [Yandex Browser](../../logos/search/yandexbrowser/) window — the picture appears instantly, and the mouse wheel zooms it in with no loss of sharpness (the whole point of vector). It works the same on any system, so what follows are just per-platform shortcuts faster than dragging.

- **[Windows](../../logos/tech/windows/) 10/11.** Explorer doesn't always show SVG thumbnails — it depends on installed extensions. If there are none, the browser is safest; or install a free thumbnail extension from the Microsoft Store, and an icon folder becomes visible without opening each file.
- **macOS.** Easiest here: press space on the file in [Finder](../../logos/system/finder/) — Quick Look shows the SVG out of the box. [Preview](../../logos/design/preview/) opens it too, but for viewing only: on save it turns vector into raster.
- **Phone.** Both iOS and Android open SVG in the built-in browser — send the file to yourself in a messenger and tap it. No separate app needed.

For a single file you don't even have to leave this page — drop it into the box below. Everything runs in your browser: the file is never uploaded, and you immediately see its dimensions, its source code and whatever is wrong with it.

:::widget svg-viewer
:::

The "Image / Code" switch is the most telling part: one press turns the same file from a logo into markup and back. That is the dual nature that makes an SVG open as a picture one moment and as a wall of code the next. And the notes under the preview answer the question this whole article is about: if the file didn't open, or looks off, they say exactly why.

Viewing covers a good half of cases. But if the logo needs recoloring, cropping or a shape fix, the browser isn't enough — and here the second half of SVG's dual nature comes in.

## Task two: edit it

Since an SVG is also text describing shapes, it can be changed. The tool depends on how deep you go.

### Figma — free and no install

For 90% of logo tasks [Figma](../../logos/design/figma/) is plenty: it runs in the browser and is free for personal use. Drag the SVG onto the canvas — it lands as a fully editable vector: recolor, reshape, delete elements, export back to SVG or PNG. A sensible entry point for anyone who just needs to fix someone else's logo without design skills.

### Inkscape — a free offline editor

When you need a desktop editor without internet, there's Inkscape ([Windows](../../logos/tech/windows/), macOS, Linux) — an open-source vector editor. SVG is its native format, with the fullest support of all: raster tracing, fine node work, color replacement across the whole file. The interface is less glamorous than [Figma](../../logos/design/figma/)'s, but in capability it rivals paid packages.

### Adobe Illustrator — the professional standard

If you already have [Illustrator](../../logos/design/illustrator/), install nothing extra — it opens and saves SVG. One nuance to remember: with a plain "Save As," [Illustrator](../../logos/design/illustrator/) adds service data and bloats the file. For the web, save via "Export As" with "Minify" checked — you'll get a clean, light SVG.

### A text editor — yes, really

And since an SVG is literally text, small edits are fastest right in the code, with no graphics editor at all. Change a color — find `fill="#FF0000"` and replace the value. Change the size — tweak `width` and `height` (or delete both: then the site's layout controls size via CSS, while `viewBox` holds the proportions). VS Code with a preview plugin makes it comfortable: code on the left, a live picture updating on the right.

So you don't hold all this in your head, here's the whole fork in one table, by task:

| Task | Tool | Price |
| --- | --- | --- |
| View | any browser | free |
| Recolor, tweak | [Figma](../../logos/design/figma/) | free |
| Serious offline editing | Inkscape | free |
| Professional work | [Illustrator](../../logos/design/illustrator/) | subscription |
| One-line edit | text editor | free |

Notice what's missing from the table — and that's no accident.

:::warning What NOT to open SVG with
- **Paint and the default "Photos"** — either won't open it or will rasterize on save, killing the vector.
- **[Photoshop](../../logos/design/photoshop/)** — opens it but immediately turns it to raster: it's a raster editor, vector doesn't survive there.
- **Word and PowerPoint** — you can insert an SVG into a document, but not edit the vector inside.
The logic is one: anything that turns shapes into pixels on save destroys the format's main property.
:::

## Common questions

SVG's dual nature spawns a couple of recurring questions — let's settle them so you don't guess.

**Why a black square instead of a picture?** Most likely the shapes have no fill set and the renderer used black by default, or the file uses CSS variables only the source site understands. Open it in [Figma](../../logos/design/figma/) — it shows the layer structure and the real colors.

**Is SVG safe?** From a trusted source — yes. But technically an SVG can contain scripts, so someone else's SVG from a random place shouldn't be inlined into your site — more in the article on [embedding SVG on a website](../kak-vstavit-svg-na-sajt/).

**How to open SVG in Word or PowerPoint?** Modern Office inserts SVG directly: Insert → Pictures → choose the file; basic operations follow (size, rotation, color change). Pre-2016 versions don't understand SVG — convert to PNG for them.

**An SVG from the internet won't open at all.** Check that the file itself downloaded: an HTML page often saves in its place ("Save link as" sometimes saves the page). Open it in a text editor: if it starts with `<!DOCTYPE html>`, it's a page — look for the direct `.svg` link.

## Is it safe to open someone else's SVG

One question comes before the choice of program: is it safe to open a file someone sent you. The format's dual nature works against the user here, because a text file can carry executable code. SVG permits `<script>` tags and event handlers inside, and a browser will run them.

In practice the risk splits in two. Opening the file locally by dragging it into a browser is nearly harmless: the script runs in the context of a blank page with nothing to steal. The dangerous scenario is different — inlining someone else's SVG into your own site, where the code gains access to the page and your visitors' data. So third-party files either get embedded with an `<img>` tag, which blocks scripts inside, or run through SVGO first, which strips script nodes. More on embedding methods in [the article on SVG on websites](../kak-vstavit-svg-na-sajt/).

## Where "broken" SVGs come from

Worth knowing separately why an outwardly correct file suddenly misbehaves — it saves hours of diagnosis. Every cause boils down to the "text describes the picture" link being broken somewhere:

- **Colors moved into CSS classes.** Some editors write colors into a `<style>` block with classes. The file is valid, but some programs (and old Office) ignore the styles — the picture goes black. Fix: re-save through [Figma](../../logos/design/figma/), which moves styles into shape attributes.
- **Live text instead of curves.** If a `<text>` tag stays in the SVG and the needed font isn't on the machine, the caption shifts or renders in a wrong font. A properly prepared logo stores text converted to curves.
- **External links.** SVG can reference images and fonts by URL — moving the file or losing internet makes those pieces vanish.
- **A cropped `viewBox`.** After manual edits, shapes can end up outside the visible area — the file looks empty though the data is there. [Figma](../../logos/design/figma/) shows all content, including what's off-frame.

## The bottom line

All of SVG's apparent fussiness is the flip side of its convenience: it's a picture and text at once, so you view it with what draws from tags (a browser) and edit it with what understands vector ([Figma](../../logos/design/figma/), Inkscape, [Illustrator](../../logos/design/illustrator/)). And "opened as text" is simply the format's nature. Unlike most graphics, working with SVG requires buying no program at all.

And the most common reason to open an SVG — just to change a logo's color — is handled with no editor at all: in our [logo catalog](../../logos/) the color editor is built right into every brand's page.
