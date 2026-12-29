---
title: How to Build a Brand Color Palette and Check Contrast on Your Site
description: Build a five-color palette for a river tour company with hex codes, contrast calculations, booking buttons, a dark theme and a printed ticket.
tags: How-To, Design, Branding
---

Replace the white lettering on a yellow "Choose a sailing" button with dark lettering. In our example the contrast ratio goes from 1.72:1 to 9.33:1. The shade of yellow stays exactly the same. Show the client a row of color swatches alone and they'll approve the same palette in both cases.

So for every brand color, we'll write down **what to use it for and what goes behind it**. We'll build a palette for a fictional river tour company called Both Banks. It has to work at the pier, on the online timetable and on a ticket that passengers open on their phones late in the evening. You can follow the steps with your own project or borrow the codes in the table for a first trial.

## Which pictures to collect before choosing colors

Picture a passenger standing in front of the ticket booths. They have a booking confirmation on screen and six different companies' counters in front of them. Three display photos of water. Two feature little white boats. A new blue sign with a wave might disappear in those surroundings even if it stands out on the designer's white page.

Photograph the booths from the point where people arrive on the waterfront. For an online business, collect a screen of search results or offer cards. Pick five to ten options a customer might genuinely consider. If your river trip lasts an hour, a nearby walking tour might make the list. It follows a different route but competes for the same hour of a tourist's free time.

