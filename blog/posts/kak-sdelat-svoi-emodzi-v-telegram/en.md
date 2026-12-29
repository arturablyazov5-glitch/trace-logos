---
title: How to Make Custom Emoji and Stickers in Telegram — Full Guide
description: Creating custom Telegram emoji and stickers: file specs, the @Stickers bot, static and animated packs, Premium emoji for channels. Step by step.
tags: How-To, Emoji, Telegram
---

In [Telegram](../../logos/social/telegram/) you can upload not just stickers but your own emoji — small images inserted right into message text that also work as reactions. For brands it's free merch inside the messenger: your logo as an emoji, branded reactions in a channel, a sticker pack spreading through chats. We cover three routes: a sticker from a photo right in the app, a pack from your own artwork via the @Stickers bot, and custom emoji for a channel.

:::note TL;DR
A sticker from a photo is made right in the app: the sticker panel in any chat → "+" → a photo → cut out the subject → add to a pack. Packs from ready-made artwork, animated stickers and custom emoji go through the official **@Stickers** bot. Stickers: PNG/WebP with one side at **512** pixels (static) or TGS/WebM (animated). Custom emoji: same formats, **100×100**. Anyone can create packs for free; **using** custom emoji in messages requires Telegram Premium, though everyone sees them in channel posts.
:::

## Stickers vs custom emoji

| | Stickers | Custom emoji |
| --- | --- | --- |
| File size | 512×512 | 100×100 |
| Where they live | as a separate message | inside text, reactions, status |
| Who can send | everyone, free | Premium subscribers only |
| In channel posts | — | visible to all; admins with Premium can insert |
| Formats | PNG, WebP, TGS, WebM | the same |
| Per pack | up to 120 | up to 200 |

The practical takeaway for brands: a sticker pack is a mass-reach tool (free for everyone), custom emoji are a channel-styling and status tool. On emoji as a marketing channel, see [emoji in marketing](../emodzi-v-marketinge/).

## How to make a Telegram sticker on your phone in a minute

The fastest route needs neither a graphics editor nor the bot: Telegram has a built-in sticker editor. It takes any photo from your phone's gallery and saves the finished sticker straight into your pack.

1. Open any chat, Saved Messages for example, and tap the sticker icon in the input field.
2. In the sticker panel, tap **"+"** and pick a photo.
3. The editor cuts out the main subject and removes the background in one tap.
4. Fix the edges with the erase and restore tools. The same screen turns on a white outline that gives the image the classic sticker look.
5. Optionally add text, a drawing, emoji or other stickers on top.
6. Send the sticker to the chat or add it to a pack. For a new pack, choose a name.
7. Pick emoji that convey the sticker's emotion. Telegram suggests options based on the image, and the chosen emoji are how the sticker is found in the panel later.

A pack made in the editor gets its own `t.me/addstickers/...` link to send to friends or pin in a channel. More stickers go into the same pack by repeating the steps.

## How to make a sticker from a photo with a clean cut-out

Automatic cut-out looks for the main subject and separates it from the background. The easier the edge is to find, the less you fix by hand, so check the photo for three things before opening the editor:

- **The subject is large and fully in frame.** Ears or hands cropped by the frame stay cropped in the sticker.
- **The background is contrasting and plain.** A ginger cat against a plain wall cuts out cleaner than the same cat on a patterned rug.
- **The shot is sharp.** Blurry edges turn into a ragged outline that shows even in a small sticker.

If the editor picks the wrong subject or grabs a piece of background, zoom in with two fingers and erase the leftovers by hand. Hair, fur and transparent objects cut out worst. For such photos, remove the background beforehand ([how to remove a background](../kak-ubrat-fon-s-kartinki/)) and open a ready transparent PNG in the editor.

## Editor or bot: which route to pick

The editor handles "a sticker from a photo in a minute". A brand pack from drawn artwork, animation and emoji are built through the @Stickers bot.

| | In-app editor | @Stickers bot |
| --- | --- | --- |
| Source | a photo from the gallery | ready PNG, WebP, TGS, WebM files |
| Preparation | none | files to Telegram's specs |
| Best for | personal stickers from photos | brand packs, animation, emoji |

The rest of the guide covers the second route: files for the bot are prepared in advance, and Telegram checks them strictly.

## File requirements

