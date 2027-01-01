---
title: Why emoji show up as boxes, question marks or letters
description: Check an emoji’s code to see whether a font is missing or the character was lost. Learn why some flags appear as letters on Windows and how to get color back.
tags: Emoji, Troubleshooting, Technology
---

A message says “Meet me by the” followed by an empty box. The sender says the box should be a lighthouse. Copy it from the message and paste it into the [emoji decoder](../../emoji/combinations/). If the result is a lighthouse 🛙 with the code U+1F6D9, the original character is intact. Now you can check why the app has trouble displaying it.

:::note TL;DR
**An empty box** often means the font lacks a drawing for the character. **A diamond with a question mark** can be the replacement character U+FFFD inserted when reading the text. **Two letters in place of a flag** on [Windows](../../logos/tech/windows/) depend on how the app handles regional indicators.
:::

## How an emoji reaches your screen

A text message carries one Unicode character or a sequence of them. The receiving app looks for the artwork in a system font, another font it loads, or its own set of images. This is [why an emoji can look different across devices](../pochemu-emodzi-otobrazhayutsya-po-raznomu/).

Start with a test that separates text from an image. Open the [white heart 🤍](../../emoji/smileys/white-heart/) and copy the character. Paste it into a note next to the words “Thank you.” Download the PNG from the same entry and attach it to the note as an image. You may now have two identical hearts. Select the words together with the first heart and try moving them to a search field.

The first heart goes into the search field with the letters. You can use it to find the entry, type another one and delete it as part of the text. An attachment has different properties. You can enlarge it, crop it and send it as a file. It may stay behind in the note when you select the text. The same applies to a screenshot. If someone sends you a photo of a screen with a blank box, ask for the line as a regular message so you can check the codes.

That distinction narrows down where to look. If only the character disappears from the note, start with the font. If the first heart is there and the attachment shows an empty image frame, open the file and check that it finished loading.

## Why a blank box □ or ▯ appears

An app that cannot find suitable artwork may show a rectangular outline. Older emoji may still work while recent ones appear as boxes. This can happen even within the same group. A font might have the [melting face 🫠](../../emoji/smileys/melting-face/) from Emoji 14.0 but lack the [cracking face 🫫](../../emoji/smileys/cracking-face/) from Emoji 18.0.

**How to check the font**

1. **Open the text in another app on the same device.** For example, copy the sentence from the browser into a note. If the note shows the emoji, check the font settings in the first app.
2. **Check for app and system updates.** On [Android](../../logos/tech/android/) and [Windows](../../logos/tech/windows/), for instance, different apps can receive new designs at different times.
3. **Check the image in the catalog.** The [emoji catalog](../../emoji/) uses separate image files. You can see the design even if your keyboard lacks the character.

If you send directions, write the name of the landmark. A lighthouse beside the pier name can draw attention to it. An empty box at the end of the sentence leaves the reader guessing. The same principle works in [newsletters and advertising](../emodzi-v-marketinge/).

## What the question mark in a diamond means

The mark � has its own code point, U+FFFD. It is the [Unicode replacement character](https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-23/). Software reading data may insert � when it cannot convert some of the data into text. The same thing can happen to part of an ordinary word.

**What you can recover.** If the saved copy contains only U+FFFD, that code cannot tell you the original emoji. Find the original email, open the source file with its correct encoding or ask the sender to copy the character from the first message. Forwarding the affected copy will preserve the diamond.

This check also helps at work. Imagine asking customers to rate a service using one of three faces. In the response tool you can see all three expressions. After exporting the answers to a spreadsheet you see identical diamonds in their place. Treating the diamonds as a fourth response would distort the report.

Pick a row that is easy to find in the original and the export. Copy the answer from the form and check its code. Then open a copy of the export as plain text and check the same row. Finally, compare it with the spreadsheet. If the file still contains the original face, try importing it again with the encoding that the service used to create the file.

If the diamonds are already present in the export, go back to the form and export the answers again in another available format. Keep the original file separate until you have checked the result. Saving text after opening it with the wrong encoding can make the error permanent even when the source data allowed a full recovery.

For the report, check at least one example of each of the three faces so you know that you can tell them apart again.

## Why a flag can appear as letters

