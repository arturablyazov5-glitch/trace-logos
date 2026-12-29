---
title: What download counts reveal about demand for logos
description: In a December 25, 2026 snapshot of Trace Logos, 27 entries accounted for half the combined count. We separate file downloads, clipboard copies and a gap of 934.
tags: Catalog, Analytics, Demand
---

How many times did people download logos from [Trace Logos](../../logos/design/tracelogos/)? The export for December 25, 2026 gives a clear answer. People downloaded files 113,528 times. Open the neighboring section of that same export, also called downloads, and add up the numbers for individual logos. You get 142,841. That's a difference of nearly thirty thousand.

That second section tells us which marks account for the most actions in the catalog. In our snapshot it took just 27 entries to reach more than half the total. If you have an evening to check a few dozen files after a change to the export process, that's a useful place to start. Picking the format in greatest demand for each of those marks would take more information.

Let's work through the numbers from the beginning. We saved a [snapshot of the counters on December 25, 2026](/assets/blog/skachivaniya-i-spros/data.json). The measuredAt field gives the time in UTC, eighteen seconds after midnight. Every figure in this article refers to that file. Logo pages and rankings refreshed when the site builds may show different numbers.

## Accounting for 29,313 actions

The attachment has two levels of aggregation. The actions section gives separate totals for saved files and clipboard copies. When preparing the export, the program checks the format of each row. SVG, PNG, ICO, WebP, PDF, EPS, AI, ICNS and ZIP go into the first total. Two copy operations for SVG and PNG go into the second. Records qualify if their identifier begins with Icon/.

In this section downloads shows 113,528 and copies another 28,379. Add the two figures. We get 141,907 actions of those known types. About four out of five involve files. If you're responsible for the export window and deciding whether to keep the copy button prominent, the snapshot already gives you a reason to include it in the next test.

The counter for individual icons has a broader rule. For identifiers with that same prefix the build script adds values across all variants and formats. It skips the separate check against the list of nine extensions and two operations. The project code notes that this counter includes embeds too. The finished snapshot has lost the details of individual actions.

Now we can finish the subtraction. The difference between the sum for individual icons and file downloads is 29,313. Clipboard copies account for 28,379 of that. The remainder is 934. We know those actions made it into the broader counter. Assigning the whole difference to a specific operation without a detailed export by format would be guesswork.

![A mechanical display dated December 25, 2026 shows three figures, 113,528, 28,379 and 934. Together they give a counter reading of 142,841.](/assets/blog/skachivaniya-i-spros/figure.webp "The blue part of the scale shows file downloads and turquoise shows copies. The narrow gold strip on the right represents the remaining 934 actions.")

Pause here and try to reconstruct a single row from the totals. Finding out why that fails also tells us what claims the table can support.

## How many files came from one messenger?

The snapshot shows 10,240 for [Max](../../logos/social/max/). Imagine we have just this counter and the overall totals above. Could all 10,240 actions have been file downloads? There's room for them in 113,528. Could every one have been a copy? The copy total is also large enough. Both extremes fit the visible figures.

Check the arithmetic. In the first scenario the other entries share 103,288 downloads, all 28,379 copies and the remaining 934. In the second they share 113,528 downloads, 18,139 copies and the same remainder. Both scenarios leave 132,601 actions for the neighbors. Knowing the largest listing's total doesn't help us choose between them.

:::widget icon-row
social/max
social/telegram
bank/sber
social/vk
market/ozon
:::

You could take the overall percentage of downloads and multiply it by a listing's count. With a little rounding you get a neat whole number for any participant. That assigns the same copy share to every listing. It would be identical for [Telegram](../../logos/social/telegram/) and [Sber](../../logos/bank/sber/) purely because of how we wrote the formula. Testing that assumption would require separate format rows for each mark.

We can extract a little more information by looking at a group. Take the first ten entries. They total 46,020 actions. In the entire snapshot there are just 29,313 actions outside file downloads. Even if the top ten got every one of them, that group still has at least 16,707 downloads. Its upper bound is the complete sum of the ten entries. The range is broad, yet both bounds come straight from the file without assumptions about user behavior.

Check the [messenger logos](../logotipy-messendzherov/) for variants of one service and count how many distinct rows those files occupy in the export. Keep that count handy when merging versions.

## Reaching half the counter in 27 rows

Our next question requires no format breakdown. We want to know how much catalog activity concentrates in a few entries. Open the top level downloads section. Each pair has an internal identifier on the left and a cumulative count on the right. We took just these pairs and preserved the keys exactly as written. We kept similar names and differences in capitalization separate.

The snapshot has 1,486 such keys. That's the number of records with a cumulative counter. A participant missing from the file never enters the calculation. For all shares below, the unit remains an export key. To measure coverage of the entire catalog we'd have to match the keys with a list of available pages on the same date.

Sort rows by the number on the right in descending order. Put a running total in the next column. The first row gets its own value. For each subsequent row add its count to the previous total. At the bottom check for 142,841. If you accidentally included actions too, you'll find a large extra contribution there.

