---
title: "Nano Banana 3 Is in Floatboat: Text-Accurate Posters, Edits, and 4K Images"
seoTitle: "Nano Banana 3: What Google Shipped and How to Use It in Floatboat"
seoDescription: "Nano Banana 3 is Google's new image model. See what Google released, what the built-in Floatboat Combo covers today, and how to make posters, edits, and 4K images from chat."
description: "Google's Nano Banana 3 is now available in Floatboat Desktop through a built-in Combo. Review the official feature set, what the Combo supports today, and four tested tasks: a text poster, a reference edit, a two-image merge, and a 4K icon."
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-en.webp"
locale: "en"
draft: false
---

Nano Banana 3 is Google's newest image generation and editing model, released on December 8, 2026, and it is now available in the Floatboat desktop app through the built-in **Nano Banana 3** Combo. Select the Combo in a conversation, describe the image you want in plain language, and the finished files are saved on your computer. [Google announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [Gemini API model page](https://aistudio.google.com/docs/models/gemini-nano-banana-3)

**Verified December 10, 2026 against Google's announcement and Gemini API documentation, and tested in the Floatboat desktop app.**

Google notes that available features vary by product. This guide separates the two: what Google shipped in the model, and what you can actually do with it in Floatboat today.

## What Google Shipped in Nano Banana 3

Google describes Nano Banana 3 as its most precise image model so far. According to the [announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) and the [model documentation](https://aistudio.google.com/docs/models/gemini-nano-banana-3), the release focuses on control rather than just prettier first drafts:

- **Object-level editing**: isolate one object by tapping, sketching, or describing it, then change it while the rest of the scene stays put.
- **Layers and transparency**: split a flat image into separate background, object, and text layers, generate transparent backgrounds for stickers and icons, and request editable SVG output through the API or Google Flow.
- **Text and design control**: more reliable text rendering, translation of text inside an existing image, hex color codes, and named fonts.
- **Consistency across turns**: characters, products, and composition hold steadier through follow-up edits, and multiple reference images can steer brand style.
- **Resolution**: native 1K and 2K output, with upscaling options up to 4K and 8K.
- **Provenance**: every image generated or edited carries Google's invisible SynthID watermark and C2PA Content Credentials.

In the Gemini API the model ID is `gemini-nano-banana-3`, listed as a stable model on the paid tier. Official rates are on [Google's pricing page](https://aistudio.google.com/docs/pricing).

## What the Floatboat Combo Supports Today

The built-in Combo is built for the jobs most people bring to an image model: make an image, change an image, or combine several images into one.

| Task | In the Floatboat Combo | Notes |
| --- | --- | --- |
| Text to image | Yes | Chinese and English text inside the image renders accurately in our tests |
| Edit an image | Yes | One reference image plus a description of the change |
| Combine images | Yes | 2 to 10 reference images; JPEG, PNG, or WebP, up to 20 MB each |
| Aspect ratio | Yes | auto, 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 4:5, 5:4, 21:9 |
| Resolution | 1K, 2K, 4K | 4K square output is 4096 × 4096 |
| Images per request | 1 to 4 | A single image usually takes 10 to 20 seconds |
| Layer splitting, SVG output, transparent backgrounds, 8K | Not yet | Available in Google's own tools and API, not in this Combo |

If your deliverable depends on layered files or transparent PNGs, use Google's tools for that step. For posters, product shots, social images, and edits with readable text, the Combo already covers the workflow end to end.

## How to Use Nano Banana 3 in Floatboat

1. Open a conversation in the **Floatboat** desktop app.
2. Click **@** at the bottom left of the composer and choose the **Nano Banana 3** Combo.
3. Describe the image in plain language. Mention the aspect ratio, resolution, or number of images if they matter; otherwise the Combo uses 1K, one image, and lets the model choose the frame.
4. To edit or combine images, attach the reference images (or give their file paths or URLs) and say what each one is for.

Generated images are saved to your **Downloads** folder by default, or to any folder you name in the request. Because the Combo runs inside the same Floatboat [agent workspace](/blog/what-is-an-agent-harness), the agent can pick up those files in the next step, for example to rename a batch, drop them into a project folder, or write the matching social copy.

## Four Tasks, Tested in Floatboat

Every image below came out of the Floatboat Combo in our test run. They are shown unretouched; the 4K example is scaled down for the page.

### 1. A poster with Chinese and English text

Put the exact words in quotation marks and say where they go and how they should look, for example: *headline “雨季限定” across the top in large dark-brown serif type*. In this 3:4 café poster from our test, the Chinese headline (“Rainy Season Special”), the English subtitle, and the opening hours all rendered without broken or missing characters.

![Nano Banana 3 poster generated in Floatboat: an iced latte on a wooden window ledge on a rainy street, with the Chinese headline 雨季限定, the subtitle RAINY SEASON SPECIAL · ICED LATTE, and the line DAILY 10:00-22:00](/blog/images/nano-banana-3/poster-text-to-image.webp)

### 2. Edit one element and keep the rest

Attach the image and describe only the change, followed by “keep everything else the same.” With the poster above as the reference, the iced latte became a hot latte with latte art, while the window, street, napkin, and lettering stayed in place.

![The same poster edited in Floatboat with Nano Banana 3: the iced latte is replaced by a hot latte with latte art, while the rainy window, headline, and opening hours are unchanged](/blog/images/nano-banana-3/edit-reference-image.webp)

One thing to watch: the English subtitle still reads “ICED LATTE.” An edit does not rewrite text on its own, so if the change affects the wording, include the new text in the same request.

### 3. Combine two references into one composition

When you supply several images, name the role of each one: which image provides the subject, which provides the setting, and whose lighting to keep. This 16:9 summer promotion with the headline “夏日特惠” (“Summer Deal”) was built from two reference images in a single request.

![A 16:9 summer promotion image combined from two references with Nano Banana 3 in Floatboat: an iced latte and sliced watermelon on a striped towel on a sunny beach, under the Chinese headline 夏日特惠](/blog/images/nano-banana-3/merge-two-references.webp)

### 4. A 4K icon ready for print or large screens

Ask for 4K when the image will be printed, cropped heavily, or used as a wallpaper. This paper-boat mark came back at 4096 × 4096 pixels; for drafts, 1K is faster and usually enough.

![A minimalist folded paper boat icon in blue and white generated at 4K with Nano Banana 3 in Floatboat, shown here as a scaled-down preview](/blog/images/nano-banana-3/icon-4k-preview.webp)

## Where Nano Banana 3 Fits Among Your Floatboat Models

- **Images with text, product shots, and edits**: start with the Nano Banana 3 Combo. Its text accuracy matters most for posters, menus, thumbnails, and banners.
- **Planning the visuals**: use a chat model from the picker, such as [Gemini 3.8 Flash](/blog/gemini-3-8-flash), to draft the brief, copy, and shot list, then hand the final prompt to the Combo in the same conversation.
- **Choosing between image models**: our [GPT Image 2, Midjourney, and Nano Banana 2 comparison](/blog/gpt-image-2-vs-midjourney-nano-banana-2) explains how to test models against one repeatable task. For the full Gemini lineup in Floatboat, see the [Gemini model page](/models/gemini).

Every image also carries Google's SynthID watermark and C2PA Content Credentials, which tools such as Google's SynthID Detector can read. If you publish commercial work, check the AI-content rules of the platform you post to.
