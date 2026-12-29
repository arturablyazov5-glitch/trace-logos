---
title: How to Download a Logo from Any Website as an SVG or PNG
description: Paste a URL into Trace Logos, choose the icon or full logo and download an SVG or PNG. Follow the Aviasales example or try four manual methods.
tags: Logos, How-to, Tools
---

To download a logo from a website, open the [Trace Logos finder](../../tools/logo-finder/), paste the page URL and click "Find logo". Choose "Download SVG" or "Download PNG" under the version you want. The tool is free and works without an account.

## Method 1. Find a logo by URL with Trace Logos

Say you are putting together a report on business travel. You need a small icon next to the airfare total and a logo that spells out the name of the booking service on the cover. [Aviasales](../../logos/travel/aviasales/) has both. You can get them in one search with just the website address.

1. **Enter the address.** Copy the URL from your browser or type `aviasales.ru`. You can leave out `https://`. To follow along with this example, click the name of the service below the search field. That starts the search for you.
2. **Choose a version.** The "Icon" card shows a white ticket on a blue square. That fits next to the expense total. The "Full logo" card shows a blue ticket followed by the name of the service. Pick that one for the cover.
3. **Check the background.** Click "Dark background" above the results. Look for white lettering or edges that were hard to see on a light surface. Click "Light background" to switch back. If a card has thumbnails, click through them to compare the versions against the color you plan to use in the report.
4. **Save the file.** Choose "Download PNG" to insert an image into a slide. If you need to resize the logo for several layouts, choose "Download SVG" when available. Each set of buttons applies to the selected version in that card.

![Results for aviasales.ru. The icon is on the left and the full logo is on the right. Each has its own download buttons.](/assets/blog/logo-finder/en.webp)

### How to paste the logo straight into a design

Click "Copy SVG" on the card with the vector artwork. Open your design in [Figma](../../logos/design/figma/), click an empty spot on the canvas and press Ctrl+V or Command+V on a Mac. If you see lines of code, you may still have the cursor in a text layer. Undo the paste, leave text editing mode and paste again.

If a colleague is assembling the slides, send them the file. When the card offers "Copy link", you can also share the link to the selected version. Keep a copy of the approved file in the project folder so the team can use the same artwork in later revisions.

### Why the card says 141 × 26 and the download is 2048 × 378

The dimensions on the full logo card refer to the original SVG. In this example, the ticket and the letters are paths. The original drawing measures 141 × 26 units, but your design app can redraw those paths at the size you choose for the cover.

When you download a PNG from an SVG, the finder renders an image with 2048 pixels on the longer side and keeps the original proportions. We downloaded the full logo above and got a 2048 × 378 pixel file. Use those pixel dimensions to decide whether the image is large enough for the space on your slide.

