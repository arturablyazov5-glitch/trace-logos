---
title: App Icons — iOS and Android Sizes, Rules and Mistakes
description: Making an app icon from a logo — 1024×1024 for the App Store, 512×512 for Google Play, Android adaptive icons, corner radii and common failures.
tags: Icons, Apps, Design
---

An app icon is the smallest brand carrier and, at the same time, the most loaded. People find your app on the screen by it, among fifty neighbors. People decide to install by it in the store, where competitors sit right beside it. And all of this on a couple of square centimeters. From that single fact — tiny size under huge load — follows literally every rule below, including the fact that [Apple](../../logos/tech/apple/)'s and [Google](../../logos/search/google/)'s requirements are in places directly opposite.

:::note TL;DR
You prepare one master file **1024×1024 with no rounded corners and no transparency** — everything is assembled from it. iOS: the system rounds the corners itself, transparency is forbidden. Android: an adaptive icon of two layers (background + foreground), with the mask shape set by the device. And the main test everything serves: the mark must fill the center and survive at 48 pixels.
:::

## One master file that everything is built from

Let's start with the good news, because it removes the main fear. You don't need to hand-cut dozens of sizes for each screen: [Xcode](../../logos/dev/xcode/), Android Studio and cross-platform builders (Expo, Flutter) generate the whole set from one source. Your job comes down to one thing — the right master.

| Platform | What to prepare | Size |
| --- | --- | --- |
| App Store (iOS) | master icon | 1024×1024 PNG, no transparency |
| iPhone/iPad | generated from the master | 60–180 px sets |
| Google Play | store icon | 512×512 PNG |
| Android (device) | adaptive: background + foreground | 108×108 dp (safe zone 66 dp) |

Since everything grows from one file, you need to understand how each platform wants to see it. They want different things, and both have solid reasons.

## iOS rules: the system does it for you

iOS takes the uniform look of on-screen icons on itself and lifts that job off the developer. Hence all the bans, each logical if you remember the OS applies the final trim itself:

- **Don't round the corners yourself.** The system applies its signature superellipse mask automatically. Send it pre-rounded and you get double rounding with corner artifacts.
- **No transparency.** The background must be filled: the App Store will either reject transparent areas or fill them black.
- **No text** — except when the text is the mark. Small captions in an icon are unreadable and look amateur.
- **Dark and tinted versions (iOS 18+).** The system needs dark-mode variants, so think in advance about how the mark lives on a dark background.

Android starts from the exact opposite idea, so it demands a different master.

## Android rules: an icon of two layers

If iOS decides for itself how to crop the icon, Android since version 8 goes further: it **splits the icon into two layers**, background and foreground, then applies the mask itself: a circle, a rounded square, a "teardrop," plus it animates the layers with parallax. The developer doesn't know in advance which shape a user's device will pick, and from that ignorance follow three rules:

- **The mark goes in the safe zone only.** Of a 108 dp canvas, the central 66 dp is guaranteed visible. Keep everything important inside that circle, or the mask clips the edge.
- **The background is a separate layer.** A solid color or simple gradient; a patterned background looks restless and jittery under parallax.
- **Don't rely on shape.** Since the mask is unpredictable, the mark must work in any of them — circle and square alike.

For all their difference, both platforms converge on one requirement for the mark itself — it must be extremely simple. Hence the approach to making an icon from a logo.

## How to make an icon from a logo

The process is a relative of the favicon (covered in [a separate article](../kak-sdelat-favicon/)), but the requirements are stricter: the icon is larger and competes for attention harder. Five steps, each a direct consequence of the "recognizable at 48 pixels" test:

1. **Take the mark instead of the full logo.** A horizontal logo with text turns into an unreadable strip inside a square. What goes into the icon is the symbol: a letter, a mark, a simplified shape.
2. **Scale it bigger than seems right.** The mark should fill 60–75% of the canvas. A timid little icon in the middle of an empty field simply gets lost on screen.
3. **Minimum detail.** The check is simple: shrink to 48×48 — still recognizable? Then the gradients are simple, the lines thick, the elements one or two.
4. **Contrasting background.** The icon lives on unknown wallpaper, so its own background is mandatory. A white mark on the brand color is a classic that works.
5. **Check it next to competitors.** Screenshot a home screen, drop your icon into the grid, and look honestly: does the eye find it in a second?

When one of the steps is skipped, the result is predictable and always the same.

