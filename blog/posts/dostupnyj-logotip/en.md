---
title: Accessible website logos. Choosing alt text and testing the link
description: Choose alt text for a home link, a partner logo and a decorative image. Check WCAG 2.2 contrast exceptions, keyboard focus and the size of the clickable area.
tags: Logo, Accessibility, Design
---

Imagine listening to a list of links through a screen reader. First comes "blue bird," then "buy tickets," "schedule" and "directions." Which link takes you back to the theatre homepage? The artist described the logo accurately in the alt field and left out the one clue the listener needed.

To choose the right text, ask what would change if you removed the image. You might lose the only way to identify an organiser. You might leave a link with no name. Sometimes the name is already in print and the page becomes easier to listen to when the second mention goes away.

## One bird, three jobs

Take a fictional theatre called Flight. In the website header a bird carries a ribbon bearing the name in its beak. Select the drawing and you reach the homepage. The same bird appears among the organisers at the foot of a festival programme. On the ticket the designer repeats the bird along the stub as a pattern. The design folder contains one SVG. The web editor needs three decisions.

![A bird in a navigation link and a bird pattern on a ticket](/assets/blog/dostupnyj-logotip/example.webp "On the left, give the link a destination label. The ticket already names the theater, so a screen reader can skip the pattern.")

| Where the bird appears | What the visitor needs | Image alt text |
| --- | --- | --- |
| Only content of the header link | Theatre name and destination | Flight theatre home |
| List of organisers with no written labels | Who is involved | Flight Theatre |
| Pattern beside the theatre name on a ticket | The pattern adds no information | Empty value `alt=""` |

