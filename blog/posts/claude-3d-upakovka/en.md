---
title: Will the name fit on the box? A Claude 3D Builds exercise
description: Place a wordmark on a tea box, calculate the clearance at each fold and check the model with a paper prototype.
tags: AI, Packaging
---

During a design review the client spins a tea box in the browser. The logo, name and weight fit comfortably on the front. The lid opens to reveal a tea bag. The client asks for a ten percent larger wordmark. Everything still fits in the next image. The box itself has grown wider.

Ask how many millimeters separate the last letter from the fold. Then ask where the width of the panel came from. If those answers are hard to find, use the model to catch errors before you send the artwork to print.

On December 21, 2026, [Anthropic](../../logos/b2b/anthropic/) [introduced a tool for creating and editing 3D models](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) from text instructions. It is called [Claude 3D Builds](../../logos/ai/claude/). We will build a simple box, locate a possible printing defect and verify it on paper. Use the dimensions in this exercise for the sample tea box only. Ask your manufacturer for the actual cutting and folding template.

## Where the extra millimeters come from

Let the printing house send a flat drawing. From left to right are the adhesive flap width of 12 mm, sidewall 40 mm, front panel 70 mm, another sidewall 40mm and the back wall 70mm. Hull height 110 mm. Valves at the top and bottom do not enter this height.

Print the diagram or open it in the editor with rulers. Put a zero on the leftmost edge of the adhesive flap. The first line of the bend will pass at 12, followed by 52. The front end ends at 122. Write these two coordinates next to the file name. In ten minutes you will look at the picture at an angle, and a couple of numbers will return you to the original geometry.

![Tea box layout with a 70 mm front panel](/assets/blog/claude-3d-upakovka/example-en.svg "Measurements start at the outer edge of the glue flap. The center of the front panel is 87 mm from that edge.")

With automatic placement, there is a temptation to take the middle of the entire sheet. The total width of the strip is 232 mm. The center is at 116, just six millimeters from the right side fold. Almost half of the headline will be around the corner. In the perspective picture, part of the sidewall is also visible, so the error can be taken for a long time for a bold composition.

Check where the program starts. At the printing house, the flap may be on the right, and your circuit is laid out in the opposite direction. Sometimes the drawing shows the inner surface of the workpiece. Ask to mark the face and top on it before you prepare the texture. This is shorter than looking for the cause of the mirror inscription on all four species.

## Describe the box before adding artwork

Start with the case without printing. If you immediately ask for a tea box with herbs, embossing and soft studio light, you will get several reasons to discuss the picture at once. So far, we are interested in which wall is considered front and whether it changes when editing. This is the first task of dialogue.

> Put together a rectangular box. The width of the front side is 70 mm, the depth is 40 mm, the height of the body is 110 mm. For the sample, consider the thickness of the material to be zero. Keep all three sizes separate. On the front wall, put a circle, on the right one triangle, on top a small point at the front edge. Show the view directly from the front, right and top without perspective reduction.

If the medium works in conventional units, agree that the unit is equal to a millimeter, and check the ratios. On the side view, the rectangle should already be visible. The top view has proportions of seven to four. The circle and triangle allow you to discuss the turn without confusion around the phrase "turn right". Please show the side with the triangle.

Check the model with a simple edit. Increase the depth to 50 mm and ask to leave the front wall the same. The width of the view from above remained 70, and its depth increased by a quarter. The facade has retained its proportions. An oval warns you about stretching before you place the [logo on the packaging](../logotip-na-upakovke/).

Return the depth of 40 mm. Save this version separately, at least in the form of three signed images with parameters. In three-dimensional scenes, the camera often adjusts the scale to the dimensions of the object. Two boxes of the same height on two different pictures can have different sizes. Compare them by the check mark on the wall itself.

## Map the artwork onto the correct face

Prepare an image of the front panel from the working layout. On the test layer, mark its four corners with different marks. Place a thin line five millimeters from the left border, another on the right. Five millimeters here denote the area we have selected to test the composition. Technical requirements for bends request from the manufacturer.

It is convenient to take a picture of 700 by 1100 pixels for exercise. Then the millimeter of the training panel corresponds to ten pixels of texture. The lines are 50 pixels away from the edges. These sizes are chosen for the convenience of the account. The file resolution for production is agreed separately.

> Use the front panel entirely from corner to corner. Keep her proportions. If you can't put the attached file on the surface without redrawing, leave a plain face and show it four corners. Front wall, overall height and position of the camera keep.

Different environments for creating volumetric models have different possibilities for working with textures. In the absence of an exact overlay, export the view or take a picture, then enter the original graphics at four angles in the editor with a promising conversion. There's enough rectangle in the front right. Our [guide to mockups](../mokap-logotipa/) shows how the surface changes the way a logo looks.

Check each corner mark. If one disappeared, the image could fill a pruning plane. When both vertical lines were farther from the edge, fields probably appeared around the picture. It is necessary to correct the way of imposition now. Otherwise, every measurement of future indentation will be wrong.

## What if the wordmark grows by ten percent?

Let the word occupy 56 mm in width, including extreme remote elements. In the center of the front panel on the right and left remains 7 mm. The customer asks to increase the word, preserving the center. Multiply the width by 1.1 and get 61.6 mm. Half of the remainder is 4.2 mm. Immediately two letters invaded the selected five-millimeter zone.

| Option | Wordmark width | Clearance on each side |
| --- | --- | --- |
| Original | 56 mm | 7 mm |
| 5% larger | 58.8 mm | 5.6 mm |
| 10% larger | 61.6 mm | 4.2 mm |
| Maximum width | 60 mm | 5 mm |

