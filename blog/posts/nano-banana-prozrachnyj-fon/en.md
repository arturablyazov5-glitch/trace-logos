---
title: Check a transparent cutout from Nano Banana 3 on three backgrounds
description: A blue mug picks up a white fringe on a dark banner. Test the mask, edge colors and contact shadow before exporting.
tags: AI, Graphics
---

A blue mug looks pristine on a white product page. Move it onto a dark sale banner and a milky line appears around the handle. A white oval fills the opening. A faint gray rectangle sits under the base. Which of these problems would you fix by asking the model to remove the background again?

Start with the oval. Its outline is clear, and the original photo shows the wall through the handle. The fringe and the gray patch can have different causes. If you erase every light area you risk losing the reflection on the glaze and the soft shadow that anchors the mug to the ground.

On December 8, 2026, [Google](../../logos/search/google/) [announced transparent backgrounds](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/) for [Nano Banana 3](../../logos/ai/nanobanana/) in Search. Check the result in its final setting. Our test order calls for three layouts featuring the same mug. By the end you will have a quick inspection routine and a specific correction to send to the designer.

## Why white hides the problem

The designer received a photo from the store on white paper. You need a card for the site, a dark banner for mailing and a picture for a seasonal action on a yellow background. The store wants to download one file and move it between layouts. For such an order, transparency of different densities is required. The thick ceramic covers the entire background, its color is visible in the hole of the handle, and it shines through a soft shadow.

Digital images have a separate channel for this. This is called an alpha channel. For each pixel, it stores how much it will cover the bottom layer. The value of zero misses the entire background. The maximum value makes the pixel opaque. At the edge of the handle are intermediate values. They help the eye see a smooth arc on a square grid.

Now imagine a blue pixel on the edge of the handle. It already contains a little white from the paper. If you give it partial transparency, a mixture of blue, white and the color of the background itself will appear on the new background. The white card hides the impurity. Black will show it as a border. That’s why a quick look at the original image says almost nothing about the suitability of the clipping for distribution.

## Get a file you can actually test

Select the source where the whole object is placed in the frame and a gap is visible between the handle and the body. If the edge is cut by the photographer, the models will have to complete it. This is a risk to the catalog. Real goods pen can be flat on the outside, although on the finished picture it is round. The buyer just chooses a mug for a convenient finger stand.

Upload your picture through the menu with a plus in the search. In the December announcement, the function is specified for users 18 years old who have logged in to the account, in regions and languages with support for AI mode. If your account lacks editing tools, try the same tests after [removing the background another way](../kak-ubrat-fon-s-kartinki/).

> Remove the paper around the blue mug and inside the handle. Keep the shape of the rim, handle width and white print on the front side. Leave the natural glare on the glaze. Give out an object on a transparent background without a falling shadow. I'll put it on three different surfaces.

The last sentence saves time in this order. The site has a white table, the banner has a dark shelf, on a yellow card the mug should hang in the air. One and the same shadow will have to be cut, then lighted. By separating it immediately, you will be able to solve these problems independently.

Download the result with a file. The screenshot will save the color that the editor showed behind the mug. If there was a chess net in the window, it will also fall on the picture. Some pictures already contain painted squares. You can distinguish these cases in a couple of movements.

## Three backgrounds on one canvas

In [Figma](../../logos/design/figma/), create three identical frames and place a copy of the downloaded file in each. For the sample, a square of 600 by 600 pixels is suitable. Set the circle to the same width, say 440 pixels. Keep the proportions. On the first frame, leave white, on the second, put almost black, on the third, choose bright yellow. If the order has accurate colors, take them.

![One blue mug on white, black and yellow](/assets/blog/nano-banana-prozrachnyj-fon/example-en.svg "Look for a white rim on the dark panel and a patch of paper inside the handle on the yellow panel.")