For the first case, open the link and check the destination. If it goes straight to the programme, try "Flight Theatre programme." Someone opening a list of links outside the page will have both the name and the destination. The [W3C examples for functional images](https://www.w3.org/WAI/tutorials/images/functional/) show this use of a text alternative.

For the second, check the list heading. Under "Organisers" the theatre name is enough. If the founder, producer and ticket agency share a row, label their roles in visible text. Even someone who recognises the bird immediately may have no idea how the festival divides responsibilities. After a cancellation that person will need to know who handles tickets.

For the decorative repeat, keep the alt attribute and leave its value empty. Omitting the attribute can cause a screen reader to announce a filename. In a long list of tickets that extra noise may precede every seat number.

What if the theatre publishes a history of the emblem? An old bird with lowered wings sits beside a new one with raised wings. Now the drawing itself needs a description. If the caption already explains the differences in detail, shorten the alternative and listen to the whole passage. Check that the reader can match each description to the correct version.

A [nonprofit organiser's logo](../logotip-dlya-nko/) can play two roles on the same poster. In the partner list it identifies a charity. Beside the donation rules it links to the coordinator. Read the links aloud in sequence. Which one would you follow to ask about donating a coat?

## Why the screen reader says the name twice

On a wide display the designer places "Flight theatre home" to the right of the bird. The developer puts those words in the same link and keeps the original alt text. The link now has two sources of identical wording. Inspect the accessible name in the browser. This is the string assistive technology uses to identify the element to a person.

If the visible text already names the theatre and destination, give the image an empty alt. Keep the image and words inside one link. Press Tab to move through the header. If the image and text were separate links before, there may have been two stops on the way to the same page. One will do after combining them. Test the way back with Shift and Tab too.

Narrow the window. In our header the words disappear to make room for a date picker. If the implementation has removed them from the accessibility tree as well, the link contains only an image with an empty alt. A screen reader may now announce the URL. The wide version still passes the test. That is why the second measurement matters.

You could keep the label in the markup and hide it visually on small screens using a method that keeps the words available to assistive technology. If the link contains only an image at every size, you can give that image a useful alt. Widen the window again to make sure you have avoided a second copy of the name.

### Check voice control

A visitor sees "Flight" on the ribbon and speaks that word to select the link. If a developer has overridden its name with `aria-label` and supplied only "Home," the visible clue is missing from the accessible name. Put the theatre name back at the beginning. Compare the result with [criterion 2.5.3 on label in name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).

An SVG embedded directly in the page needs its own check. It has no equivalent of the alt attribute on an img element. For this journey you can provide the text on the link and hide the redundant drawing inside with `aria-hidden="true"`. Inspect the result. The attribute belongs on the graphic alone. Hiding the entire link could leave keyboard users on a control the screen reader cannot explain.

## Which contrast requirement applies to a logo?

The first header audit may put the pale lettering on the ribbon in the same report as the ticket price and buy button. Look at those entries separately. [WCAG 2.2 criterion 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) makes an exception for text that is part of a logo or brand name. That criterion sets no minimum ratio for the lettering in the mark.

For regular page text at level AA the usual threshold is 4.5 to 1. For large text as defined by WCAG it is 3 to 1. Check the grey line "Starts at 7 pm" beside the bird separately. Even if the designer exports both in one file, visitors still need the start time. Move the schedule into ordinary text the editor can update.

Controls and graphics have a [separate criterion, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). For visual information needed to identify a control and its state, check for a ratio of 3 to 1 against adjacent colours, taking account of the exceptions in the criterion. Our theatre has a date button represented by a calendar alone. Measure the calendar strokes against the button. The special treatment of the lettering on the ribbon tells you nothing about those strokes.

Even where the words on the ribbon have no formal minimum, try reading them under the visitor's conditions. On a poster the white bird lands over a bright area of a stage photograph. Adjust the crop. If the problem will recur with the next show, give the mark its own background or reserve a permanent spot outside the photograph.

Sample the foreground and background from the actual page state. A translucent panel over a photograph gives different pairs of colours under different letters. Check the lightest area behind white lettering and the darkest behind dark lettering. Save a screenshot with the window width. A single brand colour in a report will leave a colleague unable to reproduce the result.

:::tip What greyscale can reveal
Make a greyscale copy of the header. Can you distinguish the wings from the ribbon and tell which venue is selected? A lost distinction gives you a place to investigate. A [monochrome logo](../cherno-belyj-logotip/) helps isolate the silhouette. Neither exercise simulates every kind of colour vision or replaces a contrast measurement.
:::

## When colour is the only difference between venues

The theatre has a main stage and a studio stage. One bird appears in blue and the other in green. The audience has to remember the key at the top and use each row's colour to work out where to go. At higher zoom the key is outside the window. Even people who can see both colours clearly may head to the wrong address.

Write the stage beside each performance. Include the address and entrance in the confirmation. Regulars can scan by colour and newcomers can read the words. Cover the top of the schedule with your hand and try choosing two performances on the same stage. Open the ticket and compare the stage name with the schedule.

If space is tight, choose short labels that make sense without the key. "Main" and "Studio" work under a heading that says "Stage." Single initials on similar birds need another explanation. Check what happens when the cards stack in one column and the column heading disappears.

:::warning The browser tab has a different job
Try the bird without its tiny ribbon at 16 pixels on a light and a dark background. If all you see is a blob, prepare a [compact version](../adaptivnyj-logotip/). This helps you pick a [favicon](../favicon-v-poiske-i-nejrosetyah/). The header link still needs a useful name and visible focus.
:::

## How to find the link boundaries without a mouse

Start in the address bar and use Tab. Record when you see focus on the logo. Can you see the outline over a white header and a [dark background](../logotip-dlya-temnoj-temy/)? Does a rounded container clip the corners? Press Enter and check the page you reach.

Scroll down the schedule and return to the logo with the keyboard. A sticky banner announcing a schedule change may cover it. [Criterion 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) at level AA requires that author-created content must never entirely obscure the focused component. For this theatre aim to keep the whole bird and outline visible so the visitor can tell where they are.

Switch to touch. Highlight the boundaries of the link in the inspector. The drawing may be 18 pixels wide while padding inside the link gives a target of 36 by 36. Space outside the link does not count towards its area. Find where the adjacent date button starts.

[WCAG 2.2 criterion 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) sets a baseline of 24 by 24 CSS pixels at level AA. Exceptions include spacing between targets. If you have room, enlarge the link itself. For a dense layout compare your targets with the circle examples in the explanation of the criterion.

### What changes when you zoom in?

Double the browser zoom. In our header the buttons now form a second row. A translucent strip underneath used to overlap only the edge of a photo. When the bird receives focus, the bottom of its outline now coincides with that strip. Press Tab and go back. If you can see the change in only one direction, capture both stops in sequence.

Open the menu and close it with the keyboard. Where does focus return? If a menu fills the screen while the focus outline keeps moving behind it, record a separate navigation issue. Improving the contrast of the bird will leave that problem untouched.

Try a system contrast theme if the test computer offers one. Compare the link before and after it receives focus. In the standard theme the designer used a shadow alone. System colours may remove the shadow. Give the focused link an explicit outline and repeat the route through the menu. Check any adjacent buttons that share the style.

Give the developer two screenshots of the same area. Show focus on the previous element in the first and the bird in the second. Include the sequence of keys and the zoom setting. A single screenshot with no outline leaves the developer guessing where focus was.

## How to describe the issue to a developer

Replace "inaccessible logo" with a reproducible action. For example, on the performance page at a window width of 360 pixels the first link after the skip link is read as a URL. At 960 pixels it is read as "Flight theatre home." Attach the accessibility tree for both widths and the name you expect to hear in both cases.

Record the operating system, browser and screen reader. The exact announcement of a link role may vary. Ask someone to return from a performance page to the homepage, select the studio stage and find the address on a ticket. Let them finish without hints about the bird.

If they return successfully and choose the wrong venue, revisit the labels in the schedule. If they name the right stage and miss the link while using the keyboard, inspect the outline and focus order. Each result gives the team a specific place to start. Record which journey you tested so the rest of the site can be audited separately.
