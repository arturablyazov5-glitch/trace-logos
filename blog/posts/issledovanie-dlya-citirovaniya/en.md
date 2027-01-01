---
title: How to publish original research that others can cite
description: Counting white pixels in 20 logos produced three different answers. Here are the worksheet, method, median calculation and limits of the finding.
tags: Data, Logos, Research
---

"The average logo is 38 percent white." That's a headline I'd strike from my own research. The number is calculated correctly. We learned no such thing about logos in general.

We took twenty specific SVGs, placed them on white and rendered them as squares with a side of 256 pixels. In eight finished images more than half the pixels were pure white. The mean share of white across all twenty files was 37.96 percent. The median was much lower at just 17.61 percent. Each of those answers has a particular use worth citing.

We'll follow a designer's internal question all the way to an open worksheet. We'll try to break the method, change one condition and see which finding stands. To repeat the test, take the [CSV of raw counts](/assets/blog/issledovanie-dlya-citirovaniya/pixels.csv). It contains twenty rows, with just one column that requires familiarity with filenames. You can check the rest with an ordinary calculator.

## Why count white pixels?

Imagine a gallery of sample apps. Each example has a square white tile with a mark on it. Some tiles resemble colored buttons. Others nearly disappear against the white page. A designer proposes a fine line around every tile. A developer asks how often that problem actually occurs.

We could approach the question several ways. Check whether a white background touches each edge. Measure the contrast between the lightest areas and the page. Ask a group of people to arrange the marks by perceived size. We started with a smaller question. In how many finished tiles does at least half the area match the page background in color?

That immediately tells us what to measure. A white opening in a letter goes into the count too. If there's a barely visible gray shadow near the edge, those pixels no longer match exactly. Both details may matter to the designer, so we'll leave the decision about the border open for now.

![Twenty tiles and their individual shares of pure white pixels. The eight with over half white include Apple, Nike, Figma and Notion.](/assets/blog/issledovanie-dlya-citirovaniya/tiles.webp "The renderings have been reduced for comparison. The numbers below them come from the 256 by 256 versions before we assembled this illustration.")

## Building a sample with a clear scope

We deliberately looked for different constructions. We took several apps with colored backgrounds, several black silhouettes on light fields and marks made of separate colored pieces. We added services with recognizable letters. That's a convenient set for finding extreme cases. The result depends on how many examples of each kind went into the folder.

Look at [Spotify](../../logos/media/spotify/) and [Apple](../../logos/tech/apple/). In one file a colored field occupies most of the square. In the other white space surrounds a silhouette. Collect twenty examples of just one of these kinds and you'd get a very different mean. Giving only the sample size without explaining selection would leave readers with the false impression of a random sample.

:::widget icon-row
media/spotify
tech/apple
design/figma
market/avito
:::

We kept each file's name from the catalog. Extract the list from the first column. It includes [Figma](../../logos/design/figma/) and [Avito](../../logos/market/avito/). For a test of your own, replace four entries with four new files from the [design tools collection](../../collections/design-tools/). Write down why you chose those four before doing the arithmetic. Then calculate the measure again. That becomes your extension of the research with a different sample.

A brand often has several versions. A full name, a compact emblem and a single color application can differ greatly in area. We used the primary files named in the CSV. A route to the right version and the date of the copy matter more here than a long promotional description of the company. We collected the data on a local copy of the catalog on December 26, 2026. If the source has changed, compare the drawing itself first. The old number belongs to the old file.

## Four conditions you need to repeat the test

Start with the [Figma](../../logos/design/figma/) source. Its name in the table is `figma.svg`. We opened it with Sharp 0.34.5 at an input density of 300. We set a 256 by 256 output square, used the `contain` fit and specified a white background. This fit preserves proportions and pads the remaining space to a square. We placed transparent areas over white. We converted the result to sRGB and read the three channels of each pixel.

For the first count, a white pixel needs three channel values of 255. In the second, each channel must be at least 245. A pixel with values 255, 255 and 244 falls short in one channel. It makes neither count. Checking only the mean of the three channels would have admitted it as nearly white. A method that merely says "light colors" leaves too much room for interpretation.

Here's a short calculation for one file. Save it in a project with Sharp installed and place the relevant SVG beside it. If your process has already converted the file to PNG, start by comparing the dimensions and background color. Otherwise you may spend time trying to work out where the extra margins came in.

```js
const sharp = require('sharp')
async function count(file) {
  const png = await sharp(file, {density: 300})
    .resize(256, 256, {fit: 'contain', background: 'white'})
    .flatten({background: 'white'})
    .removeAlpha().toColourspace('srgb').png().toBuffer()
  const rgb = await sharp(png).raw().toBuffer()
  let exact = 0, near = 0
  for (let i = 0; i < rgb.length; i += 3) {
    const low = Math.min(rgb[i], rgb[i+1], rgb[i+2])
    if (low === 255) exact++
    if (low >= 245) near++
  }
  return {file, exact, near, total: rgb.length / 3}
}
count('figma.svg').then(console.log)
```

