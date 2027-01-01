---
title: Why Windows can show two letters instead of a flag emoji
description: How country codes, tags and invisible joiners form flags. Find out why 🇯🇵 can appear as JP and how to use SVG or PNG flags on a website.
tags: Emoji, Basics, Formats
---

A message on your phone shows 🇯🇵. Open the same chat on a computer and you might see JP. The text survived the trip. The difference lies in how each app displays the two characters that represent Japan.

:::note TL;DR
A font can display **two regional indicators**, 🇯 and 🇵, as one Japanese flag. For a consistent image across screens, download an SVG or PNG from the [flag emoji catalog](../../emoji/flags/).
:::

## How two letters become a flag

Unicode defines 26 regional indicators, from 🇦 to 🇿. Each has a code point of its own. A regular J is U+004A, while 🇯 is U+1F1EF. Typing JP on an ordinary keyboard leaves you with the letters JP even on a phone that displays flags.

Many pairs follow ISO 3166-1 country and territory codes, such as JP for Japan and BR for Brazil. Other pairs include 🇪🇺 for the European Union. Unicode defines the sequence and the font designer supplies the artwork. That explains [why the same emoji can look different across devices](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

You can try this without a special editor. Type the two letters JP in one message. In a second message, paste 🇯🇵 from the [page for Japan](../../emoji/flags/flag-japan/). Copy each message into the decoder in turn. The first has no emoji to extract. In the second the decoder identifies the flag and shows U+1F1EF U+1F1F5. Even when the messages look alike on screen, an emoji search can tell them apart.

Now try 🇯 🇵 with a space in the middle. Both indicators are still there, but the app has lost the adjacent pair. You can pick up a stray space like this when copying symbols from separate cells in a spreadsheet. Remove it and paste the pair back into your message. If the letters remain, check the font.

You can also work in reverse. Say you received a short list of two-letter country codes for a website and need the pictures. Enter JP in the search field on the [flag page](../../emoji/flags/), open the result and confirm the country name. Try CA next. On that page it brings up Canada. For a short list, looking up each code takes much of the guesswork out of choosing from a keyboard full of tiny flags.

## Why Windows shows letters

On [Windows](../../logos/tech/windows/), the result depends on the app and font. Segoe UI Emoji can show JP where you expect 🇯🇵. A browser or chat app that supplies its own emoji font may show a flag on the same computer. Compare the two examples in the [font rendering guide](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji).

When you build a country picker, label each option. If the Japanese flag turns into JP, the name "Japan" is still there. Use a [vector image](../../logos/flag/) when the exact shape matters. In a language picker, write "日本語" so people can find Japanese even if they live elsewhere.

Suppose you are preparing the schedule for an international tournament. The design has two flags next to each kickoff time. Send yourself a row by the same route your audience will use. For a website, open the page link. For an email, send a test copy. For a group chat, post a regular message. A screenshot tells you very little here. It carries the pixels from your own screen, so recipients see exactly the pair of flags you saw.

Start with two devices. Keep the original open on one and view the delivered message on the other. If both team names still fit in the row without any pictures, readers can follow the schedule. If you have only two codes left, think about the job of the flags. A label saying "Japan" solves the problem in a fixture list. In a quiz called "Guess the country" it gives away the answer.

For the quiz, prepare an image. Check it against the actual background of the question. Japan’s white field can disappear into a white card, leaving just the red circle. A light gray border around the image area keeps the flag’s edges visible while leaving the original file alone.

## Scotland, Wales and the invisible tags

The [Scottish flag 🏴󠁧󠁢󠁳󠁣󠁴󠁿](../../emoji/flags/flag-scotland/) starts with a black flag 🏴, followed by five invisible tag characters spelling gbsct and an end tag. A font that recognizes only the first part can show a plain black flag.

[England](../../emoji/flags/flag-england/) and [Wales](../../emoji/flags/flag-wales/) follow the same pattern with their own tags, gbeng and gbwls. All three have been in the recommended set since Emoji 5.0.

You can see the difference in the Unicode section of each flag page. The [plain black flag](../../emoji/flags/black-flag/) has one code point, U+1F3F4. Scotland’s line begins the same way, followed by U+E0067, U+E0062, U+E0073, U+E0063, U+E0074 and U+E007F. The last one closes the sequence. You see a single flag in each example, yet the second takes seven code points.

That distinction matters in a field with a length limit. A form might accept one visible character and then store only the first code point. Scotland’s flag looks fine in the draft and turns black after saving. To find out where the tags went missing, copy the symbol before and after saving. Paste both versions into the decoder in turn and compare the codes. Changing fonts cannot bring back characters that the form discarded.

## What holds the rainbow flag together

Some flags use a **zero width joiner** (ZWJ, U+200D) between two visible symbols. When the app recognizes the sequence, it displays one design.

- The [rainbow flag 🏳️‍🌈](../../emoji/flags/rainbow-flag/) combines a white flag 🏳️ and a rainbow 🌈.
- The [transgender flag 🏳️‍⚧️](../../emoji/flags/transgender-flag/) pairs the white flag 🏳️ with the transgender symbol ⚧️.
- The [pirate flag 🏴‍☠️](../../emoji/flags/pirate-flag/) uses a black flag 🏴 and a skull and crossbones ☠️.

[Family and profession emoji](../chto-takoe-emodzi-i-otkuda-oni/) use the same joiner. If a white flag and a rainbow appear side by side, [check how the app handles emoji](../pochemu-ne-otobrazhayutsya-emodzi/).

The rainbow flag contains another invisible detail. U+FE0F follows the white flag U+1F3F3. This selector requests an emoji presentation. Next comes the joiner U+200D and finally the rainbow U+1F308. Replace the joiner with a space and the message changes. Readers see a white flag followed by a separate rainbow. Those two pictures might work in a story about the weather, but they no longer identify the same flag.

It is easier to explore the selector on its own. Find the white flag in the [table of text and emoji styles](../../emoji/text-symbols/). Copy the text version first, then the emoji version, and paste both side by side into the same field. An app with both styles can show the difference at once. If they look identical, check the last code point. The app can show a single design even though the first string ends with U+FE0E and the other with U+FE0F.

If you build forms, use this flag to check what happens to a visitor’s text. Send a message containing the rainbow flag through the same field your visitors use. If the software strips invisible characters on save, check whether U+200D survived. Removing these characters without looking at their neighbors can change the meaning of an ordinary message.

## How many flag emoji are there?

| Type | Mechanism | Count | Example |
| --- | --- | --- | --- |
| Countries, territories and organizations | Regional indicator pairs | 259 | 🇯🇵 🇧🇷 🇪🇺 |
| Subdivisions | Flag and invisible tags | 3 | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿 🏴󠁧󠁢󠁥󠁮󠁧󠁿 |
| Joined flags | A flag and a symbol linked by ZWJ | 3 | 🏳️‍🌈 🏳️‍⚧️ 🏴‍☠️ |
| Individual symbols | A single base character | 5 | 🏁 🚩 🎌 🏳️ 🏴 |

The Flags group in the [Emoji 18.0 data](https://www.unicode.org/Public/18.0.0/emoji/emoji-test.txt) contains **270 emoji**. Search [all flags](../../emoji/flags/) by name, code, color or a detail such as “maple leaf.”

:::tip How to separate the indicators
Spaces keep regional indicators apart, as in 🇹 🇷 🇦 🇨 🇪. If you want to use them in a profile, check how the service treats [symbols in display names](../simvoly-i-emodzi-dlya-nika/).
:::

What if all you have is a screenshot? You cannot copy the code from the picture, so start with the most distinctive detail. For Canada, that is the leaf. Choose red and white on the flag page, then add a leaf. Open the [Canada entry](../../emoji/flags/flag-canada/) and compare the arrangement of the stripes. You can now copy the actual emoji and get the pair corresponding to CA in your text.

Two stripes take a little more work. [Poland](../../emoji/flags/flag-poland/) has white on top and red below. [Indonesia](../../emoji/flags/flag-indonesia/) and [Monaco](../../emoji/flags/flag-monaco/) put the colors in the opposite order. If you enter only the colors and the direction of the stripes, all three flags appear among the results. Look at the top stripe. Red leaves two similar options in this group.

On a small icon the difference in proportions can disappear, especially if someone has sized every flag in the table to the same width and height. Look for a city, team or country name near the picture before writing a caption. If the original message is available there is a shortcut. Paste the emoji into the decoder and check the name. Indonesia uses ID and Monaco uses MC. The similar symbols lead to different entries.

The reverse happens too. A flag can look like it is waving on the sender’s phone and lie flat on the recipient’s computer. Both pictures carry the same code. For a registration form, compare the code you stored with the country that person selected. For a printed illustration, compare the artwork itself with your reference.

There is another reason to keep the original code. Emoji 16.0 added the [flag of Sark](../../emoji/flags/flag-sark/) with the code CQ. An older app may show a pair of regional indicators. The code lets you find the right entry even where the font cannot give you an answer. You can check when an emoji appeared in the [release history](../../emoji/versions/).

## What to check before you send a flag

1. **Copy the entire flag.** Paste it into the [emoji decoder](../../emoji/combinations/). If the country comes up, both indicators are present.
2. **Try the flag in another app.** For a mockup, download a [flag in SVG](../../logos/flag/).
3. **Check the code.** Unicode has [specific rules for flags](https://blog.unicode.org/2022/03/the-past-and-future-of-flag-emoji.html). An arbitrary pair of indicators may stay as letters even in a new font.
4. **Look at the parts of the sequence.** The [introduction to emoji](../chto-takoe-emodzi-i-otkuda-oni/) explains how several characters can make up one image.
