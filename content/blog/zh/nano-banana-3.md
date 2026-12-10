---
title: "Nano Banana 3 上线 Floatboat：文字准确的海报、改图与 4K 出图"
seoTitle: "Nano Banana 3：Google 新一代生图模型与 Floatboat 用法"
seoDescription: "Nano Banana 3 是 Google 12 月发布的新生图模型。本文梳理官方新能力、Floatboat 内置 Combo 目前支持的范围，以及在对话里做海报、改图、多图合成和 4K 出图的方法。"
description: "Google Nano Banana 3 已通过内置 Combo 接入 Floatboat 桌面端。本文对照官方发布说明它新在哪里、Combo 目前能做什么，并用四个实测例子演示中文海报、参考图改图、两图合成与 4K 图标。"
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-zh.webp"
locale: "zh"
draft: false
---

Google 于 2026 年 12 月 8 日发布新一代生图与改图模型 **Nano Banana 3**，现已通过内置 Combo「**Nano Banana 3 生图**」接入 Floatboat 桌面端。在对话里选上这个 Combo，用大白话描述想要的画面，生成的图片会直接存到你的电脑上。 [Google 官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [Gemini API 模型说明](https://aistudio.google.com/docs/models/gemini-nano-banana-3)

**本文内容于 2026 年 12 月 10 日对照 Google 官方发布与 Gemini API 文档核对，并在 Floatboat 桌面端实测。**

Google 也说明，不同产品开放的功能并不相同。下面分开讲两件事：模型本身新增了什么，以及今天在 Floatboat 里实际能用它做什么。

## Nano Banana 3 带来了哪些新能力

Google 称 Nano Banana 3 是它迄今最精确的图像模型。根据[官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)和[模型文档](https://aistudio.google.com/docs/models/gemini-nano-banana-3)，这一代的重点是「可控」，而不只是首图更好看：

- **按对象编辑**：点一下、圈一笔或用文字指定画面里的某个物体，只改它，画面其余部分保持不动。
- **图层与透明背景**：把一张平面图拆成背景、物体、文字等独立图层；直接生成透明背景的贴纸和图标；在 API 或 Google Flow 中还能输出可编辑的 SVG。
- **文字与设计控制**：图中文字渲染更可靠，可以翻译已有图片里的文字，支持用十六进制色值指定颜色、用字体名称指定字体。
- **多轮一致性**：连续修改时，人物、商品和构图更稳定；可以用多张参考图约束品牌风格。
- **分辨率**：原生输出 1K 和 2K，可放大到 4K 和 8K。
- **来源标识**：每张生成或编辑过的图片都带有 Google 的 SynthID 隐形水印和 C2PA 内容凭证。

在 Gemini API 中，模型 ID 为 `gemini-nano-banana-3`，标注为稳定版，仅向付费层开放。官方价格见 [Google 价格页](https://aistudio.google.com/docs/pricing)。

## Floatboat 内置 Combo 目前支持什么

「Nano Banana 3 生图」Combo 覆盖的是最常见的三类需求：画一张新图、改一张图、把几张图合成一张。

| 任务 | Floatboat Combo | 说明 |
| --- | --- | --- |
| 文生图 | 支持 | 实测图中中英文文字渲染准确 |
| 改图 | 支持 | 1 张参考图 + 一句要怎么改 |
| 多图合成 | 支持 | 2～10 张参考图，支持 JPEG、PNG、WebP，单张不超过 20 MB |
| 画面比例 | 支持 | auto、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 |
| 清晰度 | 1K、2K、4K | 4K 方图为 4096 × 4096 |
| 单次张数 | 1～4 张 | 单张通常 10～20 秒 |
| 图层拆分、SVG 输出、透明背景、8K | 暂未开放 | Google 自家工具和 API 已提供，本 Combo 暂不支持 |

如果交付物必须是分层文件或透明底 PNG，这一步请先用 Google 自家工具完成。海报、商品图、社媒配图以及带文字的改图，在 Combo 里就能从头做到尾。

## 在 Floatboat 里怎么用 Nano Banana 3

1. 打开 **Floatboat** 桌面端，新建或进入一个对话。
2. 点输入框左下角的「**@**」，选择「**Nano Banana 3 生图**」。
3. 用自然语言描述想要的画面。比例、清晰度、张数有要求就一起说明；不说的话默认 1K、一张、由模型决定构图比例。
4. 要改图或合成时，把参考图发进对话（或给出本地路径、图片链接），并说明每张图的作用。

生成的图片默认保存在「**下载**」文件夹，也可以在描述里指定保存目录。Combo 运行在同一个 Floatboat [Agent 工作区](/zh/blog/what-is-an-agent-harness)里，下一步可以让 Agent 直接接着处理这些文件，比如批量改名、放进项目文件夹，或者配好对应的社媒文案。

## 四个实测例子

下面每张图都由 Floatboat 里的 Combo 实测生成，未做后期修图；4K 示例在页面上做了缩小。

### 1. 带中英文字的海报

把要出现的文字放进引号，并说明位置和字体风格，例如：*海报顶部写“雨季限定”四个大字，深棕色宋体*。这张 3:4 咖啡店海报里，中文标题、英文副标题和营业时间都没有出现错字或缺笔。

![在 Floatboat 中用 Nano Banana 3 生成的咖啡店海报：雨天街景窗边木台上放着一杯冰拿铁，顶部是中文标题「雨季限定」，下方有英文副标题 RAINY SEASON SPECIAL · ICED LATTE 和营业时间 每天 10:00-22:00](/blog/images/nano-banana-3/poster-text-to-image.webp)

### 2. 只改一处，其余保持不变

发一张参考图，只描述要改的地方，再加一句「其余保持不变」。以上面的海报为参考图，冰拿铁换成了带拉花的热拿铁，窗外街景、餐巾和文字排版都留在原位。

![在 Floatboat 中用 Nano Banana 3 改图后的海报：冰拿铁被换成带拉花的热拿铁，雨天窗景、标题「雨季限定」和营业时间保持不变](/blog/images/nano-banana-3/edit-reference-image.webp)

注意一个细节：英文副标题仍然是「ICED LATTE」。改图不会自动改写画面里的文字，如果改动会影响文案，记得在同一条描述里把新文字写上。

### 3. 两张参考图合成一张

给多张参考图时，说清每张图的角色：主体来自哪张、场景来自哪张、沿用哪张的光线。这张 16:9 的「夏日特惠」促销图就是用两张参考图一次合成的。

![在 Floatboat 中用 Nano Banana 3 两图合成的 16:9 促销图：阳光海滩上的条纹毛巾上摆着冰拿铁和切开的西瓜，上方是中文标题「夏日特惠」](/blog/images/nano-banana-3/merge-two-references.webp)

### 4. 可用于印刷和大屏的 4K 图标

需要印刷、大幅裁切或做壁纸时再选 4K。这个纸船图标的输出尺寸是 4096 × 4096 像素；出草稿时用 1K 更快，一般也够用。

![在 Floatboat 中用 Nano Banana 3 以 4K 生成的蓝白折纸小船极简图标，本页展示的是缩小后的预览](/blog/images/nano-banana-3/icon-4k-preview.webp)

## Nano Banana 3 在 Floatboat 里怎么搭配其他模型

- **带字的图、商品图和改图**：优先用「Nano Banana 3 生图」Combo，海报、菜单、封面缩略图、横幅这类对文字准确度要求高的图最能体现它的优势。
- **先想清楚画什么**：用模型选择器里的对话模型（例如 [Gemini 3.8 Flash](/zh/blog/gemini-3-8-flash)）先写好需求、文案和画面清单，再在同一个对话里把最终描述交给 Combo。
- **在几个生图模型之间做选择**：可以参考我们的 [GPT Image 2、Midjourney 与 Nano Banana 2 对比](/zh/blog/gpt-image-2-vs-midjourney-nano-banana-2)，用同一个可复现的任务去比较。Gemini 系列在 Floatboat 中的完整情况见 [Gemini 模型页](/zh/models/gemini)。

每张图都带有 Google 的 SynthID 水印和 C2PA 内容凭证，Google 的 SynthID Detector 等工具可以识别。用于商业发布前，请先确认目标平台对 AI 生成内容的规定。
