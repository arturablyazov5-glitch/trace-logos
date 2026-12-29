---
title: What is a brand design system? Start with a single card
description: Build a design system for volunteer shift listings. Connect colors and logos to components and templates, then check where an update actually landed.
tags: Branding, Design System, Interfaces
---

The volunteer shift is full. On the website the sign-up button has turned grey. The email still invites people to join. On social media a coordinator has crossed the date out by hand. Three people heard the same news and handled it three different ways. They've also managed to suggest the event is cancelled.

Let's build a **brand design system** for this team. It's a set of connected rules, files and reusable parts that people can use to make new materials. Start with one shift card. It will show us why colours need names, when a separate component is worth making and how a change to the original can leave the entire website untouched.

## How does a design system differ from a brand book?

Suppose a [charity](../logotip-dlya-nko/) spends weekends helping at an animal shelter. Every week a coordinator announces the next shift. Sometimes the team needs three more people to walk dogs. Sometimes it has enough people and needs those who signed up to confirm a new meeting time.

The guide for designers specifies a green for screens, shows the logo on photographs and gives examples of how staff speak to volunteers. A new coordinator can read all of it and still have to decide what to put in the space where the sign-up button used to be.

Give that person a ready-made card with fields for date, place and task. Let them choose a state called Full. The card now says the shift is going ahead, shows the time and offers other dates to new visitors. The coordinator can concentrate on whether the facts are right.

| What the team has | Question it answers | Example |
| --- | --- | --- |
| [Visual identity](../chto-takoe-firmennyj-stil/) | How will people recognise us? | Green mark and photographs from the shelter |
| [Brand book](../chto-takoe-brendbuk/) | Why do we look and sound this way? | Reasons for the palette and examples of messages |
| Design system | How do I make the next card using the same rules? | A reusable element with fields, states and instructions |

The design system has no way of knowing on its own that Saturday is full. Someone has to enter that information or connect the page to the booking records. Write down who can close registration and where the decision gets recorded. That's the first dependency to settle before drawing a button.

## Finding the first item for a shared library

Put a few recent announcements side by side. Open the booking page, the email, a social post and the printed notice at the shelter. Mark the pieces they have in common. Use a second colour for facts that disagree. A mismatch in arrival times is worth investigating even if the typography is immaculate.

Suppose the website gets the time from the schedule. The email author copies it from last week's message. The social editor asks in a group chat. The person at the shelter prints a screenshot on Friday morning. When the start moves an hour later on Friday afternoon, which of those four will change?

Choose a single schedule entry as the source for the date, time and address. Have the website read it directly where possible. Give the other editors a link to that exact entry and a way to hear about changes. Agree who calls the shelter to replace the printout when an update comes in late.

Now return to the four examples. “Saturday, starts at 10” appears in several places. The full description of what to bring appears in just one. That gives us a useful boundary. Make the time and status part of the shared card. Leave a longer equipment list for the shift details page.

## What is a token and why give one green three names?

In design, a **token** is a named value you can reuse. A designer can pick it from a library and a developer can refer to an equivalent name in the website styles. The useful part is what happens when two things that look the same today need to change independently.

Take an imaginary [palette for the charity](../kak-podobrat-cvetovuyu-palitru-brenda/). The main green is #14633E. It appears in the brand artwork, the background of the main button and the words “Places available”. The team decides the new button needs a different background. Should the logo and the availability message change at the same time?

Give each use a name that describes its job. All three can point to the same swatch for now.

| Name in the system | Job | Starting value |
| --- | --- | --- |
| `green-700` | Swatch in the palette | `#14633E` |
| `brand-primary` | Main brand colour | `green-700` |
| `action-primary` | Background of the main button | `green-700` |
| `status-open` | Text announcing open places | `green-700` |

To change the button, point `action-primary` at another approved colour. The other two references stay where they were. To revise the original green everywhere it still applies, change the swatch itself. Those two edits have very different consequences. Check the contrast of the button label against its new background in every state.

### When to stop inventing names

Think of a change that would require different behaviour. On a [dark background](../logotip-dlya-temnoj-temy/) the availability text may need to become much lighter while the logo sits on its own pale panel. Separate roles earn their place here. Two identical cards on consecutive Saturdays can share the same names.

Try the same approach with type. Agree on the style for the shift name, date and supporting details. If the team uses a [variable font](../variativnye-shrifty/), record the settings for those roles. A colleague should be able to set a new headline without trying to reconstruct a slider position from a screenshot.

## Turning rules into a component

Build a card for the next shift. Put the date and time at the top. Below that, give the task a clear name, then the meeting place and a short line about availability. Finish with the next useful action. Fill everything with actual details from one shift before deciding how much space to reserve.

Make that block a **component**, a reusable element with defined fields and variations. A coordinator creating next week's card should be able to change the shelter and task without moving the date, choosing a new green or redrawing the button. Put the different states next to one another.