Each file gave us 65,536 pixels. In `figma.svg` exactly 50,909 were pure white. Divide that number by 65,536 and multiply by a hundred. The result is about 77.68 percent. The more permissive condition raised the count to 51,509. A useful detail for anyone preparing a chart is that both columns include pure white pixels. Adding the columns would count those pixels twice.

If you received two formats, check [what changes between SVG and PNG](../svg-ili-png-dlya-logotipa/). A supplied thumbnail may already have smoothed edges before you take your first measurement.

## The mean, the median and the promise about half

Sort the worksheet by `exact_white`. The smallest entries belong to `tiktok.svg` and `puma.svg`. The first has 4,846 pixels and the second 4,919. At the other end sits `nike.svg` with 54,124. There's a considerable gap between them. To answer our tile question we only need the rows with a value above 32,768.

There are eight out of twenty. Had a file contained exactly half white pixels, we'd have needed to account for it separately. At the beginning we asked about "at least half". In the short result we reported "more than half". Check the column. There are no exact ties here. In another sample that one word could change the answer.

| Editorial question | Calculation | Result |
| --- | --- | --- |
| How many tiles exceeded half? | Rows above the threshold | 8 out of 20 |
| What share of all pixels is white? | Total white divided by 1,310,720 | 37.96% |
| Where is the middle of the ordered list? | Average of positions 10 and 11 | 17.61% |

The mean has a convenient property here. All cells have equal area. You can calculate each of the twenty percentages first and then take their average, or divide total white pixels by total area straight away. You'll get the same answer. Mix files with sides of 32 and 1,024 pixels in the folder and the large file gets far more weight in the combined area. There's little reason to give it that advantage in a question about equal tiles.

The median is easy to check by hand. Tenth place belongs to `duolingo.svg` with 10,114 pixels and eleventh to `youtube.svg` with 12,968. The average of those two figures is 11,541. Divide by the area. The gap from the overall mean arose because eight files with extensive white fields raised the total substantially. In the middle of the ordered list we still have pictures with relatively little white.

## Challenging the result

"You counted only pure white. Smoothed edges and areas near light outlines will have almost identical pixels." That's a fair objection. Switch to the `near_white` column. The mean rises to 38.69 percent and the median to 17.71. Eight files still cross the halfway mark. For the original question about tile count the answer held up to this particular change of threshold.

Here's a stronger objection. Take a solid dark square and cut a large white hole in the middle. Now place a small dark square in the center of a white field. Adjust their sizes until the amounts of white match. On a white page the edges of the first tile will stand out perfectly and those of the second will vanish. We could measure the area down to the last pixel and still give the wrong advice about a border.

For the next experiment I'd count matches separately along the outer perimeter. A square with a side of 256 has 1,020 distinct pixels there if you count each corner once. Then I'd try a strip several pixels wide. That answers another question and deserves its own column. The exact way you choose the margins inside an SVG can also affect the result.

## Take the whitest logo out of the table

A reviewer might suspect that one striking picture was deliberately chosen to carry the whole conclusion. That's easy to test in our export. Take the row with the most white pixels, remove it temporarily and see whether the old statement still has a basis.

Remove `nike.svg`. Seven of nineteen tiles clear the threshold, about 36.8%. How much area is white? The `exact_white` column now sums to 443,368 pixels out of 1,245,184, or 35.61%.

Restore that file and drop `tiktok.svg` from the other end. Eight of nineteen tiles pass, about 42.1%. White pixels now account for 492,646 of the same 1,245,184, or 39.56%. A headline saying “over forty percent” holds for the number of tiles in the second test and fails for their area. One noun decides whether the headline survives a fact check.

How might you use that range? Suppose the team had agreed to create a special display mode if at least four tiles in ten turned out mostly white. With the complete sample the condition holds exactly at the boundary. Change a single entry and the decision could change. I'd first ask for the list of actual tiles on the planned screen. If you know which four brands will appear in the first row, check those four directly and skip the assumptions about the average.

Keep the two trials separate from the main table. They contain no new observations. We simply showed how the answer depends on the contents of a small collection. There are no grounds for presenting those two limits as a statistical estimate for the whole catalog. They do help an editor see why the headline needs to keep the words about twenty selected files.

This exercise has another practical benefit. When you measure again in a month, adding a new logo and replacing an existing brand's source file provide different explanations for a changed figure. Keep the file list for every export and a separate check date. You'll be able to separate both causes and report the contribution of each.

## What to leave someone taking a single line

For this article we could say, "In a Trace Logos check of twenty deliberately selected primary SVGs, eight images contained more than half pure white pixels after fitting into white squares measuring 256 by 256." If space allows, include the date of the dataset and a link to the CSV. If an editor cuts the words about the background, the sentence no longer contains enough information to verify the result.

Our study of logo proportions used different units. There the question was whether a particular word would fit its allotted space. It's tempting to carry those findings over to the color of empty space. A wide wordmark will leave strips above and below. Without the file itself, though, we don't know the color of its background. The new question required us to open the sources again.

Before publishing, give the worksheet to someone who took no part in the calculation. Ask them to find the eighth row above the threshold, name the two middle files and explain what happens to a transparent pixel. If they can do all three, readers have more than a ready headline. They can check the conclusion, raise a precise objection and calculate a result of their own.
