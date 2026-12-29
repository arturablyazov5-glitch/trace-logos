---
title: A Logo for a Presentation — How to Insert It in PowerPoint and Google Slides
description: How to add a logo to a presentation: why SVG doesn't work everywhere, what format and size to choose, how to avoid a white background and blur on a projector. A practical breakdown for PowerPoint, Google Slides, and Keynote.
tags: Logo, Presentation, PNG
---

A logo in a presentation — on the title slide, in the corner of every page, on a partner diagram — must look crisp both on a laptop and on a huge projector screen. And in this "both here and there" lies the whole difficulty: what looked perfect on a monitor during prep may "drift" on the big screen in the room. Presentation software is finicky about graphics, so a logo must be inserted with the harshest showing scenario in mind, not with how it looks in your editor.

## Why a logo "blurs" or vanishes in a presentation

To choose a format, let's first figure out why the mark gets spoiled — there are three reasons, all tied to a presentation being shown on different screens. The first: raster blurs on a big screen. A small [PNG](../png-ili-jpg-chto-luchshe/) stretched across a whole projector slide loses crispness, because it has fewer pixels than the big screen demands (the mechanism is the same as in [why a logo looks blurry](../pochemu-logotip-razmytyj/)). The second: SVG doesn't insert everywhere — recent PowerPoint versions work with [SVG](../svg-ili-png-dlya-logotipa/), but old ones and part of Google Slides either don't understand it or lose effects. The third: a white background ruins the slide — a logo on an opaque backing leaves a white rectangle on a colored slide background.

It's especially galling that all this surfaces at the worst moment — on a big screen in front of an audience, when it's too late to redo. In the editor on a laptop the slide looks flawless, but the projector in the room stretches the image across several meters and exposes its every flaw: a small logo crumbles into pixels, a white backing flares as a rectangle on a dark background, an inserted SVG doesn't open on someone else's computer at all. So a presentation logo is checked not on your own monitor but mentally on the biggest and most foreign screen it might end up on.

## What format to choose

From these three reasons the format choice follows. The safest option is a **[PNG](../png-ili-jpg-chto-luchshe/) with a transparent background**: it opens in any program and lies on any slide background. So it doesn't blur on a projector, it's exported large — 2-3× bigger than needed on the slide — then there are enough pixels even for a big screen. [SVG](../svg-ili-png-dlya-logotipa/) gives perfect crispness at any size, but it's worth taking only where it's definitely supported: before an important show, check that it opens on the very computer you'll present from. And the source is kept in [vector](../vektor-i-rastr-raznica/) in any case: from [SVG](../svg-ili-png-dlya-logotipa/) you export a PNG for any slide in a minute, while the reverse is hard (why so — in [vector vs raster](../vektor-i-rastr-raznica/)).

:::warning Don't stretch a small PNG
The most common mistake is taking a 100-pixel logo from a site header and stretching it across the whole title slide. On a laptop it's still tolerable, but on a projector it turns into a blurry mess, because the software has nothing to show but enlarged pixels. Always take the mark at high resolution or in [SVG](../svg-ili-png-dlya-logotipa/), don't enlarge a small [PNG](../png-ili-jpg-chto-luchshe/) beyond its size — enlargement doesn't add detail, it only makes the pixel grid visible.
:::

## Transparent background and dark slides

The background deserves separate thought, because slides are rarely white. A transparent background is mandatory for overlaying on colored and photo slides (how to get it, in [a logo with a transparent background](../logotip-s-prozrachnym-fonom/)), or the mark arrives with a white rectangle that jumps out on a colored slide. If the slide theme is dark, a dark logo will vanish on it — prepare a light version, the same principle as in [a logo for dark mode](../logotip-dlya-temnoj-temy/). And keep full and compact versions of the mark handy so each slide corner gets a suitable one — it's the same [adaptive](../adaptivnyj-logotip/) approach, only applied to slides.

## How to place a logo on slides

When the versions are ready, composition remains, and here one rule works — uniformity. On the title slide the mark is placed large, but with air around it (clear space). In the corner of every slide — a compact version, unobtrusive and in the same spot on all slides, because a logo "wandering" around the corners destroys the sense of a coherent presentation. A unified size and position from slide to slide is part of the [consistency](../soglasovannost-brenda/) the viewer reads as neatness. It's most convenient to set the mark's position once — on the slide master: then the logo automatically sits the same on all pages, and on a version change it updates everywhere at once. It's the same reuse as in a [design system](../dizajn-sistema-brenda/): you don't place the mark on each slide by hand, risking a shift of a couple of pixels, but set the rule once — and at the same time you insure against a mismatch when several people edit the presentation. And if you show partner or client logos, take their official versions in [vector](../svg-ili-png-dlya-logotipa/), not murky pictures from search, and remember the [boundaries of using others' logos](../mozhno-li-ispolzovat-chuzhoy-logotip/).

## The short takeaway

A logo for a presentation must stay crisp both on a laptop and on a huge projector, and it's precisely because of this size spread that it's safest to insert it as a [PNG](../png-ili-jpg-chto-luchshe/) with a [transparent background](../logotip-s-prozrachnym-fonom/) at high resolution: so it opens in any program and doesn't blur on a big screen. [SVG](../svg-ili-png-dlya-logotipa/) gives perfect crispness but isn't supported everywhere, so it's checked before the show. Keep the source in [vector](../vektor-i-rastr-raznica/), prepare a light version for dark slides, and never stretch a small PNG. And place the mark the same on all slides — this supports [consistency](../soglasovannost-brenda/).

You can download a logo in SVG, make a light version, and export a PNG for slides in the [Trace Logo's catalog](../../logos/).
