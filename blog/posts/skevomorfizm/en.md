---
title: Skeuomorphism and "Liquid Glass" — Why Realism Returned in 2026
description: What skeuomorphism is, why flat design killed it, why it returned in 2026 with "liquid glass," and how to use realistic texture in interfaces and with a logo without overloading. A trend breakdown.
tags: Design, UI, 2026 Trends
---

Remember icons that looked like real objects? A notepad with stitched leather, a voice recorder with a metal mesh, a "save" button as a floppy disk with a glare. Ten years ago flat design declared all this bad taste and wiped it to zero — clean silhouettes without shadows and textures remained. It seemed realism in interfaces had died forever. And in 2026 it returned, and to understand why, it's worth first figuring out what it was banished for.

## What flat design killed realism for

Skeuomorphism is when a digital element pretends to be a real thing: a button looks like a real button you want to press, a switch — like a physical toggle, a surface — like glass, metal, or paper. The idea was sound: a person intuitively understands how to handle something that resembles a familiar object, and the interface leaned on that everyday experience.

But imitation turned out to have a side effect. All that leather, metal, and shadow took up space, added weight, and distracted, and on the small smartphone screens that were conquering the world right then, the detail hurt readability. Flat design won precisely because it solved this: clean form and [color](../psihologiya-cveta-v-logotipe/) read faster and scaled more easily. By the same logic and in the very same years, brands massively [simplified their logos](../pochemu-brendy-uproshchayut-logotipy/) — stripping the excess for clarity on small media. Realism lost for one reason: it was impractical for the new environment.

## Why the pendulum swung back

If it were only about practicality, realism wouldn't have returned — flat design hasn't gone anywhere and is still convenient. But over ten years fatigue accumulated: when all interfaces became equally flat, they became equally faceless. People wanted depth and "tangibility" — the same feeling that brought [3D logos](../obemnyj-logotip/) and soft [gradients](../gradient-v-logotipe/) back into fashion.

Fatigue alone, though, wouldn't have been enough. Realism left partly because it cost weak devices dearly, and here everything changed: screens and processors caught up, and generative AI learned to reproduce real materials with such precision that rich texture stopped being a luxury. The technological barrier that once helped flat design win simply disappeared.

And then came a concrete push — "liquid glass" It's a direct evolution of [glassmorphism](../glassmorfizm/): if "frosted glass" used to be a static picture, now it became a behavior. The surface reacts to what's beneath it, refracts light, "flows" after the content. And a reacting surface hits another 2026 demand — for micro-interactions that feel physical: a button softly springs, a switch clicks. Realism returned at the meeting point of several forces converging at once.

## The starting point was Apple and the chain reaction behind it

"Liquid glass" has a precise birthdate: June 2025, the WWDC keynote, where [Apple](../../logos/tech/apple/) unveiled Liquid Glass — a new visual language for iOS 26, iPadOS, macOS, watchOS, and tvOS. Buttons, navigation bars, icons, and widgets became translucent "glass" surfaces: they refract whatever's beneath them, "flow" as you scroll, and react to a finger's motion; iOS 6's skeuomorphism, a decade and a half earlier, got by on a static drawn glare. Starting September 2026, with Xcode 27, developers will lose the option to turn the new style off via a compatibility flag — Liquid Glass becomes mandatory by default. But the market reacted even faster than that deadline.

First in the chain was [Telegram](../../logos/social/telegram/): in early 2026 "liquid glass" arrived on its iOS app — translucent layers and refraction in screen transitions, with a dedicated toggle in settings for weaker devices — and by February it reached Android too, where the interface was rebuilt from scratch around the same language and the classic side menu was swapped for a bottom navigation bar, unifying the look with iOS. Right behind it, [Instagram](../../logos/social/instagram/) started rolling out its own glass bottom bar, and the same conversation is happening around [WhatsApp](../../logos/social/whatsapp/). It's the same mechanic that's played out before with [logo simplification](../pochemu-brendy-uproshchayut-logotipy/): one major player sets a new visual standard, and the market follows, because users get used to the new language fast and start seeing the old interface as dated.

There was also pushback — the same kind that once buried the first skeuomorphism. Some users complained that text on "glass" panels loses contrast over busy backgrounds, and Telegram's Android redesign got a mixed reception. That's exactly the trade-off from the next section: "liquid glass" is striking, but it demands the same [accessibility](../dostupnyj-logotip/) discipline as any other return to realism.

## But it's no longer that "leather" realism