![A shift card before and after a move from 10 to 11](/assets/blog/dizajn-sistema-brenda/example.webp "The first action is to sign up. The second is to confirm the new time. How would you label each button?")

| State | What to tell the reader | Action to offer |
| --- | --- | --- |
| Open | We need three more people | Sign up |
| Full | All places taken, shift going ahead | See other dates |
| Cancelled | Please stay home this Saturday | Choose another shift |
| Rescheduled | Start moved from 10 to 11 | Confirm the new time |

Compare the second and third rows. New visitors can't join either shift. Someone who's already signed up needs to leave home for one and stay home for the other. A disabled button in both places hides the most important difference. Keep the words visible when colour and interaction are unavailable.

Go through each row again as a registered volunteer. For a full shift, that person may want directions or a way to give up a place. A prospective volunteer wants another date. If the page knows who's signed in, use that information to choose the action. If it doesn't, label both routes clearly.

### Long text and missing fields

Replace “Riverside Shelter” with “Temporary Centre for the Care of Animals from the Northern District”. Try the narrowest phone layout. Does the address push the start time out of sight? Let the name wrap and check where an adjacent card begins. A tidy row of equal heights can come at the cost of the last word of the address.

Remove the photograph. Duplicate the card beside a version with a photograph. Check whether a blank gap survives or a line of white type disappears onto an empty white background. Use the same test for an optional note from the coordinator. An empty field should have a defined result.

Prepare examples with one, two and five places left. Make sure the sentence reads naturally in each case. Try another language with a longer date or different word order. The [localisation guide](../lokalizaciya-brenda/) covers ways to test names and labels that grow when the language changes.

## Where separate templates make sense

A website can show the current state when someone opens a card. An email that has already arrived may sit unchanged in an inbox for days. A social image can keep circulating long after a volunteer forwards it. Decide which facts each medium can safely carry and how a reader can reach the current schedule.

For the confirmation email, put the date and address in ordinary text people can copy. Include a link to the specific shift. If the time changes, send an update to the people affected and put both the old and new times near the beginning. An updated template won't edit yesterday's message.

For a social image, keep the date, task and charity name large. Put the live booking link in the accompanying text. Consider how the image will read after the last place goes. A promise that three places are still open can outlive the fact by several days.

Choose a version of the mark for each template. A wide email can accommodate the name. A small browser tab needs a simple shape. The guide to [favicons in search](../favicon-v-poiske-i-nejrosetyah/) explains where that small file comes from and how to check it separately from the page header.

Try looking up the new start time in search. If the answer still says ten, first find out where that number came from. The [guide to checking a site for search and AI answers](../sajt-dlya-nejrosetej-geo/) shows how to distinguish an outdated page from an outdated reference to it.

## Why didn't a library change reach the website?

The designer has changed the button background in the shared library. The old colour still appears on the schedule. Open a specific card in the working design and follow the button back to the original. It may be a detached copy, have a local override or still be waiting for an update to the library.

If the design is correct, open the live page and ask a developer to trace the colour the browser is using. Does the button refer to the action colour or to a fixed value copied months ago? Check whether the implementation has received the change. Publishing an update within a design tool can leave the website code exactly as it was.

Finally, open the site on a phone. The mobile form may come from a different template or a sign-up service with its own settings. Write that down beside the example. Next time the team changes the button, they'll know which second place to check.

:::tip Testing a connection without disturbing live materials
In a private working copy, briefly give the main button a conspicuous test colour. Open the listing, shift details and sign-up form. Record which buttons changed and which stayed put. Restore the original value before sharing the file. Repeat the test separately in a development copy of the site if you need to check the implementation.
:::

## Keeping a small system useful

Name the person who accepts changes to the card. For each change, keep a short reason, an example and a list of places to check. “Added a rescheduled state after two volunteers arrived at ten” tells the next designer why both times need to stay on screen.

Show one case where the component doesn't belong. The charity also takes applications to transport a dog to another town. There's no common meeting time. Volunteers need the route, carrier size and a way to choose one leg of the journey. Stuff those facts into the address field and some of the conditions will get lost. Give the journey its own form. The button, field styles and error messages can stay shared.

That exception helps the next designer decide what to borrow. They can see where the job of the shift card ends and use the smaller pieces in a different order.

Run the first trial on the next real shift. Give the coordinator the schedule and the library. Can they announce the date, close registration and notify the people who signed up without asking a designer to move anything? Watch for the moment they reach for a screenshot or type over a label by hand.

After a few rounds, check which templates people actually use. A small team can postpone the ones that have never left the example file. The [startup logo guide](../logotip-dlya-startapa/) applies a similar test to the first set of brand materials.

You can now check [brand consistency](../soglasovannost-brenda/) with a single question. Saturday is full. Can a volunteer looking at the card, the email or a shared announcement tell whether they should still come? If the answer is clear in all three places, your first component has done useful work.