:::warning Typical failures
- **The whole logo with text** — an unreadable strip.
- **A website screenshot or a detailed mascot** — mush at small size.
- **Thin lines** — vanish on dense screens when shrunk.
- **White background with no border** — the icon merges with the launcher's light theme.
- **Different marks in the icon and in the app** — the user doesn't connect them.
:::

## Icon, favicon and avatar — one system

Notice the "survives at small size" test holds for more than the icon alone. A brand has three "small carriers," and making them separately means solving one task three times. It's smarter to do it once: the same mark, the same background color, the same simplification logic. The app icon is the most detailed of the three, the favicon the most ascetic, the avatar in between (and cropped to a circle, as covered in the [article on sizes](../razmery-logotipa-dlya-sajta-i-socsetej/)). If the mark is designed from the start on the "survives at 16 pixels" principle, all three carriers come out of one source in half an hour.

## The icon as a storefront: why it moves installs

So far we've discussed the icon as navigation. But it has a second job, and it explains why the icon is worth the effort. In store results the user sees the icon, the name and the rating, then decides whether to tap by this trio. So the icon is also a storefront, and storefronts get optimized. Hence ASO (store optimization) practices:

- **A/B testing icons.** Both platforms offer built-in tools (console experiments). Teams regularly get ±10–30% to install conversion from a simple icon swap — the cheapest gain in mobile marketing.
- **What to test.** Background color, mark size, presence of a border. Fine details aren't tested — they're invisible in results anyway.
- **Seasonality.** Big apps swap the icon for events (New Year, sales): an event icon stands out in a row of ordinary ones. But it's important to return to the base version — perpetual carnival blurs recognition.
- **Icon = promise.** The store punishes mismatch: a "casino" icon on a Sudoku app brings the wrong users, they uninstall at once, retention drops, ranking sags.

From this same "the icon is a face you answer for" logic grow the formal reasons for review rejections.

## Store-submission mistakes and how they end

| Mistake | Consequence |
| --- | --- |
| Alpha channel in an App Store icon | automatic build rejection |
| Hand-rounded corners | double rounding, corner artifacts |
| Small text in the icon | review may miss it, users won't |
| A competitor's or someone else's logo | rejection + rights-holder complaint risk |
| Different icons in store and in app | confusion, "downloaded the wrong thing" complaints |
| A photo as the icon | almost always mush at small sizes |

A separate Android subtlety follows from the mask's unpredictability: manufacturers differ — a circle on Pixel, a rounded square on Samsung, a "teardrop" on some Chinese shells. So the adaptive icon is tested in at least two masks; the Android Studio emulator can do this.

## What to do when the mark doesn't fit a square

A separate problem hits brands whose mark is horizontal by nature: a long monogram, a family wordmark, a two-word logo. The square is hostile to them, and cramming everything in produces exactly that unreadable strip.

There are three legitimate ways out. The first is taking a fragment: the initial letter, a characteristic detail of the mark, a recognizable element like a tail or a serif. The second is building a monogram from initials when the name runs long. The third is using the brand's graphic symbol, if one exists separately from the wordmark.

One rule covers all three: the chosen fragment must also appear elsewhere for the user, otherwise the link to the brand never forms. So it pays to push that fragment onto other carriers too — the social avatar, the favicon, the packaging. After a few months of such repetition the detail starts reading as a mark in its own right, and the question of what to put in the square closes for good.

## Technical checklist before submitting

1. Master 1024×1024, PNG, no alpha channel, square corners.
2. Android: background + foreground layers, mark in the 66 dp safe zone.
3. Test at 48 px and on light/dark wallpapers.
4. Dark version for iOS 18+.
5. The source is vector: the next redesign will thank you. Why vector is a mandatory base is covered in the [article on vector and raster](../vektor-i-rastr-raznica/).
6. Check in two Android masks (circle and rounded square).
7. Icon aligned with the favicon and avatar — one mark, one color, one system.

## The bottom line

It all reduces to one chain: one vector mark → a 1024×1024 master with room to spare on simplicity → auto-generated sets. iOS rounds itself and forbids transparency, Android wants two layers and a safe zone, but both platforms serve one and the same test: is the icon recognizable at 48 pixels on busy wallpaper among fifty neighbors? Pass that test and you pass review and the store storefront alike.

To see how strong brands solve their marks at small sizes, browse our [logo catalog](../../logos/) — many companies there have both full logos and separate icon-marks in vector.
