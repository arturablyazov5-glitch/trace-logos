---
title: Why Emoji Look Different on iPhone, Android and Windows
description: The same emoji looks different on your phone and your friend's? How Unicode works, why every platform draws its own art, and when it causes real trouble.
tags: Emoji, Unicode, Technology
---

You send a neat smiley from an iPhone — and on your friend's Android it looks different: other eyes, other shade, other mood. A grandma's old phone shows a square instead. The pistol emoji is a water gun for half the world. These aren't glitches: it's how the emoji system is built. Let's see how one character becomes many pictures, and when it actually matters.

:::note TL;DR
An emoji is **not an image but a character code** in the Unicode standard. The standard defines the meaning ("grinning face with big eyes"); each platform draws its own artwork — Apple theirs, Google theirs, Samsung theirs. When you send an emoji you send the code; the recipient sees their system's rendering.
:::

## The mechanics: code vs picture

When you pick 😀 on the keyboard, no image is inserted — just the Unicode character U+1F600, "grinning face". Exactly like the letter "A" is a code every font draws its own way.

The chain:

1. Your system displays the character with **its** emoji set — say, Apple Color Emoji.
2. Only the code travels over the network.
3. The recipient's system renders that code with **its** set — Google Noto on Android, Segoe UI Emoji on [Windows](../../logos/tech/windows/).

So "identical emoji" across platforms don't exist in principle — only identical meaning, as written in the standard.

## Who draws them

| Set | Where it lives |
| --- | --- |
| Apple Color Emoji | iPhone, iPad, Mac |
| Google Noto Emoji | Android, [Chrome](../../logos/search/chrome/) OS, many apps |
| Segoe UI Emoji | [Windows](../../logos/tech/windows/) |
| Samsung One UI | Samsung phones |
| Twemoji | X/Twitter, various web services |
| Custom sets | Telegram (animated), WhatsApp, Facebook |

Note that messengers may override system emoji with their own: WhatsApp on Android ships its own set, Telegram animates the popular ones. Even on one phone, emoji differ between apps.

## When the differences bite

**Meaning drift.** The famous cases: Apple turned the pistol into a water gun in 2016 while others kept realistic weapons for years. "Rolling eyes" reads as light irony on one platform and contempt on another. Linguists have documented real misunderstandings.

**The tofu square.** If the recipient's system doesn't know a character (old OS, emoji from a fresh standard release), they see an empty box □. New emoji arrive yearly; OS updates don't reach everyone. Seeing the squares yourself? That's a separate problem with its own causes and fixes — see [why emoji don't display](../pochemu-ne-otobrazhayutsya-emodzi/).

**Design and marketing.** An emoji in a push notification or UI button looks different across audience segments. Mocking up with Apple art? Remember half your users will see Google's or Samsung's version — different color, different geometry.

:::warning Check emoji that carry meaning
If an emoji does semantic work — in a newsletter subject, a product name, a button — preview it on the major platforms. The same code can read friendly on Apple and odd on Samsung. Emoji catalogs that show all vendors side by side make this easy.
:::

## Why not just draw them identically?

Short answer: emoji are part of each platform's brand. Apple invests in glossy detail, Google in friendly simplicity, Telegram in animation. Unification has been discussed, but platforms have no incentive: their emoji set is as much brand identity as their fonts and icons. The Unicode Consortium standardizes only codes and short descriptions — artwork remains free interpretation.

Curious where emoji came from in the first place and how Unicode became their home? We have a separate piece: [what emoji are and where they came from](../chto-takoe-emodzi-i-otkuda-oni/).

## Practical takeaways

1. **Personal chats** — do nothing; the differences are harmless and everyone's used to them.
2. **Newsletters and pushes** — test on iPhone and Android at minimum; avoid freshly added emoji, which turn into squares for part of the audience.
3. **Interfaces** — don't rely on system emoji for important elements. Need identical rendering for everyone? Embed the emoji as an image of a specific platform.
4. **Mockups** — use the vendor's PNG, not the character, so the design is frozen forever.

## Famous rendering disputes: a small collection

Emoji history includes divergences that made the news:

- **Burger-gate (2017).** Google put the cheese UNDER the patty, Apple above it. The dispute reached Google's CEO, who publicly promised to "drop everything" to address the cheese question. Google moved the cheese.
- **The pistol (2016–2018).** Apple swapped the revolver for a water gun first; for a couple of years one message read as a threat or a joke depending on the phone — until other platforms followed.
- **The dancers.** While Apple's 💃 was a flamenco dancer, Samsung long showed a man in an ambiguous pose — meanings drifted.
- **Grimacing face 😬.** On some platforms the grimace read as "awkward", on others almost as a grin: University of Minnesota researchers measured a record spread of emotional ratings on this emoji.

The collection's moral: divergence isn't a theoretical risk but a regularly firing reality. The more important the message, the fewer fresh and ambiguous emoji it should carry.

## How composite emoji work: ZWJ magic

A separate source of differences is composite emoji. Many "single" symbols are actually several codes glued by an invisible zero-width joiner (ZWJ): the family 👨‍👩‍👧 is "man + ZWJ + woman + ZWJ + girl", flags are letter pairs, professions are "person + object". If the recipient's platform doesn't know a particular glue, it shows the components separately: three individual people instead of a family. Not a breakage — an honest fallback. The practical takeaway: composites (families, professions with skin tones, new combinations) degrade more often than simple symbols — prefer singles in critical texts.

## Tools for checking

- **Our [emoji catalog](../../emoji/)** — Apple and Google artwork side by side on every emoji's page: an instant check of the two main platforms.
- **Emojipedia** — the cross-platform, cross-version reference: how the symbol looked in every OS of every year.
- **Real devices** — for serious campaigns, send a test to yourself on iPhone and Android: live rendering beats any reference.

## In short

An emoji is a code; the picture is the platform's interpretation. You send meaning, not pixels. Fine for daily chats; in marketing and design, a reason to preview across major platforms.

Compare how the same emoji looks on Apple vs Google and download either version as PNG in our [emoji catalog](../../emoji/) — both platforms' artwork sits side by side on every emoji's page.