If the website only supplies a tiny PNG, saving it again cannot recover missing detail. Look for another version before using it on a cover. You can compare [sample SVG and PNG files](../../tools/logo-finder/#lf-which) in the finder.

## How Trace Logos finds the right logo for a URL

[Trace Logos](../../tools/logo-finder/) checks its catalog first. It considers both the domain and the path. For example, `yandex.ru` identifies [Yandex](../../logos/search/yandex/), while `yandex.ru/pogoda/ru` identifies [Yandex Weather](../../logos/reviews/yandexweather/). When you need the logo of a particular product, copy the URL of its page. Trimming it to the domain can remove the part that identifies the product.

If both versions are available in the catalog and load successfully, the finder displays them right away. In our example both cards say "Trace Logos catalog". The finder could return both files without fetching the booking website.

When the catalog cannot supply the pair, the finder requests the public page. It looks at images and inline SVGs in the header, checks the destinations of links around them and considers the site icons and organization details in the markup. A logo often links to the home page. A shopping cart icon beside it might link to checkout. The destinations help distinguish the two.

Some images appear only after the page loads. The finder can render the page in a browser to check what is visible in the header, including artwork applied through styles. If the full logo is still missing, it can follow a link to a brand kit. If the site supplies one version, the finder can fill in the missing one from the catalog. Check the source on each card.

**How long does a search take?** Catalog files can be ready in seconds. When the finder needs to load pages, the response time depends on the website. A search can take longer than three seconds.

### What the labels under the previews tell you

- **"Website file"** means the finder located a separate image. Compare it with the header, particularly on a page that lists other companies.
- **"From page markup"** means the drawing may be embedded directly in the HTML. You can sometimes download an SVG from this card even when the website has no "Save image" command.
- **"Two parts combined"** means the finder joined a separate icon and name. Check the lettering, the gap between the two parts and the alignment against the original header.
- **"Site icon"** can be the small image you see on a browser tab. It helps identify the website, but it may leave out the company name.

## What to do if you only get an icon or the wrong brand

Open the same address in a browser window where you are signed out. If you get a login screen, the finder may have the same problem reaching the logo. Try a public product page, the company profile or a contact page. Keep private sign-in links out of the search field.

If the result looks like a different company, compare the domain above the cards with the one you entered. An arrow between two domains shows where the site redirected the request. Visit the product page and check the URL that remains in your address bar once it finishes loading.

Click "Wrong logo?" under an incorrect result to send the address to the team for review. If you need the file for a deadline, try searching by name.

## Method 2. Search the catalog by product name

Open the [logo catalog](../../logos/) and type the name of the product. This helps when several services share one domain or when all you have is a list of partners in an email.

Open the brand page and compare the available versions. Individual icons work well in a list that already includes names. If the artwork must stand on its own, a full logo helps readers identify a company they have never encountered before.

Your report might need a particular color treatment, such as white lettering on a navy cover. Before recoloring the artwork, check how the company itself uses the logo on a dark background.

## Method 3. Download the official version from a press kit

Look for "Press", "Media", "Brand assets" or "Brand guidelines" in the website footer. These pages can include an archive of logos and instructions for using them. If the company has several products, check the folder names inside the archive.

Several versions can have similar filenames. Look for `horizontal` or `vertical` to see how the symbol and name fit together. A file marked `mono` usually contains a single-color design. Compare the artwork with the example in the guidelines. A white logo can appear blank in a viewer with a white background.

If a partner sent files specifically for your report, ask which version to use on the cover. This is a good time to confirm spacing and background color. If the brief calls for the exact version in the website header, try saving it directly from the page.

## Method 4. Save the image from the browser menu

Right-click the logo and choose "Open image in new tab". On a phone, press and hold the image to bring up the menu. The wording varies by browser.

Look at what opens in the new tab. If you see the entire logo, save the image. If you see just the symbol, the website may be displaying the name as text beside it. If the menu only offers to open a link, you may have selected the link to the home page. Inspect the element inside that link to find the artwork.

## Method 5. Find the original SVG or PNG in the page code

In [Chrome](../../logos/search/chrome/), right-click the logo and choose "Inspect". The Elements panel highlights the item under the pointer. If the browser selected an `<a>` link, expand it to see what it contains.

**An `<img>` element.** Hover over the URL in `src` to preview the image. The site may offer several resolutions in `srcset`. To see which file the browser loaded for your screen, open Network, select the Img filter and reload the page. Select a request and look at the Preview tab to identify the logo. See the [Network filter reference](https://developer.chrome.com/docs/devtools/network/reference/#filter-by-type).

**An `<svg>` element.** Select the entire element, including the opening tag and the closing `</svg>`. Right-click it and choose Copy → Copy element. Paste the result into a plain text editor and save the file with the `.svg` extension. Check that the root element includes `xmlns="http://www.w3.org/2000/svg"`. Open the saved file in a separate tab.

**The saved file looks empty.** Look for a reference like `<use href="#logo">`. The shape it points to might still be on the original page. Search Elements for `id="logo"`. If the drawing depends on many shapes, masks and styles, asking the company for a standalone SVG can save time. Read more about references inside an SVG.

**The link contains no image.** In Styles, check `background-image` and `mask-image`. If either contains a `url(...)` value, open the file it names. A mask may contain only the silhouette, with the color supplied by the page.

## How to check the logo before sending your report

Place the logo exactly where the reader will see it. View the slide at presentation size. Can you still read the name? If the letters run together, give the logo more room or add a text label next to the icon.

Change the slide background. A white rectangle around the symbol may be part of the image. Switching backgrounds in the finder changes only the preview. Look for a transparent version or learn how to [check the background of a logo](../logotip-s-prozrachnym-fonom/).

Finally, open the exported report on a different device. Check that the lettering is in place and the whole symbol is visible. Save the source URL alongside the file so you know where to look if a partner asks for a different version.