Change yellow to red while looking into the hole of the handle. Red should be the entire space up to the inner arc. If there is a cage or a white spot left, see if the background changes outside. When everything is in order outside the object, it is enough to fix the hole mask. If the entire square remains stationary, check which version you downloaded.

Before exporting again, check the [transparency guide](../logotip-s-prozrachnym-fonom/). The PNG extension indicates the possibility of maintaining transparency. A specific file may well contain a solid white fill. The JPEG format has no usual transparency at all. See the [comparison of PNG and JPG](../png-ili-jpg-chto-luchshe/) for export options.

| What changes when the background changes | Where to look | First Edit |
| --- | --- | --- |
| Only the field outside | Inner handle contour | Opening a hole in the mask |
| A narrow white arc is visible | Color of translucent pixels | Remove the paper impurity |
| Darkens the entire rectangular area | Limits of the layer with shadow | Turn off the shadow and repeat the test |
| Along with the background, the inscription yellows | White print on the subject | Return density inside letters |

It is easy to accept the fourth mistake for success. The algorithm found the white color and removed it everywhere. It is convenient to increase the letter with a closed lumen, for example "O". There is no paper inside the letter in our picture. In the middle, blue ceramic should remain, and the white ring should retain color on any background.

## Is the mask wrong, or is white mixed into the edge?

Increase the area at the junction of the handle and body. Find the place where the light line runs on the side facing from the lamp. Check it with the source. The glare has a position relative to the light, it changes width and usually continues on the surface. An even border can bypass the object even from the side of the shadow.

In an editor such as [Photoshop](../../logos/design/photoshop/), view the layer mask on its own. White in the mask opens the image, black hides, gray leaves a part. If a wide gray belt is visible right behind the edge of the mug, temporarily paint a small area of this belt in a copy of the mask. Evaluate the result on a dark background in the size of the future card.

If the line is missing and the arc is preserved, correct the rest of the problem areas of the mask. When the handle has become thinner, lost its smoothness and still glows, cancel the sample. White is probably already mixed with the color of ceramics at the border. Now you have to work with color.

Save a copy of the original layer. On a separate layer, limit the edit to a narrow strip on the edge, take a sample of blue next to the defect and gently return the shade. Take different samples for different sides of the handle. At the top, the blue glaze is lighter, at the bottom it reflects the table. If you paint the entire perimeter with one color, you get a noticeable rim. Check a small fragment on two fields at once before going around the whole object.

Cheaper editing is also possible. Sometimes a light line is only visible on a small version in the store. Download this miniature and put it next to the original cut of the same size. When the original is clean, the problem arose after transmission. Ask the developer to show the intermediate file after the reduction. So you will find out at what step the edge managed to mix with the white fill.

### How much white is in one pixel?

Let's count on the gray sample. It helps to understand why one slider of transparency is difficult to correct color. Take the conditional brightness scale from 0 to 255 and the usual mixing of channel values. Let the edge of the dark object have a value of 40 and cover half a pixel. On a black background with zero brightness we will see 20. On white, we get about 148. In an editor with another mixing space, the numbers may differ, but the effect itself is easy to reproduce.

Let’s say you got a composite image on white and took a mixed value of 148 from it. Again, put this gray with half opacity on black. It will be 74. The difference between the expected 20 and the received 74 and gives the most noticeable strip.

You can choose the transparency so that the black again turned 20. That would leave about 14 percent of the 148. Now put the same pixel on white. It will become almost white, about 240 instead of 148. On one level, we lost the ground. A pair of backgrounds helped to reject a decision that looked convincing on a single banner.

Try this experience on two identical gray circles. Attach a pipette to them in the middle, where there is no smoothing. So you will check the principle itself, even if it is difficult to find a specific pixel in the photo.

### A two-sample test

If the original mask is gone, flatten a copy over black and another over white. Keep the mug at exactly the same coordinates and dimensions. Save both samples losslessly.

![Two pairs of edge samples against black and white](/assets/blog/nano-banana-prozrachnyj-fon/check.svg "Both gaps round to 128, yet the lower edge is lighter.")

