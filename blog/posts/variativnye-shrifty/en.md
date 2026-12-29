---
title: Variable Fonts for Websites and Logos. How to Set Weight and Width
description: Explore wght, wdth and opsz, set up a variable font in CSS and test wrapping on phones. Calculate when a single font file actually saves bandwidth.
tags: Typography, Variable Fonts, Web
---

The heading "Exhibition of Book Illustration" fit on two lines. An editor added the word "Japanese" and pushed the last word onto a third. The designer wants slightly narrower letters at the same height. If your font has a width axis, one setting can do that. If only weight varies, the Variable label beside its name won't help.

A variable font stores multiple drawings of letters in one file along with the data a program uses to construct intermediate styles. The type designer decides which changes are available. We'll read those settings, choose values for an exhibition website and give a developer what they need to reproduce the result.

## Why you can put 525 between Regular and Bold

A designer working with static files might receive Regular at weight 400 and Bold at 700. They'd like emphasis just a little heavier than body copy. They could look for a separate Medium style or try another way of drawing attention. With a variable weight axis ranging from 300 to 800, they can try 500, 525 and 550 without switching files.

Compare those three values on the line "Admission by invitation." Look at letters with narrow openings to see whether there's still space between strokes. In words with consecutive vertical lines, check how easily you can tell adjacent letters apart. Then reduce the text to the size of a photo caption. A difference you barely noticed on a poster can be decisive in small text.

![Ag at weights 400, 525 and 700](/assets/blog/variativnye-shrifty/example.webp "Compare the spaces inside both letters. All three samples use the same font size.")

Software calculates the intermediate design using data in the font. Adding an outline to existing letters produces a different result. The outside edge grows in every direction and inside spaces shrink. A variable type designer can adjust horizontal and vertical strokes differently and change spacing and individual details. That's why two fonts set to 525 can look quite different in weight.

## Which axes to look for in a font description

Each axis has a short four-character tag. It's handy when the editor uses a translated label, the font description says Width and your developer asks for the `wdth` range. Start with five tags in the [variable font guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts).

| Axis | What changes | Where to test |
| --- | --- | --- |
| `wght` | Stroke weight | Body copy and emphasis in one paragraph |
| `wdth` | Width of letterforms | A long name on a narrow card |
| `opsz` | Optical size, a design suited to a particular text size | One phrase in a caption and a large heading |
| `slnt` | Angle of slant | Projecting parts of neighboring letters |
| `ital` | Choice of upright and italic styles | Lowercase letters in a quotation |

Compare the last two rows. A slanted letter can retain its original construction. In italics a designer might draw it differently. Put the upright and italic forms of lowercase Cyrillic t beside each other in a typeface with Cyrillic support. Check the upper part and count the vertical strokes. Some families change the shape itself, others just tilt it.

A particular file might have only one or two axes. Sometimes upright styles come in one file and italics in another. Custom parameters are possible too. For example, an axis could adjust corner roundness. Record its case-sensitive tag and check the limits with the type foundry. Transferring values from another typeface simply because the labels match can be risky.

## What to test on an exhibition website

Suppose we have an experimental typeface with weights from 300 to 800 and widths from 80 to 110 percent. The designer also provided optical sizing for the upright style. Italics come separately. These are assumptions for this example. Check the ranges of your own file and confirm the license covers website use before trying these settings.

Build a page with actual exhibition copy. Take a short title, "Book," the long "Exhibition of Japanese Book Illustration," a hyphenated artist's surname, dates and ticket prices. Include the caption "Etching, paper, 1968," a gallery description and a "Buy ticket" button. For the Russian version, include a name with the Cyrillic letter yo, a ruble sign and a gallery number with the numero sign. It's easy to miss these characters if you look only at the supplier's Latin specimens.

Choose three roles. For the gallery description start with 400, for the button 550 and for the title 680. Keep the usual 100 percent width throughout. Put wide and narrow copies of the same page side by side. Compare them at the scale visitors will read. It's hard to judge fine strokes from an enlarged screenshot.

Look at body copy first. If visitors can't distinguish the highlighted tour time, raise its weight from 550 to 600 and look at the whole paragraph again. The time should be easy to spot without getting in the way of the surrounding words. Once you've found a workable pair, try it on the ticket caption too. That tells you whether the page needs a fourth style.

## How to fit a long heading at a comfortable size

Now restore the word "Japanese." On the wide screen the heading looks natural. On a phone, "Illustration" occupies a third line. Check whether that's really a problem. There might be room in the card for a meaningful three-line break that's easier to read than two tight lines.

Make two more narrow cards at the same font size. Set the first to 95 percent width and the second to 90. Leave letter spacing alone. On the Russian site, look at letters with several vertical stems and pairs where neighboring strokes can merge. If thin gaps disappear, move back a few steps. The slider follows the type designer's drawings. Scaling a finished picture horizontally would change the proportions of every stroke.

A width of 90 percent doesn't guarantee a 300-pixel line will take up exactly 270 pixels. Its length depends on the letters, their combinations and spacing. Measure the result in a browser. If you got two lines only when the card was exactly 320 pixels wide, make it a little narrower. A favorite icon might appear beside the text or the user might enlarge it. Leave room for further wrapping.

Let's record a choice for the example. We'll keep the long title at 95 percent on narrow cards and allow three lines. The wide page keeps its regular width. The short word "Book" stays untouched. An intermediate value came in useful without reducing the height of the letters, even though we reconsidered the original two-line goal.