Here it's important not to be fooled. Realism's return isn't a rollback to the stitched leather and wooden shelves of old interfaces; that style went away deservedly, for overload, and a literal repeat would run into the same wall again. The new skeuomorphism absorbed flat design's lesson and therefore behaves more restrained: a subtle shadow, a delicate texture, realistic light — as an accent on one or two elements. The carpet of "real" textures across a whole screen stayed in the previous era.

Essentially it's a compromise of two eras: from realism they took depth and tactility, from flat design they kept cleanliness and readability. And this compromise holds exactly as long as you remember why flat design won in the first place. The difference also shows in how the material is built. Old skeuomorphism baked texture into a picture: leather, metal, and paper sat in the icon file as finished pixels, and an artist redrew them for every screen resolution. The new one describes material by parameters — blur radius, refraction strength, reflection angle — computed on the device at the moment of display. Two consequences follow. A mark and a panel survive a theme switch with no second set of assets, because the glass takes its color from whatever sits beneath it. And that same property moves the load from the designer onto the processor, which turns the question in the next section into one of performance.

:::warning Where realism becomes a problem again
Forget about moderation and back come exactly the troubles realism was banished for. An abundance of textures, shadows, and glares quickly turns an interface into mush and hurts [accessibility](../dostupnyj-logotip/): readability beats flashiness. And realistic materials are heavier than flat graphics on top of that, and that's a hit to speed — the very topic of [sustainable web design](../ekologichnyj-veb-dizajn/), where every extra kilobyte costs energy. Realism works in moderation; as the basis of everything it self-destructs.
:::

## What to check before putting glass into an interface

A glass panel changes the contrast of its caption every time new content scrolls beneath it. So test it against the worst background available: a busy photograph where patches lighter and darker than the text sit side by side. Darkening the panel saves you from one, lightening it from the other, and you have to handle both at once.

There are four checks. First: keep the contrast ratio between caption and substrate at 4.5:1 or better per WCAG for normal type, measuring it at the lightest and the darkest spot of the background. Second: switch on the system reduce-transparency setting in accessibility — the interface has to stay usable once the glass turns into a solid fill, and the logo on that fill has to stay legible too. Third: look at the panel at double text size, where the caption covers twice the area and reaches the most contrasted parts of the background. Fourth: measure the frame rate while scrolling on a budget device, because blur with refraction is computed for every frame and drops there long before a designer notices it on a laptop.

The same list applies to a mark sitting on top of a glass panel. Fine detail disappears first on such a surface, so app headers get the simplified version from an [adaptive system](../adaptivnyj-logotip/), where each size has its own drawn form.

## What this means for your logo

From all this follows a practical conclusion for the mark. Realistic texture and volume really can add "premiumness" to a logo, but the very properties that make them striking in a "hero" scene make them unfit for a working one. A heavy realistic mark won't survive on a [favicon](../favicon-v-poiske-i-nejrosetyah/), will fall apart in [single-color print](../cherno-belyj-logotip/), and will "blur" at small size — it needs, like a [3D logo](../obemnyj-logotip/), a simplified flat version, that same [adaptive system](../adaptivnyj-logotip/) where each size has its own form. And since realistic effects usually live in heavy [raster](../png-ili-jpg-chto-luchshe/), keep the base version in [SVG](../svg-ili-png-dlya-logotipa/) anyway.

So the line is simple: realism is fitting where the mark has room to unfold — in a splash screen, on a "hero" screen, in a presentation. And a working signature logo still requires a clean flat form you won't mind shrinking to 16 pixels. One doesn't cancel the other: a strong brand has both and knows where to show which.

## In short

Realism lost to flat design for its impracticality on small screens, and for the same reason brands then [simplified logos](../pochemu-brendy-uproshchayut-logotipy/). It returned in 2026 because several forces converged at once: fatigue with the equally flat, materials made cheap by technology and AI, and "liquid glass" — a living, light-reactive evolution of [glassmorphism](../glassmorfizm/) that hit the general demand for tactility. But the new skeuomorphism is more restrained than the old: it takes depth from realism and cleanliness from flat and collapses the moment you forget the moderation that guards [accessibility](../dostupnyj-logotip/) and [weight](../ekologichnyj-veb-dizajn/). For a logo the direct consequence is: realism for "hero" scenes, while the working version needs a clean flat form in [vector](../svg-ili-png-dlya-logotipa/) with a simplified [adaptive](../adaptivnyj-logotip/) variant.

You can download logos in SVG for an interface and experiments in the [Trace Logo's catalog](../../logos/).