The bot accepts only files that meet [Telegram's official requirements](https://core.telegram.org/stickers) and rejects the rest with an error.

**Static stickers:** PNG or WebP, 512×512 pixels (one side exactly 512, the other up to 512), transparent background. Getting transparency: [our guide](../kak-ubrat-fon-s-kartinki/); why not JPG: [the formats article](../png-ili-jpg-chto-luchshe/).

**Animated stickers** come in two kinds. TGS is vector animation from Adobe After Effects, exported with the Bodymovin-TG plugin: a 512×512 canvas, up to 3 seconds, 60 FPS, looped, under 64 KB. WebM is VP9 video from any video editor: one side at 512 pixels, up to 3 seconds, up to 30 FPS, under 256 KB and **no audio track**. A silent track still counts as audio, so strip it on export.

**Custom emoji:** all the same, but on a 100×100 canvas. The key consequence of the small size: **no fine detail** — an emoji renders at lowercase-letter height in text. Exactly the favicon logic: [why only simple shapes survive at 16 pixels](../kak-sdelat-favicon/).

## Step 1. Prepare the artwork

1. **Draw or reuse.** [Figma](../../logos/design/figma/) is convenient (basics in [how to design a logo in Figma](../kak-narisovat-logotip-v-figma/)), as is Procreate. Build the emoji version of a logo from the compact mark, not the full wordmark.
2. **Test the scale.** Shrink the design to lowercase-letter size on a phone: if the object stops reading — simplify. The emoji rule: one object, one meaning.
3. **Transparent background is mandatory.** A sticker with a white box around it is the hallmark of a sloppy pack; we cover [how to remove a background](../kak-ubrat-fon-s-kartinki/) separately.
4. **Export**: stickers — 512×512 PNG/WebP, emoji — 100×100. From Figma: a frame of the right size → Export PNG.

:::tip An outline saves dark themes
Telegram has light and dark themes and your sticker must read on both. The classic fix — a light 6-12 px outline around the subject (like Telegram's own stickers): it separates the image from any background.
:::

## Step 2. Upload via @Stickers

@Stickers is Telegram's official bot, marked with a blue check next to its name. The bot has a mini app where you create sticker and emoji packs and view usage stats. The same actions work as text commands; here is the order for them.

1. Open **@Stickers** and send a command: **/newpack** creates a static sticker pack, **/newvideo** a video sticker pack, **/newemojipack** a custom emoji set.
2. Send the pack title: everyone who opens the link will see it.
3. Send files one by one **as documents**, uncompressed. On a phone: paperclip → "File" → pick the image from the gallery or from files. Sent as a photo, the image gets compressed and loses its transparent background.
4. After each file, send an emoji that describes the sticker: that's how the pack is found in the panel.
5. Send **/publish**. The bot offers to upload a 100×100 pack icon (skip it with /skip) and asks for a short Latin name without spaces, then returns a link like `t.me/addstickers/...` or `t.me/addemoji/...`.

Single-color emoji, such as a monochrome brand mark, are worth making adaptive: send the bot **/adaptive** while creating the set. In messages such emoji take the text color, and as a status they take the user's theme accent color.

:::warning The bot rejects a file
Check the file against the requirements: one side exactly 512 pixels (100×100 for emoji); PNG or WebP format, JPG won't do; sent as a document rather than a photo; a WebM has no audio track and runs no longer than 3 seconds. Fix the file and send it again.
:::

Pin the link in your channel, embed it in a post or a [QR code with a logo](../qr-kod-s-logotipom/). Pack management also lives in the bot: /addsticker, /delsticker, /ordersticker, install stats via /packstats.

## Step 3. Wire the emoji into your channel

Custom emoji shine in channels and groups:

- **In posts** branded emoji are visible to all subscribers, Premium or not (a Premium admin inserts them).
- **Reactions.** Channel settings can allow custom-emoji reactions — your logo instead of a heart (for boosted channels).
- **Emoji status** — Premium users can set your emoji next to their name: the "wear the brand's merch" mechanic.
- **Group emoji pack.** A group that reaches boost level 4 can pick one custom emoji pack that all members use, Premium or not.

For the full channel look — avatar, cover, a coherent style — see [a logo for your Telegram channel](../logotip-dlya-telegram-kanala/).

## Legal traps

Uploading other people's logos, cartoon characters or memes with recognizable heroes is infringement: Telegram removes such packs on rights-holder complaints. What you can and can't do with others' marks: [can you use someone else's logo](../mozhno-li-ispolzovat-chuzhoy-logotip/). Standard emoji are simpler: the Unicode symbols themselves are common property, but specific vendors' **artwork** (Apple, Google) is protected — don't repack it into stickers. Compare how the same emoji differ between vendors in our [emoji catalog](../../emoji/), and why they differ at all — [in this article](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

## Pre-publish checklist

- All files at the right size (512×512 / 100×100), transparent, sent as documents.
- Every item reads at real size on a phone, on light and dark themes.
- The pack is named for search (brand name + "stickers"/"emoji").
- The pack link is pinned in the channel and added to its description.
- Nothing in the pack infringes on anyone's IP.

If you need high-resolution emoji sources for a pack — the [Trace Logos emoji catalog](../../emoji/) holds over 1,900 PNGs, many with both Apple and Google versions. And on where emoji came from in the first place: [what emoji are](../chto-takoe-emodzi-i-otkuda-oni/).