Use the [eyedropper guide](../kak-uznat-cvet-logotipa/) to read the same channel at the same pixel. In our simple blending model, subtracting the dark reading from the light one tells us how much background gets through. Here 148 minus 20 gives 128 out of 255, about half.

Take the contaminated edge with a starting value of 148. It reads roughly 202 over white and 74 over black. Nearly the same gap, yet a brighter rim. Try correcting the colour first. Identical readings even in the hole of the handle mean the background never shows through there. Check the mask and exported layer.

An empty corner should give 0 and 255. Otherwise check the backgrounds and turn off adjustments above the mug.

## Which shadow keeps the mug on the table?

Return the scale to 100%. Move the circle up a few pixels. If the gray spot went with it, the shadow is recorded in the picture or moves in the same group. Turn it off and evaluate the shape of the bottom. Sometimes under the blurred band hides the circumcised lower edge. First, restore the silhouette from the photo.

For the training layout, put a narrow dark oval under the bottom. The center of the oval should coincide with the point of contact. Wash the edge so that the oval ceases to look like a black sticker. Now make a copy wider, reduce opacity and move slightly to the side opposite to the light source. There will be two independently adjustable parts of the shadow. The first shows where the mug is. The second gives an idea of the light around her.

Try to turn off the layers in turn. Without a narrow spot under the bottom, the mug can rise above the table. Without a wide shadow, it will retain a support, although the lighting will become less convincing. This is enough for a small card. On the yellow cover, disable both parts and check if there is a gray cloud left under the bottom of the first file.

This technique is designed for a matte opaque mug. The transparent vial through the glass shows a distorted background. A simple mask will skip the straight line of the table where the glass should break it. For a large advertising frame with such a bottle, request a test shot on the desired surface. He will show whether it is worth collecting this frame from independent layers at all.

If the store already has photos of other products, ask for one of them to compare shadows. Look where the shadow falls from the teapot standing next to it. Sometimes on the common window it seems that the mug moves off the shelf, although everything is fine on a separate card. Two objects have different sources of light. Fix the wide shadow and look at the row again.

## What shoppers see after upload

On the 600-pixel layout, the defect is noticeable in one place, in the issue of a store 140 pixels wide may appear in another. Export a small version, open it in the browser without magnification and compare it with two neighboring products. See whether the thin switch of the handle has disappeared, whether the seal is read and whether the height of the base coincides with the neighbors.

Check which file the store serves. If you uploaded a PNG and received [WebP](../chto-takoe-webp/), compare both at equal size on black. A halo on the second copy alone gives the developer a reproducible case. Include both files and their dimensions. Repeat at [marketplace thumbnail size](../logotip-dlya-marketplejsa/).

For the final check, ask a colleague to put the mug on an arbitrary color without your hints. Give him only the file that you are going to send to the store. If a colleague is looking for a hidden layer or is forced to cut the object again, a working layout or a ready-made banner appeared in the folder. Name separately the object, shadow and card. In our order, there are enough files with the endings ?cup-cutout.png?,?cup-shadow.png ? and?cup-yellow.jpg?.

Attach a small strip of three checked backgrounds to the message. It is convenient to answer questions after launch. If a border appears in the mailing list, it will be possible to compare the published image with the accepted one and localize the error without new generations. The request to the designer will also be shorter.

> On a yellow background inside the handle there was a white area at the upper mount. Get him out of the mask. The inscription and blink match the photo, save them. Return a transparent PNG without a shadow and a small copy to check on your phone.

Three colored squares can be left in the file as a working tool. On the next order, replace the mug with an image with thin letters. At their edges, it is especially easy to see the difference between translucent smoothing and a trace of an old background. For a clean reference, [export a PNG from an SVG](../kak-konvertirovat-svg-v-png/).

[Pick a logo with open spaces to test on three backgrounds](../../logos/)