Place two swatches beside each picture. Take one from the logo and one from the largest patch of color visible at a distance. Learn [how to find a logo's color](../kak-uznat-cvet-logotipa/) to get exact values from the original artwork. Sampling a photograph tells you how paint looks in shade or behind glass. Label those samples separately so you don't accidentally send a printer a shade captured on an overcast morning.

Compare the columns. The logos might all use different colors while the booths look identical from a distance thanks to a blue canopy. A wide stripe across the counter might help. Our collection of [travel service logos](../logotipy-servisov-puteshestvij/) shows which details survive when an entire sign has to fit in a little icon beside a price.

## How to choose a primary color from several candidates

Both Banks has a constraint. The pier already has dark teal handrails and matching frames around the ticket windows. Repainting them would cost a lot. We'll take a similar shade for the ticket header and the background of the sign. On screen, we'll start with `#103D43`. It looks dark enough to try light lettering. Among the neighboring booths, this will be a new band above the window.

What if the business doesn't have its own premises yet? Make two or three versions of one picture. Keep the photograph, copy, scale and logo placement constant. In one version try a color that fits familiar industry conventions. In another use the rarest color from your first collection. In a third, repeat the shade of something a customer takes home. For a [beauty salon](../logotip-dlya-beauti-salona/) that could be the envelope for a gift certificate.

Ask the same question about each version. How would a customer explain to a friend which booth to find? "Under the dark stripe" works as long as there's only one. When a similar booth appears next door, you'll need another clue. Our idea came from the pier itself. Print the boarding point number on a prominent yellow panel and repeat it on the ticket.

## How to find an accent and decide how much room it gets

If you need ideas for a second color, open a color wheel. Adjacent colors have small differences in hue. Try them as backgrounds for different sections. Opposite your primary hue you'll find a candidate for a striking detail. Three points at equal angular intervals give you a triad. That can help distinguish three independent series such as city cruises, countryside tours and sunset trips.

The wheel gives you combinations to try. To see whether passengers can read a departure time, check lightness separately. Let's take a warm yellow, `#FFB841`, for the accent. Place pale turquoise `#86D4CA` alongside it. Despite the difference in hue, the contrast ratio of this pair is only about 1.01:1. Draw a turquoise line across the yellow panel and see how fine it looks.

For a first layout, try the familiar 60/30/10 proportion. Give over half the space to a quiet background, about a third to the primary color and a small part to the accent. You can skip counting pixels. The exercise makes you decide which detail gets the scarce color. On a ticket we'll highlight the pier number. On the booking form we don't know the pier yet, so the button to choose a sailing gets the yellow.

For a moment, give the price, date and discount yellow backgrounds too. Step back from the screen and find the pier number again. If your eye has to visit every panel in turn, restore the usual colors for date and price. You could make dates larger and place the price at the right edge of the row. Neither treatment requires another shade.

## Five colors you can use to lay out a ticket

Add a background, a text color and a link color to the two shades we picked. Five is a convenient starting point because you can test the entire booking process with this set. A printed card without links might need four. A form with errors and warnings may require extra colors.

| Role | Screen hex | Where it goes |
| --- | --- | --- |
| Dark primary | `#103D43` | Ticket header and buttons on light backgrounds |
| Yellow accent | `#FFB841` | Pier number and buttons on dark backgrounds |
| Paper | `#F7F4ED` | Page, ticket and light lettering on dark backgrounds |
| Ink | `#182325` | Timetable, price and lettering on yellow panels |
| Link | `#0F766E` | Underlined map link on a light page |

Print the ticket or open it on a phone with realistic data. Place "Pier 12," "Seat 21," a departure time of "12:20" and an order number together. If you have to stop and work out which number refers to the pier, keep both the number and the word on the yellow panel. A single large numeral might make an attractive cover and be of little help during boarding.

## How to check text contrast

Open a [contrast calculator](https://webaim.org/resources/contrastchecker/) and enter two codes. Use the first field for the letters and the second for the background immediately behind them. With opaque colors, swapping them gives the same number. Dark text on a light surface and light text on a dark one can look different, so view both at the intended size.

[WCAG 2.2 criterion 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) sets a minimum contrast ratio of 4.5:1 for regular text at level AA. Large text needs 3:1. Large means at least 18 points or 14 points in bold, approximately 24 or 18.7 CSS pixels respectively. Lettering within a logo has an exception. The timetable, trip name and button label still need to meet the thresholds.

![White and dark numerals on the same yellow](/assets/blog/kak-podobrat-cvetovuyu-palitru-brenda/example.webp "Keep the background fixed. Switching from white to #182325 increases the contrast ratio from 1.72 to 9.33.")

| What we tested | Color pair | Contrast |
| --- | --- | --- |
| Time on the ticket | Ink on paper | 14.64:1 |
| Trip name | Paper on dark primary | 10.80:1 |
| Pier map | Link on paper | 4.98:1 |
| First button | White `#FFFFFF` on yellow | 1.72:1 |
| Revised button | Ink on yellow | 9.33:1 |

The numbers in the table are rounded for readability. Check borderline pairs before rounding. A ratio of 4.49:1 falls short of 4.5:1. If your layout barely passes at one precise setting, allow a little headroom and check thin numerals on a phone.

The revised button still has a catch. Its yellow fill has only 1.57:1 contrast against the light page. The lettering is legible, yet the panel edge is hard to distinguish. If people need that boundary to identify the control, check it against the [non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast). It specifies a 3:1 threshold against adjacent colors for essential visual details. On our light page a dark button with light lettering is easier. We'll keep yellow for the dark header.

## What passengers see in dark mode or without color

Open the same ticket against the dark `#103D43` background. The text is light now and the yellow number still stands out. The original green map link gives about 2.17:1 against this background. For [dark mode](../logotip-dlya-temnoj-temy/) try the pale turquoise we saw earlier. Against the dark background it gives 6.94:1. To stay within five colors, use the light paper color and keep the underline.

Check service notices. Suppose a sailing is canceled. A red dot is easy to add on screen, yet on a monochrome printout it tells people little. Put "Canceled" beside the time. For a rescheduled trip, show the new time. The [use of color criterion](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) calls for other visual cues to convey the information too.

Simulate different types of color vision and separately turn a copy of the layout grayscale. The simulation will help spot similar markers. The grayscale copy shows which areas have almost equal lightness. Give someone the copy and ask them to find the next available sailing. If they pick a canceled trip, ask where they expected the label to be.

:::warning When a photograph is the background
A white departure time may read well over dark water. Crop the shot for a phone and the letters could land on a white hull. Put a solid band behind the time or check the lightest area beneath each line in every crop.
:::

## How to find surplus shades in a finished layout

Before printing the ticket, open the payment page alongside it. Show "Choose a sailing" in one window and "Pay" in the other. Both are primary actions on a light page. Compare the fills. If they look almost identical, inspect the numeric values. Sometimes one designer takes the shared color and another samples the edge of an image where the transition to white has already begun.

There's a less obvious cause too. The fill may have the right code while the group containing the button has reduced opacity. On white, the dark color gets lighter. Check the group settings and the state of the button first. The second screen might show the moment before the passenger has picked a seat, when the button is unavailable.

Make a copy of the screen for the default, hover and keyboard focus states. Navigate the form by keyboard and see whether you can tell which control has focus. A dark outline that stands out on the page might disappear against a button of the same color. Leave a gap in the page color between button and outline, then test again. That can save the palette from accumulating shades like "even darker green."

Pay particular attention to pages supplied by partners. Suppose a booking service lets you change only the fill and always uses white lettering. Give them the dark primary for that field. White text on it has about 11.86:1 contrast. Write down why the partner's button differs from the yellow one in the header. Otherwise a colleague might mistake the intentional difference for an error and restore an illegible combination during an update.

After checking the form, consolidate repeated codes into one style and name it for its job. "Text on accent" tells designers what to use when a second yellow panel appears. "Almost black two" sends them back to the sample.

If two nearly identical shades remain, replace one with the other on a copy of the ticket. Measure contrast again wherever the background behind small type changed.

## How to put the palette to work

Ask the printer for a proof on the actual ticket stock. If the stock is already cream, you might be able to skip printing a background. See whether the link stays legible at a small size and whether you can see the number under the booth lighting. Record the approved printing process, stock name and color settings the printer proposes. Compare a separate sample for the plastic on the counter. Our guide to [preparing logos for print](../logotip-dlya-pechati/) covers artwork delivery.

Keep both tables from this example and images of the ticket in both themes in a [Figma](../../logos/design/figma/) file or a page of the [brand guidelines](../chto-takoe-brendbuk/). Specify where the yellow button goes and which color to use for its label. Include the approval date and the name of the person who keeps the physical proof. Six months later a new designer can order a reprint and check the result.

Before closing the file, hand it to whoever prepares materials for the next trip. Ask them to put together a notice about a change of pier. They'll need the new number, the old address and a map link. If they can find the right pair for each element on their own, the palette is ready to use. If they put white letters back on yellow, start by revising the button example in the guide.