Now there's something to talk about. More than four millimeters to fold. How dangerous it is to go there, the printer will say. To evaluate the design, put the original version and the version with an increase of five percent. The big word has denser air near the corner. On the shelf, several packs will stand up close, so the nearest neighbor of the last letter will be another name.

Do a second experience. Imagine that the wordmark is shifted to the right by 3 mm to make room for a round emblem. After increasing to the right, there will be only 1.2 mm. Move the center by another 2 mm in the same direction, and the extreme letter will go to the sidewall by 0.8 mm. You can see it in the dieline right away. On the advertising side with the right side, the word can still be read.

### What if the fold moves?

Slide a strip of paper a millimetre in from the right fold. This is a trial displacement. Ask the printer what variation to allow for on the actual run.

![Two fold positions beside the end of the word](/assets/blog/claude-3d-upakovka/check.svg "The 58.8 mm word ends at 116.4 mm, leaving 4.6 mm to the second fold.")

The paper now starts at 121 mm. The client can still see every letter. We promised five millimetres of background even here, though. We are short by 0.4 mm.

Keep the centre at 87. The right half of the word can occupy 121 − 5 − 87 = 29 mm. Double that for a limit of 58 mm, about 3.6% above the original 56. Bring both samples to the [print review](../logotip-dlya-pechati/) and agree which can change, the margin or the lettering.

### How to measure a slanted final letter

Suppose the name is typed in italics and ends with a long tail of a letter. The text layer frame shows 56 mm. Place a vertical guide on the right along its border and zoom in. The visible edge of the letter can act outside the frame. In the calculation will be the edge of the print, including outsized stroke.

For a control copy, make contours from the inscription, preserving the original being edited. If there is a cover in the word, take into account its external border. Put two guides on the visible extreme points and measure the distance between them. Match the result with the ruler after printing. When the edge almost touches the fold, even a small discrepancy changes the solution.

Let the tail go beyond the frame by 1.5 mm only on the right. With the former arrangement of the word, the left indentation will be seven millimeters, the right one will be reduced to five and a half. Now an increase of five percent requires a separate test. You can move the inscription to the left, while the visual balance allows it, or leave the pin and choose a shorter label. Show the customer a fragment with a real tail of a letter next to the ruler. He will immediately see the reason for the restriction.

If the front panel has a picture of the sheet, separately mark the elements that are allowed to go beyond the edge. A half sheet continuing on the sidewall may be part of the design. The last letter of the class should remain read as a whole.

## Which views to show the client

Gather a short sequence. In the first image, three packs stand close to the viewer. Let the extremes be of a different taste. This simulates the neighborhood on the shelf and helps to check which pack a small inscription at the edge belongs to. The second picture shows the right side. Here you can see whether a fragment of the letter appeared on the other side. The third shows the pack from above at an angle as the person will see it by opening the delivery box.

For each comparison, record the camera and light. Ask to change only the file with the print. Hold the guide on the upper end of the two options. If the second sample line went down, first return the same scale. Otherwise, the customer can choose a closer subject simply because it is easier to consider.

There is another angle that should be left for internal verification. Turn the pack with a seam to yourself and close the lid. Where does the drawing on the flap end? Did the two halves of the ornament meet with a shift? A simplified model with zero thickness is able to show the direction of the picture. How thick the paper will bend, you will know when you collect the sample.

## Check the flap with a paper prototype

Print the working dieline on a 100% scale. Add a length of 50 mm outside the workpiece. First, measure it with a ruler. If it turned out to be 48, the driver reduced the page to the size of the printed area. Two millimeters on a short stretch is enough to knock down the entire indentation check.

Bend the sheet along the marked lines and fix the flap with a removable tape. Open and close the box several times. Check the place where the lid edge passes over the name. In the open form, everything can look free, in the closed upper line it will hide behind the tongue. Take a photo strictly in front, placing the ruler next to the front panel. Send the typography a snapshot and a section of the original drawing with the same question.

If there are three flavors in the set, stick the longest inscription. Often in the first sample, a short "mint" is used, and then "Lemon vervain" is added. It is this line that changes the height of the block, moves the mass of the product down and forces the designer to count the indent once again. Write a rule for the next taste. How many lines can I take, where does the last one end and what elements remain in place?

Sign four walls on a paper model before you take it apart. Expand the sheet and take a photo of the whole. You will get a map for the next version. If the box appears text in another language, a colleague will be able to immediately find the panel, which will be to the right of the face, and check the direction of reading the side inscription. In the photo, put a short mark at the edge, which is glued inside. Otherwise, at the next test, it may be on top of the printing.

## What to keep in the project folder

In the folder, put a dieline with the version number, flat panels, control views and a snapshot of the paper sample. In a short note, link the measurements to the solution. For example, "taken the width of the word 58.8 mm, the center of the panel 87 mm from the edge of the workpiece, indentation 5.6 mm. We are waiting for confirmation of bending permission."

Attach the printer’s reply. Until the tolerance is known, label 58.8 mm as approved for screen review only. Keep the 58 mm version for the paper test.

Hand the folder to a colleague. Can they replace the tea variety and return the view that had the triangle? If that requires rebuilding the box, check the source files for an editable scene.

Separately save the buyer's request to make the inscription more noticeable. Increasing was only one way to accomplish it. If light printing is lost on the shelf, change the background contrast and repeat the photo from the same distance. Compare these [examples of accessible logos](../dostupnyj-logotip/). Sometimes color solves the problem without losing free space.

Having received another beautiful picture from the model, try to return that circle to it from the first step. If it remains in a circle, the marks are at the corners, and the facade fits into the original proportions, you can discuss the next edit with the knowledge of what exactly has changed on it.

[Find a round logo to check the proportions of your mockup](../../logos/)
