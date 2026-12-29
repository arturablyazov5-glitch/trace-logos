---
title: A Logo for an Email Signature — How to Insert It So It Doesn't Break
description: How to add a logo to an email signature: why you can't use SVG, what size and format to choose, how to avoid a white background and a "broken" image. A practical breakdown for Gmail, Outlook, and mail clients.
tags: Logo, Email, PNG
---

An email signature is a small but noticeable brand showcase: every recipient sees it, often several times in a thread. And it's in email that a logo breaks most often: sometimes it doesn't display at all, sometimes it grows a white rectangle, sometimes it "weighs" more than the email itself. All these troubles have one cause — email isn't built like a browser, and it's the most finicky environment for images of all. So a signature logo must be prepared based not on "what's prettier" but on what email is even capable of showing.

## Why a logo breaks in email

To understand what to do, we first have to see why it breaks. Different mail clients — Gmail, Outlook, Apple Mail, mobile apps — show messages their own way and heavily cut capabilities, and hence four typical failures. The first: SVG doesn't display. Most clients, especially Outlook-based ones, don't render [SVG](../svg-ili-png-dlya-logotipa/), and the recipient sees empty space instead of the mark. The second: a white rectangle — if the logo is on an opaque background, a white block appears around it in a dark email theme. The third: a "broken" image — if the logo lives at an unavailable link, a broken-image icon shows instead. And the fourth: a heavy file — a large [PNG](../png-ili-jpg-chto-luchshe/) bloats every email (on weight — in [how to reduce PNG weight](../kak-umenshit-ves-png/)).

The trap of email is that the author sees their own signature as perfect — in their client, on their screen, in their theme. But recipients open it in a dozen different programs, and there surfaces what the author didn't see: in corporate Outlook the mark vanished, on a colleague's dark theme a white stamp lit up around it, on a phone the image didn't finish loading and hung as a "broken" icon. That's exactly why a signature can't be judged "on your end": what works on one screen says nothing about how others will see it — and hundreds of people see it.

## What format and size to choose

Each of these failures directly suggests the solution. Since SVG doesn't display, the format taken is raster — a **[PNG](../png-ili-jpg-chto-luchshe/) with a transparent background**: it opens everywhere and gives no white backing (if you need effects or a photo, JPG is possible, but without transparency; the difference — in [PNG or JPG — which is better](../png-ili-jpg-chto-luchshe/)). Since a heavy file harms, the size is kept small: a height of 100-200 pixels is usually enough, and the image is prepared for the real display size, not a giant one — the same principle as in an [adaptive logo](../adaptivnyj-logotip/), and also care for [weight](../ekologichnyj-veb-dizajn/). And for the mark to stay crisp on dense screens, the PNG is exported at 2× the needed size and a smaller size set in the signature markup.

:::warning Don't insert SVG into a signature
The most common mistake is taking the "correct" vector [SVG](../svg-ili-png-dlya-logotipa/) and inserting it into a signature, since for a website vector really is better. But on your screen it shows, and for half the recipients — not, because their mail client doesn't understand it. For email the logo is always exported to [PNG](../png-ili-jpg-chto-luchshe/); SVG meanwhile is kept as the source from which a PNG of the needed size is made. The same rule works here as everywhere: the format is chosen for the environment, not the other way around.
:::

## Transparent background and dark mode

The background deserves separate attention, because many read email in a dark theme, and that's two traps at once. A transparent background is mandatory — otherwise a white rectangle appears around the mark (how to get it, in [a logo with a transparent background](../logotip-s-prozrachnym-fonom/); and if there's no ready version, the background is removed, as in [how to remove a background from an image](../kak-ubrat-fon-s-kartinki/)). But a transparent background alone isn't enough: a dark logo on a dark email background will simply vanish, so a light version is needed — the same principle as in [a logo for dark mode](../logotip-dlya-temnoj-temy/). A universally safe option is a mark with a contrasting outline or on a neutral backing of the signature itself, which reads on both light and dark.

## How to insert a logo into a signature

When the file is ready, the actual insertion remains, and it's done in steps. First you export a PNG of the needed size with a transparent background. Then you place the image — either upload it to reliable hosting and insert via an absolute link, or add it through the mail client settings. Next you set a link so the logo is clickable and leads to the website. You must add alt text — in case the image doesn't load, the recipient at least sees the brand name instead of a broken icon. And at the end you check the result in different clients: send a test to Gmail, Outlook, and mobile mail, in light and dark themes — because email is exactly the environment where "it works for me" guarantees nothing.

:::tip Match the signature to the brand
The logo, colors, and font in the signature must match the rest of the brand — website, business card, social — because a signature is seen more often than much else. A mismatch in details here destroys [consistency](../soglasovannost-brenda/) no less than different mark versions on different site pages. A signature is as much a touchpoint as a [favicon](../favicon-v-poiske-i-nejrosetyah/) or an avatar, and it deserves the same care.
:::

## The short takeaway

A logo for an email signature breaks most often because email is the most finicky environment for images: different clients cut capabilities, don't show SVG, and behave differently with the background. Hence all the solutions: the mark is taken as a [PNG](../png-ili-jpg-chto-luchshe/) with a [transparent background](../logotip-s-prozrachnym-fonom/) (not [SVG](../svg-ili-png-dlya-logotipa/)), small in size and light, made clickable, and given alt text. Dark mode is planned for and a light version prepared, and before use the signature is tested in different mail clients. And its style is kept unified with the brand — part of [consistency](../soglasovannost-brenda/).

You can download a logo, make a light version, and export a PNG for a signature in the [Trace Logo's catalog](../../logos/).
