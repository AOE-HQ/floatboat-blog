---
title: "Nano Banana 3 Is on Floatboat: Edits That Touch Only What You Ask, and Products That Stay the Same"
seoTitle: "Nano Banana 3 on Floatboat: Precise Edits, Review Results, and How to Use It"
seoDescription: "Nano Banana 3 is now on Floatboat. Early reviews agree it barely touches what you don't ask it to edit and keeps products and characters consistent. Here is how to use it, write requests, and phrase common tasks."
description: "Google's Nano Banana 3 is now on Floatboat. Early reviews agree it is not the most striking one-shot generator but the most precise editor. Learn how to use it in Floatboat, then see review data, community examples, and our own tests on where it excels and when to pick another model."
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-en.webp"
locale: "en"
draft: false
---

Google released **Nano Banana 3** (`gemini-nano-banana-3`) on December 8, and it is now available in the Floatboat desktop app through the built-in [**Nano Banana 3 Image Generation**](https://floatboat.ai/combostore/nano-banana-3-image-generation-33hH2J) Combo. Describe what you want in a conversation, and it generates images, edits them, or combines several into one.

Two days after launch, early reviewers agree to a surprising degree. If you only compare one prompt to one image, it still trails OpenAI's GPT Image 2.6. But as soon as the job is **editing**, it leads clearly across several editing reviews: asked to recolor a single umbrella, it changed just 1.1% of the pixels in [Renoise's test](https://renoise.ai/blog/nano-banana-3-review), compared with 24.5% for GPT Image 2.6 and 34.6% for the previous Nano Banana 2.1.

| | Verdict |
| --- | --- |
| Best at | Edits that change only what you asked; products and characters that stay recognizable across scenes |
| Good enough | Chinese and English text (headlines, menus, infographics), 4K detail |
| Behind competitors | Single-image aesthetics and texture, text-heavy poster layouts; photoreal portraits draw the most complaints |
| In Floatboat | Click gen-image next to the composer and say what to make, what to change, and what to keep |

## How to Use Nano Banana 3 in Floatboat

### Get started in three steps

1. **Sign in to the Floatboat desktop app and open a new conversation.** Built-in Combos install automatically and attach to every new conversation; there is nothing to add from the store.
2. **Click gen-image next to the composer.** If more than one image Combo is listed, select **Nano Banana 3 Image Generation**. The composer then starts with "Use [Nano Banana 3 Image Generation Combo Skill] for task:".
3. **Type your request after it and send.** To edit or combine images, drag the reference images into the conversation or give their file paths or URLs.

You can also just say "make me an image of…" without clicking gen-image; clicking it makes sure this request goes to Nano Banana 3.

### What to put in a request

Google's official [Nano Banana prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) recommends a few habits that work the same way in Floatboat:

- **When editing, say what to keep.** The guide calls this a keep clause: end the request with "keep everything else exactly the same," or name what must stay locked, such as "keep the pose, lighting, and camera angle." This line is what keeps an edit to one spot.
- **Change one thing at a time.** Generate a base image, then refine it round by round instead of listing ten changes at once.
- **Use exact values instead of adjectives.** Give colors as hex (such as #1F6F5C) and fonts by name (such as Playfair Display), and put any text that should appear in the image in quotation marks.
- **Give each reference image a role.** For example: "Image 1 is the product, image 2 is the person; only use the outfit from image 2."
- **State the aspect ratio, resolution, and number of images.** For example: "16:9, 4K, 2 images." If you leave them out, you get 1K, one image, and a frame chosen by the model.

### What to say for common tasks

| Task | Attach | Example request |
| --- | --- | --- |
| Poster or infographic with text | Nothing | A 3:4 infographic titled "6 Steps to Pour-Over Coffee," six cards in a 2×3 grid, each with an illustration, step name, and one-line instruction, cream background |
| Change one thing | The original | Change only the bottle cap to deep green #1F6F5C and keep everything else exactly the same |
| Swap fonts or brand colors | The original | Set the title in Playfair Display, make the button #FF4D00, leave the rest of the image alone |
| Translate text in an image | The original | Translate all the Chinese in this image into natural English and keep the layout, colors, and illustrations unchanged |
| Same product, new scene | Product shot | Keep the bottle and label text exactly the same and place it on a marble bathroom counter in morning light, 16:9 |
| Combine a person and a product | Person, product | Image 1 is the courier, image 2 is the serum; show the courier at a front door handing over a delivery box with this serum inside |
| Character sheet | Nothing | Character sheet for an original teenage courier: front, three-quarter, side, and back views on white, labeled underneath |
| Comic page | Character sheet | Draw a four-panel comic with the character from the reference; the scene and dialogue for each panel are… |
| Final high-resolution version | Final image | Keep the composition and content unchanged and render it at 4K |

### After the image is ready

Images are saved to your Downloads folder by default, or to any folder you name in the request. To keep editing, drag that image back into the conversation and describe the change. Because the Combo runs in the same [agent workspace](/blog/what-is-an-agent-harness) as your conversation, a chat model can draft the copy and shot list first, the Combo can render the images, and the agent can then rename and file the batch by purpose. A finished image can also go to [MAGI-2](/blog/magi-2) as the opening frame of a video with sound.

| Capability | Nano Banana 3 in Floatboat |
| --- | --- |
| Text to image (Chinese and English text) | Yes |
| Edit an image | 1 reference image |
| Combine images | 2 to 10 reference images (JPEG, PNG, or WebP, up to 20 MB each) |
| Aspect ratio | auto, 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 4:5, 5:4, 21:9 |
| Resolution | 1K, 2K, 4K |
| Images per request | 1 to 4 |

The images under "Our test" below were generated by calling the Nano Banana 3 API directly with the settings in this table, without retouching (comparisons are side-by-side layouts, and large images are scaled down on the page).

## Its Biggest Strength: Edits That Touch Only What You Ask

Earlier image models "edited" by redrawing the whole picture from the original: you asked for a new color, and the leaves in the background, the person's expression, and the clutter on the table all shifted too. Nano Banana 3 gets this right, and several reviews back it up with pixel data:

- [LobeHub](https://lobehub.com/blog/nano-banana-3-vs-gpt-image) edited the same living room three times in a row (new sofa fabric, a different floor lamp, a sleeping cat) and measured the areas that should not change. Nano Banana 3 changed 0.37%, 0.39%, and 0.45% over the three rounds; GPT Image 2.6 changed 1.7%, 4.4%, and 8.3%, drifting further with each edit.
- [i10x](https://i10x.ai/news/nano-banana-3-test-edit-drift-transparent-png-speed-cost) measured the average color change outside the edited area on a 0–255 scale: 0.57 for Nano Banana 3, 2.75 for Nano Banana 2.1, and 1.36 for Nano Banana Pro.
- [Builder.io](https://www.builder.io/blog/nano-banana-3-vs-gpt-image-2-6) ran 10 real-world tasks. Nano Banana 3 won 8, and GPT Image 2.6 won only the event poster. The author's takeaway: whenever a task started from a real photo, Nano Banana 3 won.

The most striking example on X comes from @kimmonismus. A tailor holds a sign reading "OPEN 09:00" in front of a mirror; one edit changes it to "CLOSED" and the apron to forest green, the mirrored text flips correctly, and nothing else in the shop moves.

![@kimmonismus's mirror edit: on the left, a tailor in an orange apron with a sign reading OPEN 09:00 in the mirror; on the right, the apron is forest green and the mirrored sign reads CLOSED, correctly reversed, with the shop otherwise unchanged](/blog/images/nano-banana-3/x-kimmonismus-mirror-edit.webp)

Image: @kimmonismus's mirror edit; the author notes this was Google-invited early access. ([original post](https://x.com/kimmonismus/status/2130349277608304640))

Hex values and font names work too. In a single edit, @Rickhuanglp recolored a hovercraft to #FF4D00 and set the title in Playfair Display, while the harbor, lighthouse, and sky barely moved; he measured an average pixel difference of 1.60/255.

![@Rickhuanglp's single-turn precision edit: the yellow hovercraft in a HOVERCRAFT BAY poster becomes #FF4D00 orange and the title changes from a geometric sans-serif to Playfair Display, while the harbor town, dock, lighthouse, and sky stay the same](/blog/images/nano-banana-3/x-rickhuanglp-hex-font.webp)

Image: a recolor and a font swap in one edit. ([original post](https://x.com/Rickhuanglp/status/2130505203246059977))

### Our test: recolor just the cap

We generated a serum product shot, used it as the reference, and said only: change the cap and dropper bulb to deep green #1F6F5C and keep everything else exactly the same.

![Left: the original amber dropper bottle with a black cap, a white LUMEN Vitamin C Brightening Serum label, and blood orange slices. Right: the edited version, where only the cap and dropper bulb turned deep green while the label, fruit, stone surface, and light are unchanged](/blog/images/nano-banana-3/serum-recolor-before-after.webp)

Comparing the two pixel by pixel, and counting a pixel as changed when its summed RGB difference exceeds 60, only **0.34%** of the image changed, all of it inside the cap and dropper area. The small label text, the blood-orange pulp, and the light on the stone match the original.

Two caveats. First, hex is not exact color matching: [PixTV](https://www.pixtv.ai/blog/nano-banana-3-vs-gpt-image-2-6-vs-seedream-5-5) asked for a matte #0047AB cobalt fountain pen, and Nano Banana 3 leaned toward a slightly metallic satin blue, while GPT Image 2.6 matched more closely. PixTV also cites the model card's description of hex codes as "close, not guaranteed." Check key colors with a color picker before delivering brand assets. Second, it occasionally changes a little more than asked: [StartAI](https://istarry.com.cn/ps/nano-banana-3-six-tests-review/) edited a living room ten times in a row, and untouched objects stayed stable throughout, but when asked only to change the text on a magazine cover, it replaced the cover photo too. When that happens, name what should stay in your request.

## Products and Characters Stay Recognizable Across Scenes

The worst problem for e-commerce and brand work is a product that looks slightly different in every shot. [Gaurav Tiwari](https://gauravtiwari.org/nano-banana-3/) tested a fictional KORA serum, and small label lines such as "Niacinamide 10% + Zinc 1%" stayed identical across six scenes.

### Our test: one product, three scenes, plus a character

Using one serum product shot as the reference, we generated a bathroom counter, an outdoor in-hand shot, and a white-background listing image:

![The same LUMEN serum bottle in three scenes: on a marble bathroom counter with towels and eucalyptus, held in a hand in front of palm leaves, and centered on a pure white background. The bottle shape, color, and label text match in all three](/blog/images/nano-banana-3/serum-three-scenes.webp)

The three images use 16:9, 4:5, and 1:1, yet the bottle's curve, the amber glass, and the label text are unchanged. Next, we drew a four-view sheet for an original character:

![Original anime-style character sheet, labeled in Chinese, of a teenage courier in an orange knit beanie, olive work jacket, and khaki trousers, shown from the front, three-quarter, side, and back views with labels underneath, carrying a brown messenger bag with a small white paper-boat patch](/blog/images/nano-banana-3/character-sheet.webp)

Then we gave it the character sheet and the product shot together and asked for the courier delivering the serum to a customer's door:

![Composite ad image: the teenage courier stands in front of a sunlit wooden front door holding an open kraft delivery box, with the LUMEN serum bottle standing inside next to a slice of blood orange](/blog/images/nano-banana-3/merge-courier-serum.webp)

The character came from an illustration and the product from a photoreal product shot, yet the lighting and perspective form one scene, "LUMEN" is still legible on the bottle, and the beanie and bag match the sheet. Finally, with the sheet as the reference and the dialogue written into the request, we made a four-panel comic and translated it into English with one more edit:

![Four-panel comic with the same courier: riding a bike in the rain saying Last delivery, ringing a doorbell, an elderly woman handing him a blue umbrella saying It's pouring. Take this., and the courier wheeling his bike away under the umbrella saying Thank you, Grandma while she waves from the door](/blog/images/nano-banana-3/comic-en.webp)

The beanie, jacket, and bag hold in every panel, and the dialogue is clean. The community has taken multi-view sheets further: @Rickhuanglp expanded an icon into front, side, back, and top orthographic views with one follow-up prompt, and others have passed views like these to 3D generation tools.

![@Rickhuanglp's yellow-and-navy hovercraft icon expanded into four orthographic views: FRONT VIEW, SIDE VIEW, BACK VIEW, and TOP VIEW](/blog/images/nano-banana-3/x-rickhuanglp-four-views.webp)

Image: one icon expanded into four orthographic views. ([original post](https://x.com/Rickhuanglp/status/2130505203246059977))

Character consistency is not perfect. StartAI drew four storyboard frames of the same heroine: the face held, but her gloves switched hands, the scar at the end of her eyebrow moved, and a key prop changed. For a series, write the error-prone details (which hand, where the scar is, accessories) into the request and check each frame.

## Text in Images: Chinese Comes Out Right, Poster Layout Lags

### Our test: a 90-character infographic

Chinese has always been one of the hardest scripts for image models, since complex characters lose strokes. We asked for a 3:4 pour-over coffee infographic and put every step name, description, weight, and time into the request:

![Chinese pour-over coffee infographic generated by Nano Banana 3, with six illustrated step cards, most showing weights such as 18 g, 36 g, 150 g, and 300 g or timers for 30 seconds and 2:30, and a footer with 92 °C and a 1:16.7 ratio](/blog/images/nano-banana-3/infographic-zh.webp)

All 90 Chinese characters, plus 18 g, 36 g, 150 g, 300 g, 30 seconds, 2 min 30 s, and 1:16.7, were correct on the first generation. We then used it as the reference with one instruction: translate all the Chinese into natural English and keep the layout, colors, and illustrations unchanged.

![The same infographic translated into English: 6 STEPS TO POUR-OVER COFFEE with Grind Beans, Rinse & Pre-warm, Bloom, First Pour, Second Pour, and Finish, with identical illustrations and layout](/blog/images/nano-banana-3/infographic-en.webp)

Cards, illustrations, and numbers stayed in place, and the bloom step (闷蒸) came back as "Bloom," the term baristas actually use. Localizing product images, menus, and social graphics used to mean sending files back to a designer. @kimmonismus did the same with a turbofan engine cutaway, translating its five part labels from English to German without touching the drawing.

![@kimmonismus's cutaway translation test: on the left, an English-labeled turbofan engine cutaway titled HOW A TURBOFAN JET ENGINE WORKS; on the right, the German version SO FUNKTIONIERT EIN TURBOFAN-TRIEBWERK with all five part labels in German and the drawing unchanged](/blog/images/nano-banana-3/x-kimmonismus-german-cutaway.webp)

Image: cutaway labels translated from English to German. ([original post](https://x.com/kimmonismus/status/2130349251280654457))

StartAI reached a similar conclusion: dish names and prices on a bilingual Chinese-English menu, the dense credit block on a movie poster, and a fictional subway map with 16 stations and six transfers all came out accurate.

But correct text is not the same as good layout. When Renoise had several models make the same movie poster, GPT Image 2.6 produced the most finished result; Nano Banana 3 got the English right, but the Chinese on the neon signs in the background was garbled. In Builder.io's 10 tasks, the event poster was the only one it lost. In our own comic, the small nameplate by the door in panel 2 came out garbled. Put any text people need to read into the request, in quotation marks, with room for a reasonable size.

## 4K Detail

At 4K, a 16:9 image comes out at 5440 × 3060 pixels. We generated a hummingbird feeding mid-flight:

![4K hummingbird macro generated by Nano Banana 3: a ruby-throated hummingbird hovering at purple salvia flowers, with slight wing motion blur and a soft green background](/blog/images/nano-banana-3/hummingbird-4k.webp)

And cropped the bird's head at 100% from the original:

![A 100 percent crop of the 4K original showing the hummingbird's head: each scale-like ruby throat feather is distinct, the eye has a clear reflection, and the crown shows a metallic green sheen](/blog/images/nano-banana-3/hummingbird-4k-crop.webp)

Individual throat feathers, the reflection in the eye, and the metallic sheen on the crown hold up at full size, enough for print or a large-screen wallpaper. Work out the composition at 1K first, then ask for "4K" for the final version.

## What Else Google Added in This Generation

The most talked-about part of the launch was a set of new features that output files rather than flat images ([Google's blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)):

- **Layer splitting:** one flat image becomes 3 to 6 aligned layers, with hidden background areas painted in.
- **Transparent backgrounds:** real PNGs with an alpha channel instead of the painted checkerboard earlier models produced. i10x got a genuine transparent PNG in both runs, while Nano Banana 2.1 and Pro returned opaque images every time.
- **Layered SVG:** text in the image is saved as editable text nodes.
- **8K and direct upscaling:** existing images can be enlarged to 2K, 4K, or 8K with the composition unchanged.

![@Rickhuanglp's layer-splitting test: a flat NORDIC POUR poster on the left, split on the right into three layers: the filled-in background, the terracotta coffee pot on a transparent background, and the title text on a transparent background](/blog/images/nano-banana-3/x-rickhuanglp-layers.webp)

Image: @Rickhuanglp splitting a poster into background, subject, and text layers in AI Studio. ([original post](https://x.com/Rickhuanglp/status/2130505203246059977))

![@kimmonismus's background-removal test: on the left, the original golden retriever puppy sitting on backlit grass; on the right, the transparent output with clean fur edges and a few blades of grass left at the tail tip](/blog/images/nano-banana-3/x-kimmonismus-puppy-cutout.webp)

Image: @kimmonismus's background-removal test, with clean fur edges and a few blades of grass left at the tail tip. ([original post](https://x.com/kimmonismus/status/2130349355316166970))

These features are still maturing. When Gaurav Tiwari stacked his four split layers back together, the object layer had been scaled up and shifted, and only 77.4% of pixels closely matched the original. StartAI's split of a perfume poster left white fringes and jagged edges around the plant and bottle, and merged the text and geometric shapes into one layer.

The most widely shared community projects build on these features. [@Gorden_Sun](https://x.com/Gorden_Sun/status/2130555232119849156) used one request to have an agent draw a character, cut it into transparent DragonBones skeleton parts, and build a [web game demo](https://gordensun.github.io/DragonBonesAnimateDemo/) where the character runs and jumps. [@op7418](https://x.com/op7418/status/2130870306009227733) made a Live2D-style dialogue animation whose expressions and movements follow the audio.

![@Gorden_Sun's demo: on the left, the Chinese prompt and execution steps in an agent conversation; on the right, a blonde knight character with skeletal animation and move buttons in a web page](/blog/images/nano-banana-3/x-gorden-sun-dragonbones.webp)

Image: @Gorden_Sun's demo, with the prompt and agent steps on the left and the character animation in a web page on the right. ([original post](https://x.com/Gorden_Sun/status/2130555232119849156))

![Cover frame of @op7418's Live2D-style dialogue animation: a long-haired man in white traditional Chinese robes and a girl with double buns holding a round fan stand in front of a Chinese courtyard, with a dialogue box below](/blog/images/nano-banana-3/x-op7418-live2d.webp)

Image: @op7418's Live2D-style dialogue animation. ([original post](https://x.com/op7418/status/2130870306009227733))

## When to Reach for Another Model

- **When you just want one beautiful image:** iFanr's hands-on found its images tend to look muddy, with plasticky materials ([via Sina Tech](https://finance.sina.com.cn/tech/roll/2026-12-09/doc-inkcnwnu5718953.shtml)). In [ChatX's](https://chatx.ai/blog/nano-banana-3-vs-gpt-image-2-6-comparison/) five rounds, GPT Image 2.6 won all four from-scratch generations, and the one round editing a real photo was a draw.
- **For text-heavy posters and packaging:** Renoise found GPT Image 2.6 stronger for designed type such as posters and packaging, and the event poster was the only task Builder.io gave to GPT Image 2.6.
- **For photoreal portraits:** on [r/GeminiAI](https://www.reddit.com/r/GeminiAI/comments/1yg8o4d/image_generation_sucks_now/), a popular thread titled "Image generation sucks now" focused on faces, with users finding the new portraits less natural than before. @DavidRunsAds gave the same selfie prompt to four models and concluded "nothing game changing."

![@DavidRunsAds's four-model portrait comparison: the same blonde woman's selfie generated, from left to right, by Nano Banana 3, Nano Banana 2.1, GPT Image 2.6, and Higgsfield Soul 2.0](/blog/images/nano-banana-3/x-davidrunsads-faces.webp)

Image: from left to right, Nano Banana 3, Nano Banana 2.1, GPT Image 2.6, and Higgsfield Soul 2.0. ([original post](https://x.com/DavidRunsAds/status/2130372434050072600))

The most reliable test is your own request: if gen-image lists more than one image Combo, run the same request through each and compare. For an earlier round of comparisons, see our [GPT Image 2, Midjourney, and Nano Banana 2 comparison](/blog/gpt-image-2-vs-midjourney-nano-banana-2); for the full Gemini lineup in Floatboat, see the [Gemini model page](/models/gemini).

## Bottom Line

If your work is getting an image right rather than producing the most striking image in one shot, Nano Banana 3 is the image model to use right now: an edit touches one spot, products and characters stay recognizable across scenes, and Chinese text comes out right. In Floatboat, click gen-image, say what to change and what to keep, and let it do the rest.

According to Google, every image generated or edited with Nano Banana 3 carries an invisible SynthID watermark, so check the AI-content rules of any platform before publishing commercial work.

*Some of the X community examples in this post were found through [Remy's roundup](https://redreamality.com/cn/blog/nano-banana-3-features/). Screenshots belong to the authors of the original posts.*