A country flag is a pair of regional indicators. On [Windows](../../logos/tech/windows/) one font may show letters while another draws a flag. The [font example](https://learn.microsoft.com/en-us/globalization/fonts-layout/emoji) shows how the browser affects the result.

**How to identify the country**

- Open the [flag search](../../emoji/flags/) and type the two-letter code. For Japan it is JP.
- Copy the original symbol if you can and check the code points. Plain text JP can look just like the pair of indicators.
- Scotland’s flag needs a different check. The [flag emoji guide](../emodzi-flagi-kak-ustroeny/) shows how to look for invisible tags if you see only a black flag.

## Why some emoji appear in black and white

Some symbols support two presentations. The face ☺ has the code U+263A. The text version ☺︎ adds U+FE0E, and the emoji version ☺️ adds U+FE0F. The similar face 😊 has its own code, U+1F60A. To switch between these two faces you need to change the base character.

Copy both forms from the [text and emoji table](../../emoji/text-symbols/) into one message. The selector requests a style. The final appearance depends on the available fonts and app support. Use an image when everyone must see the same color.

On a phone the two smiles can look almost alike. The difference matters when you search for an exact match. One email template might end with “See you soon ☺️” and another with “See you soon 😊”. Searching for the word “soon” can find both. A search that compares the exact characters in the emoji will pick only one. To collect every template with a smile, check both.

You can also verify which selector you copied. Paste the two versions of the sun side by side, ☀︎ and ☀️. The decoder shows separate lines. Each starts with U+2600 and the last code differs. Copy the one you want using the button next to it. This helps in an editor where the suns look identical and selecting an invisible character with the cursor is tricky.

## Which problem fits what you see?

| What you see | Possible cause | First check |
| --- | --- | --- |
| Empty box □ | Missing glyph | Paste it into a different app |
| Diamond with a question mark � | Decoding error | Check the original file |
| JP or BR | The app drew each indicator separately | Check the country code |
| Monochrome ☺︎ | Text presentation | Compare it with ☺️ |
| Two pictures instead of one | Unsupported sequence | Look for the joiner U+200D |

### When one emoji breaks into several pictures

Start with 👩‍💻 and 👩💻. In the first string, the invisible joiner U+200D sits between the woman and the laptop. In the second the two symbols are side by side. An app with a design for the [woman technologist](../../emoji/people/woman-technologist/) shows one portrait on the left and two pictures on the right. Another program might show the same pair of pictures for both.

How can you tell whether the joiner was lost or the program ignored it when drawing the emoji? Copy just the example on the left. The complete sequence is U+1F469 U+200D U+1F4BB. If the decoder finds only a woman and a laptop on separate lines, check for the joiner in the original. Sometimes copying the entire emoji from the entry again is enough.

Something similar can happen with a skin tone. The emoji 👍🏽 has two code points, U+1F44D and U+1F3FD. Pasting U+1F3FD on its own identifies only the tone. It could have belonged to a thumbs up or a different gesture altogether. Ask the sender to copy the entire gesture. Keep the [thumbs up skin tone list](../../emoji/people/thumbs-up/#skin-tones) handy when checking several options. Choose the one you need and compare the end of the sequence.

## Checking a specific emoji

1. Find the symbol in the [emoji catalog](../../emoji/). Each entry lists the name, release year and code points.
2. Compare the codes with those from the message. Check the end too. It may contain a presentation selector or a skin tone modifier.
3. Open the received message on a phone and a computer. If the codes agree but the drawings differ, compare the fonts.

When you contact support, include the app name and version, your device model and the place where the picture disappeared. Include a short example someone can paste into a test field. “See you soon 👩‍💻” is enough to check the difference between one portrait and two symbols. You can leave the rest of the private conversation out of the report.

Add a screenshot of that same line. The support team now has both the exact text and the result on your screen. If they open your example in their own app and see a single portrait, they can compare display settings. If U+200D also disappears when they save, they know which step to repeat to reproduce the problem.

## When to ask for the original

If you copied the literal square □, the decoder shows U+25A1. This is a geometric character in its own right. Like U+FFFD, it cannot identify the emoji the sender meant. If you got U+1F6D9 instead, you have found the lighthouse from the opening example.

Open the [lighthouse entry](../../emoji/travel/lighthouse/) to check the picture. If the meeting point matters, ask the sender for the name of the place.
