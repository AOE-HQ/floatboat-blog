---
title: "MAGI-2 Is on Floatboat: Multi-Shot 1080p Video with Dialogue from One Prompt"
seoTitle: "MAGI-2 on Floatboat: Multi-Shot Prompts, Lip-Synced Dialogue, and How to Use It"
seoDescription: "Sand AI's MAGI-2 is now on Floatboat. It tops the image-to-video-with-audio leaderboard; early reviews praise its realism and camera work and flag synthetic-sounding voices. Learn how to use it, write shot lists, and see our test clips."
description: "Sand AI's MAGI-2, released November 24, is now on Floatboat: up to 30 seconds of 1080p video with sound, with shot cuts and dialogue written into a single prompt. Learn how to use it in Floatboat, then see review data and our own test clips on where it excels and when to pick another model."
slug: "magi-2"
date: "2026-12-11"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/magi-2/og-en.webp"
locale: "en"
draft: false
---

Sand AI released its video model **MAGI-2** on November 24, and it is now available in the Floatboat desktop app through the built-in [**MAGI-2 Video Generation**](https://floatboat.ai/combostore/magi-2-video-generation-385GGG) Combo. Describe a scene in a conversation and it generates up to 30 seconds of 1080p video with dialogue and sound effects, or turns an image into the opening shot of a clip.

Its selling point is "one prompt, one scene": write several timed shots and who says what in a single description, and it cuts on those timestamps and has the characters speak their lines. On the [Artificial Analysis](https://artificialanalysis.ai/video/leaderboard/image-to-video) leaderboard for image-to-video with audio, MAGI-2 currently ranks first, statistically tied with ByteDance's Seedance 2.5. In task-by-task reviews, though, Seedance 2.5 wins more often, and reviewers broadly describe MAGI-2's voices as still sounding synthetic.

| | Verdict |
| --- | --- |
| Best at | Several shot cuts in one prompt, characters speaking their written lines; photoreal people and camera work |
| Good enough | Image-to-video (people and products in the opening frame hold up), complete clips up to 30 seconds |
| Behind competitors | Following a reference video's motion and camera, on-screen text, physical collisions; voices sound somewhat synthetic |
| In Floatboat | Click gen-video next to the composer and write an overview first, then timed shots |

## How to Use MAGI-2 in Floatboat

### Get started in three steps

1. **Sign in to the Floatboat desktop app and open a new conversation.** Built-in Combos install automatically and attach to new conversations; there is nothing to add from the store. Video generation is currently available on paid Floatboat plans.
2. **Click gen-video next to the composer.** If more than one video Combo is listed, select **MAGI-2 Video Generation**.
3. **Type your request after it and send.** Put the aspect ratio, length, and whether you want sound right in the request, for example "9:16 vertical, 15 seconds" or "no background music." To set a first or last frame, drag the image into the conversation or give its file path or URL.

A clip usually takes one to three minutes; longer clips take longer. You can also just say "make me a video of…" without clicking gen-video; clicking it makes sure this request goes to MAGI-2.

### What to put in a request

Sand's official [MAGI-2 prompt guide](https://sand.ai/resource/magi-2-prompt-guide/) recommends writing an overview first and then the shots. The same habits work in Floatboat:

- **Open with one or two sentences on the whole clip.** Style, setting, who the characters are, and what happens.
- **Then write the shots in time order.** For each shot give the start and end time, shot size, camera angle or movement, the action, and how the shot ends, for example "Shot 2 (5–10 s): medium close-up, the cashier looks up and hands him a hot coffee." Make the shot times add up to the clip length; if they don't, the model compresses the content proportionally.
- **Name the speaker and put the line in quotes.** For example: He smiles and says, "My last delivery tonight is you." Verbs like "says," "whispers," or "shouts" help.
- **Put any on-screen text in quotes too.** Signs, titles, and captions alike.
- **Say what you don't want.** For example "no background music, no subtitles, no watermark."
- **Split fast action into short shots.** Sand itself lists very fast motion as a weak spot; shorter shots hold up better.
- **If you attach reference images, say what each one is for.** For example "image 1 is the opening frame, image 2 is the closing frame."

### Example requests for common tasks

| What you want | What to attach | What to say |
| --- | --- | --- |
| A clip from one sentence | Nothing | 16:9, 8 seconds. A lake at dawn, a white paper boat drifting slowly across rippling water, slow push-in, quiet piano |
| A vertical short drama | Nothing | 9:16, 15 seconds. Shot 1 (0–5 s): … Shot 2 (5–10 s): … Shot 3 (10–15 s): … with the characters and their lines for each shot |
| Animate a still image | 1 image | Use this image as the opening frame and keep its aspect ratio, 8 seconds: he holds the box out toward the camera and says with a smile, "Here's your package, careful with it!" |
| First-to-last-frame transition | 2 images | Image 1 is the opening, image 2 is the ending, 10 seconds, slow orbit in between, smooth transition |
| Product ad | Product image | Use this product image as the opening frame, 12 seconds, three shots: close-up, in use, brand end card with the word "LUMEN" centered on screen |
| Cut to music | Audio file | Use this track as the soundtrack and cut shots on the beat, 20 seconds |
| Borrow a video's camera work | Public URL of the video | Follow this video's camera movement and pacing, replace the lead with an orange cat, and otherwise follow the description below… |
| No sound | Nothing | Add "no sound" at the end of the request |

### After the clip is ready

Videos are saved to your Downloads folder by default, or to a folder you name in the request. A single clip runs up to 30 seconds; for something longer, generate it in parts and ask the agent in the conversation to join them in order. The Combo and the agent share the same [workspace](/blog/what-is-an-agent-harness): have the chat model turn your story into a shot list and hand it to MAGI-2, or make a final still with [Nano Banana 3](/blog/nano-banana-3) and use it as the opening frame, which is how the courier clip below was made.

| Capability | MAGI-2 in Floatboat |
| --- | --- |
| Text-to-video (with shot cuts and dialogue in one prompt) | Supported |
| First frame / first and last frame | 1–2 images |
| References | A reference video (public URL, 2–30 s) and reference audio (30 s total at most), plus 1–2 reference images |
| Sound | Generated by default (dialogue, effects, ambience, music); can be turned off |
| Aspect ratio | 16:9, 9:16, 1:1, 4:3, 3:4, 21:9; can follow the opening image |
| Resolution | 1080p |
| Length | 4–30 seconds |

When you add a reference video or reference audio, any attached images are used as reference images rather than as opening and closing frames.

We generated the clips below by calling the MAGI-2 API directly with the same parameters the Floatboat Combo uses. Apart from compressing them to 720p for web playback, they are unedited.

## What the First Reviews Say

MAGI-2 has been out for just over two weeks, and the larger reviews don't fully agree. Side by side, the picture is clearer:

- **Leaderboards:** On Artificial Analysis's image-to-video with audio leaderboard, MAGI-2 ranks first at 1158, just ahead of Seedance 2.5 at 1156, within the margin of error. On text-to-video with audio both score 1150, tied in the 5th–12th band, with Wan 3.0 higher at 1171. These scores move daily; the figures above were read on December 11.
- **Task by task:** [Kapwing](https://www.kapwing.com/resources/magi-2-vs-seedance-2-5/) compared MAGI-2 and Seedance 2.5 on 21 tasks. Of the 14 scored, Seedance 2.5 won 8, MAGI-2 won 2, and 4 were ties; Seedance 2.5 won all 7 tasks that used a reference video. Kapwing still found MAGI-2 competitive for photoreal characters and fashion ads, and notes that it outputs 1080p.
- **By scenario:** In [ImagineArt's tests](https://www.imagine.art/insights/magi-2-review), MAGI-2 won dialogue, one-take shots, and anime action; Wan 3 did better on physics, and Seedance 2.5 on on-screen text.
- **Chinese reviewers:** Tech creator 数字生命卡兹克 [called its camera work](https://www.ai-club.cn/news-article/67587) crisp and bold and its instruction following surprisingly strong, but found an obvious "AI" quality in the audio and overall texture a little below Seedance 2.5.

## Shots and Dialogue: One Prompt, One Scene

With earlier video models, one generation was essentially one shot; a back-and-forth conversation meant generating shot by shot and editing them together. MAGI-2's [launch post](https://sand.ai/blog/magi-2/) lists timeline and shot-cut control as a core feature: give each shot a start and end time in the prompt, and it cuts on those times within a single generation. According to [PEdaily](https://news.pedaily.cn/202611/572361.shtml), Sand demonstrated a clip with 12 cuts, each landing within 0.08 seconds of the requested time, and prompts can run up to 20,000 characters.

### Our test: 15 seconds, three shots, two lines

We wrote a vertical short drama in one prompt: a convenience store late at night; a delivery rider comes in from the rain; the cashier hands him a hot coffee and asks, "又是最后一单？" ("Last delivery again?"); he pauses, smiles, and says, "今天的最后一单，是来见你。" ("My last delivery tonight is you."). The three shots were set at 0–5 s, 5–10 s, and 10–15 s, 9:16, 15 seconds.

<video controls preload="metadata" poster="/blog/images/magi-2/convenience-store-drama-poster.webp" style="display:block;max-height:640px;width:auto;margin-left:auto;margin-right:auto"><source src="/blog/videos/magi-2/convenience-store-drama.mp4" type="video/mp4" /><a href="/blog/videos/magi-2/convenience-store-drama.mp4">Open the original video if playback is unavailable</a></video>

Video: a 15-second convenience-store drama from one MAGI-2 generation, unedited.

Shot detection puts the two cuts at 4.8 and 9.5 seconds, close to the requested 5 and 10. Transcribed with speech recognition, both Chinese lines come back word for word, and the right person says each one: the cashier in shot 2, the rider in shot 3. His jacket and wet hair stay consistent from shot to shot. The one instruction it missed is the ending: we asked for a slow pull-back and got a slow push-in close-up instead.

It handles other languages too. In another test, a man runs up on a rainy night in Seoul to hold an umbrella over a woman and says softly in Korean, "같이 가요" ("Let's go together"). 8 seconds, 16:9, one slow push-in.

<video controls preload="metadata" poster="/blog/images/magi-2/kdrama-umbrella-poster.webp"><source src="/blog/videos/magi-2/kdrama-umbrella.mp4" type="video/mp4" /><a href="/blog/videos/magi-2/kdrama-umbrella.mp4">Open the original video if playback is unavailable</a></video>

Video: a K-drama-style umbrella scene; the line was checked with speech recognition.

Don't overload a clip with shots. The official guide says the shot times should match the clip length, or the content gets compressed proportionally; fast action is better split into shorter shots.

## Image-to-Video: Turn a Finished Still into the First Shot

Image-to-video is where MAGI-2 leads the leaderboards, though our test shows props can still slip. The appeal is control: lock the look, the characters, and the product with an image model first, then let MAGI-2 animate it instead of rolling the dice on text-to-video every time.

### Our test: Nano Banana 3 for the still, MAGI-2 for the motion

We took the courier ad image composited in our Nano Banana 3 post as the opening frame, kept its aspect ratio, asked for 8 seconds, and wrote one sentence: the young courier holds the box out toward the camera, says with a smile, "您的快递，小心拿好！" ("Here's your package, careful with it!"), then waves and runs down the steps.

<video controls preload="metadata" poster="/blog/images/magi-2/courier-first-frame-poster.webp"><source src="/blog/videos/magi-2/courier-first-frame.mp4" type="video/mp4" /><a href="/blog/videos/magi-2/courier-first-frame.mp4">Open the original video if playback is unavailable</a></video>

Video: an 8-second MAGI-2 clip that opens on the finished Nano Banana 3 image.

The art style, knit cap, jacket, and messenger bag all match the source image, the LUMEN label on the bottle stays legible as the box comes toward the camera, and the line is spoken correctly. The problem comes at about the 4-second mark: as he raises his hand to wave, the box in his hands simply vanishes. ImagineArt saw something similar when a glass changed shape in its drop test. Spell out where props should go, for example "set the box down on the doorstep, then wave."

## Sound: All in One Pass, but Still a Little Synthetic

MAGI-2 generates picture and sound from the same model: dialogue with lip sync, footsteps, rain, and music all come out of one generation, with no separate voice-over step. In all three clips above, the Chinese and Korean lines were spoken correctly.

This is also where reviews are most critical. Kapwing describes its voices as slightly synthetic; 数字生命卡兹克 puts the audio at roughly Seedance 2.0's level, with an obvious AI quality. Sand's own launch post lists complex soundscapes among its limitations. For a clip you will publish, consider re-recording important narration or dialogue; if you only need the picture, add "no sound" to the request.

## The Model Behind It

According to Sand's launch post, MAGI-2 is a mixture-of-experts model with about 480 billion total parameters and about 28 billion active per step. It generates up to 30 seconds at 25 frames per second, with 1080p coming from a dedicated upscaler. Sand's August [MAGI-2 Preview post](https://sand.ai/blog/magi-2-preview) also explains that, unlike its predecessor MAGI-1, this generation does not carry over chunk-by-chunk autoregressive generation.

On openness: the smaller MAGI-2 Preview (114 billion parameters), released in August, is public on [GitHub](https://github.com/SandAI-org/MAGI-2-preview) and Hugging Face. Sand says the full model will be open-sourced alongside a technical report, but has not given a date.

## When to Pick Another Model

- **Following a reference video's motion or camera:** Seedance 2.5 won all 7 reference-video tasks in Kapwing's comparison.
- **Accurate on-screen text:** For signs and titles, ImagineArt found Seedance 2.5 more accurate.
- **Physical collisions and very fast motion:** ImagineArt rated Wan 3 better on physics, and Sand lists very fast motion and 2D animation in wide shots as weak spots.
- **Cartoon and anime styles:** Kapwing found MAGI-2's anime output oversaturated, while ImagineArt's anime action test went to MAGI-2. The verdict is still mixed, so test with your own style.
- **Demanding voice work:** See the section above.

The most reliable approach is still to test your own request: if gen-video lists more than one video Combo, run the same request through each and compare. For another video model family in Floatboat, see the [Seedance model page](/models/seedance).

## Bottom Line

If what you need is a short video with a story and dialogue that people can watch as is, rather than one pretty establishing shot, MAGI-2 is one of the best models to try first: write the shots and lines in one prompt and it cuts on time and has the characters speak, in 1080p, for up to 30 seconds. In Floatboat, click gen-video, open with a sentence or two about the whole clip, write the shots in time order, and let it do the rest. Voices and fine physical motion aren't perfect yet, so watch the result before you publish.

*Review data comes from each source's public pages between November 24 and December 11, 2026; leaderboard scores change over time.*