## How to pass the settings to CSS

The developer will need the web font file, its version and the ranges in the description. Here's an example declaration for our hypothetical upright style. Substitute your own family name and path.

```css
@font-face {
  font-family: "Exhibit";
  src: url("/fonts/exhibit.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 80% 110%;
  font-display: swap;
}

.exhibit {
  font-family: "Exhibit", sans-serif;
  font-weight: 400;
  font-optical-sizing: auto;
}

.exhibit-title {
  font-weight: 680;
  font-stretch: 100%;
}

.exhibit-card-narrow .exhibit-title {
  font-stretch: 95%;
}
```

The `exhibit` class goes on the overall exhibition section with the heading inside. The narrow card needs a parent element with the `exhibit-card-narrow` class. With this setup the designer decides which cards change width. Loading the font alone won't make the letters respond to screen size.

The `@font-face` declaration tells the browser which values the file can provide. The rules below choose specific settings for the text. If you declare only 400, the browser gets different information about the family's capabilities. When a slider works in an editor but all the website text looks alike, compare these lines and the name of the loaded file first.

Ordinary CSS properties are convenient for common parameters. The lower-level `font-variation-settings` property is useful for custom axes. If the same rule includes both `font-weight: 680` and `font-variation-settings: "wght" 400`, you've assigned conflicting values to one axis. Remove the second declaration and check whether the ordinary weight setting takes effect.

Check one more case. An editor has bolded a single date inside the section. The heading styles stay the same but the emphasized passage has its own weight. Select the date itself and compare its settings with the neighboring word. Add a separate rule for emphasis within headings if needed. Then open a regular paragraph with a bold date and check that the change for large text left the small type alone.

## Why optical size matters when you've already chosen a font size

Take a short caption below a print and a gallery heading. Place them together and temporarily enlarge a screenshot of the caption to the height of the heading. With an `opsz` axis, the smaller text may have wider openings, stronger fine strokes or more space between letters. The details depend on the typeface.

The property `font-optical-sizing: auto` lets the browser choose optical sizing based on text size when the font provides that axis. Compare it with `none`. If you see no difference, check for the axis in the loaded file and see whether someone fixed it manually. Read the caption on a phone at normal scale. Keep automatic sizing if small letters read clearly and wrapping still works.

## When one file reduces page weight

Let's use hypothetical file sizes to see what to measure on your project. Say one static upright style takes 32 KB, another 34 KB and a third 36 KB. That's 102 KB together. A variable file with the same characters takes 78 KB. If the first page uses all three styles, you save 24 KB in font files.

Now the visitor opens a page with one paragraph requiring only the first file. The choice changes. The static version needs 32 KB, the variable one 78 KB. The 46 KB difference now favors the static version. If the schedule uses italic quotations, add italics to the relevant option. Compare the same scripts, formats and character sets.

Check the calculation in the network panel of your browser's developer tools. Open the page with an empty cache, filter for fonts and record the transferred data. Repeat on the ticket page and when moving between galleries with the usual cache. Also watch how the heading wraps after loading. Our article on [lower-impact web design](../ekologichnyj-veb-dizajn/) covers other ways to reduce downloads.

## How to find out why a font disappeared on a phone

One particularly deceptive case is when the English exhibition title matches the design and the Russian one suddenly looks wider. Both elements specify the same family. Select the Russian text itself in developer tools and see which font the browser actually rendered for those characters. The requested family can differ from the file supplying a particular letter.

Imagine the vendor prepared separate Latin and Cyrillic files. The developer included one to save bandwidth. The specimen page contained only Latin letters and numerals, so the error surfaced with the actual titles. Check the second file and test again with the Russian word for "exhibition," a surname and a price. Sometimes a ruble sign alone gives away the fallback font.

Another cause shows up on a slow connection. While the main font loads, the browser may display a fallback. Wider letters make the heading occupy three lines at first, then shrink to two and shift the button beneath it. Open the page with network throttling and record the screen. Play it slowly and note the button's position before and after the swap.

Compare fallback families on the longest title and choose one with a closer line length and letter height. Try reserving room for another line under the title. Then enlarge the text in the browser again and check that the price and button remain available. If you had to clip the title to fix the problem, revisit the card layout.

If all you have from the previous exhibition is a photo of the poster, try [identifying the typeface from an image](../kak-uznat-shrift-logotipa/). A close match in letter shapes won't tell you which file the designer used. Ask for the version and axis settings.

## What to preserve in the logo and what to record in the guide

For the exhibition you can set the short name in the same family, choose an exact weight and adjust spacing between individual letters. Keep an original with editable text. For a static [wordmark](../wordmark-logo/) make a copy with outlined letters. After converting the letters to paths, font sliders no longer apply to that copy.

For a [dynamic mark](../dinamicheskij-logotip/), decide which parameters can change. In an exhibition title sequence the letters could expand from 95 to 105 percent at a constant weight. Check both ends, intermediate frames and a still version. At the widest point the last letter should remain in the frame. Save one approved drawing for the printed poster.

In the [brand design system](../dizajn-sistema-brenda/) keep the original long title, settings for the two card widths, font size, line height and a screenshot of the result. Add the filename and version. The next designer can open the page, insert a new exhibition title and see which property to change if one word ends up on the third line again.