| Rows from the top | Cumulative actions | Share of total |
| --- | --- | --- |
| 1 | 10,240 | 7.17% |
| 5 | 30,550 | 21.39% |
| 10 | 46,020 | 32.22% |
| 20 | 64,455 | 45.12% |
| 27 | 71,994 | 50.40% |
| 50 | 85,824 | 60.08% |
| 100 | 103,826 | 72.69% |

Half the total is 71,420.5. At row 26 we'd reached just 71,098. The next one added 896 and carried us over. That's where the opening figure of 27 comes from. It's less than two percent of the rows. If you send the first 27 files for manual checks, their keys really do represent over half the actions in the source snapshot. Their share of future requests remains unknown.

One more difference helps with planning. The top fifty contribute 85,824 actions. The next fifty together add just 18,002. That averages about 360 per additional key. If you still haven't checked a single transparent file or long wordmark at this stage, it may pay to choose the next batch by the construction of the artwork.

## Why the average is 96 while the middle entry has seven

Divide all actions by 1,486. The result is about 96.12. You might pick a listing at random and conclude that its seven actions spell failure. Check the middle of the sorted list. With an even number of rows there are two central entries, numbers 743 and 744. Both counters read seven. That's the median.

At the bottom are 273 rows with a single action. A total of 654 rows have counts from one through five. Together they contribute 1,449 actions, just over one percent of the sum. Raise the upper limit to ten and the group grows to 822 rows. That's already more than half the keys, though together they contributed just 2,732 actions, about 1.91% of the total.

It's easy to confuse two different halves here. You can reach half the actions in 27 rows from the top. To inspect half the distinct keys you need 743 rows from either end. The first approach works for checking frequently used files. The second helps an editorial team understand the variety of source assets it handles.

Take the [messenger collection](../../collections/messengers-social/). Several big entries near the start of the snapshot belong to this group. Selecting by the combined counter alone might bring several similar square marks into the trial batch. A logo audit also needs a wordmark, a version for a dark background and a file with unusual proportions. The statistics give no guarantee that your first batch will include them.

## What another date would tell us

So far we've used a single cumulative snapshot. It can't tell us how many of the 273 solitary actions happened yesterday. Consider two practice keys. One has a thousand today and the other two hundred. A week ago the first had 995 and the second 20. The first gained five in a week and the second 180. The first still ranks higher in today's table. I'd send the second for a review of recent changes.

To repeat that calculation with live data, save another snapshot using the same counting rules. Bring both dates into the same time zone. Join rows on the complete key. Where both sides have a value, subtract the older count from the newer one. Set aside any negative differences and check for changes in keys or counting methods. A minus sign alone hardly means someone returned a logo.

For a key that appears only in the second file, the initial date is unknown. The page might be new. It might previously have used a different name. A history of logo versions helps here. If an image changed while the key stayed the same, old actions stay attached to it. Calling the entire accumulated count demand for the new drawing would be misleading.

Even two dates won't give us the number of different people. Someone might download an SVG and then open another version and take a PNG. The program records two file actions. Another person may save one archive and use it in several projects. We have no information about subsequent use. Dividing the sum by the number of visitors wouldn't give the percentage of designers who chose the mark.

## What to add for a question about popularity

Action counts have another limitation that two dates can't solve. We don't know how often people even had the chance to choose a particular mark. Compare two practice listings over a week. One appeared ten thousand times in a list and the other a thousand. The first led to a hundred saves and the second forty. The first has more saves. The second has more saves per hundred appearances, four against one.

That difference could determine the next piece of work. To ease server load, check the size of the file served a hundred times. To decide which mark deserves a trial higher in the list, the second is already worth a look. For that experiment we'd also need to know the circumstances of each appearance. An exact name query and a chance encounter on the home page give different reasons to open a listing.

For the next report I'd choose one place on the site and one action in advance. For example, take just search results and count visits to the logo page from a visible row. Each key needs a count of appearances in the visible list, its position and the number of visits. Compare entries that occupied similar positions for similar queries. Downloads from the logo page can be a separate next step.

That approach helps investigate a zero. If nobody saw the mark, zero visits tells us little about choice. If people saw it often and kept opening a neighbor, start with the image, name and label. A listing people open and leave before saving presents a different problem. An editor might investigate the available formats first. Our snapshot lacks all these intermediate steps. It can still handle a task for which completed actions are enough.

## Can we claim we covered half the downloads?

Suppose an editorial team can open thirty files manually after an export change. I'd take the first 27 keys in the table and match each to its current listing. For the other three places I'd choose different cases using the guide to handing logos to a team. Perhaps a long composition, a light version on a transparent background and a mark with several embedded pictures. If the first group already covers those cases, spend the three free spots on other features.

Give file saving and copying separate columns in the test report. Check that the file opens after clicking the button and clipboard contents paste into a blank document. Record the variant name and chosen format. That immediately tells you which operation produced an error. A single aggregate counter on the page lacks that detail.

Before sending the report I’d strike “We covered half the downloads.” The first 27 keys account for 71,994 actions. Apply the same test as for the top ten. Subtract all 29,313 actions of other types and the lower bound is 42,681 downloads. The upper bound is 71,994. Half the downloads, 56,764, lies inside this interval. Both answers fit the data.

One sentence survives intact. “The first 27 keys accounted for 50.40% of all logo actions in the December 25, 2026 snapshot.”
