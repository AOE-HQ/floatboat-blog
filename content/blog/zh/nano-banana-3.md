---
title: "Nano Banana 3 功能逐项拆解：图层、透明背景、可编辑 SVG 和 8K，出图开始变成素材文件"
seoTitle: "Nano Banana 3 功能拆解：图层、透明背景、SVG、8K 与 Floatboat 用法"
seoDescription: "逐项拆解 Nano Banana 3 的图层拆分、透明背景、分层 SVG、hex 改色、8K、多图一致性与图中文字，附社区实测与短板，并说明每项在 Floatboat 内置 Combo 里能怎么用。"
description: "Google 12 月 8 日发布的 Nano Banana 3 把抠图、分层、改字、换色这些下游步骤搬进了模型。本文逐项讲清每个功能能做什么、社区做出了什么、哪里会翻车，并在每一节补上在 Floatboat 里怎么用：哪些 Combo 已经能做，哪些暂未开放。"
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-zh.webp"
locale: "zh"
draft: false
---

**直接回答：** Nano Banana 3（API 名 `gemini-nano-banana-3`）是 Google DeepMind 在 2026 年 12 月 8 日发布的图像生成和编辑模型，发布即 GA，[模型卡](https://deepmind.google/models/model-cards/nano-banana-3/)说它由 Gemini 3.6 Flash 改造而来。这一代最大的变化在交付物上：据 [AI Studio 更新日志](https://aistudio.google.com/docs/changelog)，它能直接给出带 alpha 通道的 PNG，能把一张图拆成 3 到 6 个全画布图层，能把单个物体抠出来，能输出文字仍可编辑的分层 SVG，还能把已有图片直接放大到 8K。Gemini API 只开放付费档，没有免费额度（[定价页](https://ai.google.dev/gemini-api/docs/pricing)）。

在 Floatboat 桌面端，它已经通过内置 Combo [**Nano Banana 3**](https://floatboat.ai/zh/combostore/nano-banana-3-image-generation-33hH2J) 接入，支持文生图、改图和多图合成，最高 4K；图层、透明背景、SVG 和 8K 暂未在 Combo 中开放。下面每一节在讲完功能后，都补了一段「在 Floatboat 里」怎么用。

谁该用它：做电商和广告素材、要透明底和品牌色的人；做游戏和动画、要拆件和多视图的人；做信息图、漫画、要求图里文字靠得住的人。如果你只要一张最写实的人像，第三方盲测里 OpenAI 的 GPT Image 系列目前仍然排在它前面（[LMArena](https://arena.ai/leaderboard/image/image-edit/single-image)、[Artificial Analysis](https://artificialanalysis.ai/image/leaderboard/text-to-image)）。

| 问题 | 简答 |
| --- | --- |
| 新在哪 | 原生 RGBA、3–6 层拆分、物体分割、分层 SVG、硬蒙版编辑、直接放大到 8K、分割/深度/法线图 |
| 适合谁 | 电商与品牌素材、游戏和动画拆件、信息图与漫画、需要多轮精确修改的设计稿 |
| 在哪用 | Gemini app、Google 搜索 AI Mode、Gemini Notebook、Flow、AI Studio 与 Gemini API 付费档、Vertex（仅 global 端点） |
| 在 Floatboat 里 | 内置 Combo：文生图、改图、2–10 张图合成，1K/2K/4K，一次 1–4 张；图层、透明背景、SVG、8K 暂未开放 |
| 短板 | 写实人像有争议，小字和长段落仍会糊，被遮挡区域是推测出来的 |

![Google 官方博客的 Nano Banana 3 发布页截图，标题为 Nano Banana 3 brings precise creative control to your images，下方是一位穿黄色长裙的女性站在挂满彩色布艺的草地上](/blog/images/nano-banana-3/shot-google-blog.webp)

图：[Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)的发布页，标题是「Nano Banana 3 brings precise creative control to your images」。

## 在 Floatboat 里怎么开始

1. 登录 **Floatboat** 桌面端。内置 Combo 会自动安装，不需要去 Combo 商店手动添加。
2. 新建一个对话。内置 Combo 会自动挂到每个新对话上，直接说「帮我画一张……」就可以。
3. 想确保用 Nano Banana 3 出图，点输入框旁的「**生成图片**」；如果列出了多个生图 Combo，勾选 **Nano Banana 3**。输入框里会出现「使用[Nano Banana 3 Combo Skill]执行任务：」，在后面接着写需求即可。
4. 用大白话描述画面。比例、清晰度、张数有要求就写上；不写的话默认 1K、1 张、由模型决定构图。
5. 改图或合成时，把参考图拖进对话（也可以给本地路径或链接），并说明每张图的用途。

生成的图片默认保存在「下载」文件夹，也可以指定别的目录。下文「在 Floatboat 里」各段的示例图，是我们按 Combo 同样支持的比例、清晰度和参考图数量，直接调用 Nano Banana 3 的 API 生成的，不是客户端截图；图片未经修图（对比图是左右拼版，大图在页面上做了缩放）。

| 能力 | Floatboat Combo |
| --- | --- |
| 文生图（含中英文文字） | 支持 |
| 改图 | 支持，1 张参考图 |
| 多图合成 | 支持，2～10 张参考图（JPEG、PNG、WebP，单张不超过 20 MB） |
| 画面比例 | auto、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 |
| 清晰度 | 1K、2K、4K |
| 一次生成 | 1～4 张 |
| 图层拆分、分层 SVG、透明背景、8K | 暂未开放（可在 Google 自家工具和 API 中使用） |

## 一张图变成一组文件

过去用图像模型，拿到手的是一张压平的位图。要抠图、分层、改字、换品牌色，得把它拖进 Photoshop 或 Figma 手工处理，模型的活到出图那一刻就结束了。Nano Banana 3 把这些下游步骤搬进了模型本身，同一个模型 ID 可以按任务交出不同形态的文件。

一次调用（一段提示 + 0 到 14 张参考图），它可以交出七种东西：

| 交付物 | 说明 |
| --- | --- |
| RGBA PNG | 原生透明背景 |
| 3–6 个图层 | 全画布 PNG，补画被挡区域 |
| 物体抠图 | 单个或多个物体，透明底 |
| 分层 SVG | 图像层 + 可编辑 `<text>` |
| 硬蒙版编辑 | 只改白色区域 |
| 直接放大 | 2K / 4K / 8K |
| 稠密感知图 | 分割 / 深度 / 法线，供 Figma、Photoshop、网页、游戏引擎、3D 管线使用 |

[AI Studio 的更新日志](https://aistudio.google.com/docs/changelog)把新增能力列成一张清单：原生 alpha 透明、3 到 6 层的图层拆分、单个或多个物体的分割、像素对齐的实例分割和度量深度与表面法线、直接放大、带 `<text>` 和 `<g>` 分组的分层 SVG、二值蒙版编辑，以及最高 8K 输出和三档思考强度（minimal、默认 medium、high），并支持 Google 网页和图片搜索做 grounding。

![AI Studio 更新日志中 Gemini Nano Banana 3 正式发布的条目，列出原生 alpha 透明、图层拆分、物体分割、稠密视觉感知、直接放大、分层 SVG、硬蒙版编辑和最高 8K 输出](/blog/images/nano-banana-3/shot-changelog.webp)

图：AI Studio 更新日志里 Nano Banana 3 的条目，写明只开放付费档。

[发布帖](https://x.com/GoogleDeepMind/status/2130347348953845824)的 33 秒演示视频，展示的也正是点选隔离、拆图层和透明背景这三件事。下面按功能逐项讲：每项能做什么、X 上有人做出了什么、哪里会翻车，以及在 Floatboat 里怎么用。

### 在 Floatboat 里：Combo 目前交付的是单张图片

七种交付物里，Floatboat 的 Combo 目前给的是最基础的一种：压平的单张图片。透明 PNG、图层、物体抠图、分层 SVG 和 8K 还没有开放；硬蒙版编辑不支持上传蒙版，但可以用文字说清楚只改哪里（见下文「点选或用提示词隔离物体」）；放大最高到 4K，没有单独的放大模式。

它的优势在于整条流程都在一个对话里：可以先让对话里的模型帮你写文案和镜头清单，把定稿的提示词交给 Combo 出图，再让 agent 帮你重命名、归档或写配文。

## 图层拆分：3 到 6 层，被挡住的地方会补画

给它一张平面图，它在一次调用里返回 3 到 6 张和原图同尺寸的 PNG：一张背景板，加上几张前景层，每层都和原图对齐，背景板上原本被前景挡住的部分会被补画出来。这正是设计师最常做、也最烦的活。电商主图换背景、海报换主视觉、给动效师拆层，原来要一个人抠半小时。

[官方模型卡](https://deepmind.google/models/model-cards/nano-banana-3/)里，这一项拿到了全表最高分：Layer Decomposition 的人评 Elo 是 1109，对手 GPT-Image-2.5 Sunburst 是 997，Nano Banana 2.1 没有这个能力。社区里做得最具体的是 [@Rickhuanglp](https://x.com/Rickhuanglp/status/2130505203246059977) 在 AI Studio 里的测试：一张设计海报拆成 3 个对齐图层，背景自动补全，主体层的 alpha 覆盖率 93.7%，文字层 97.5%（作者自报）。

![@Rickhuanglp 的图层拆分测试截图：左侧是一张 NORDIC POUR 平面海报，右侧拆成三层，分别是补全后的背景、透明底的陶土咖啡壶主体和透明底的标题文字](/blog/images/nano-banana-3/x-rickhuanglp-layers.webp)

图：@Rickhuanglp 把一张海报拆成背景、主体和文字三层的测试截图。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

两点要先想清楚。第一，补出来的背景是模型猜的。HN 上 rafram 对官方「补全被遮挡内容」的说法[回了一句](https://news.ycombinator.com/item?id=50811146)：它并不知道后面有什么，只是在猜最可能有什么。拿来做商品图没问题，拿来做证据、做文物修复就要小心。第二，图层按层计费，层数一多，成本会明显超过单张出图（[Vertex 文档](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3)）。

### 在 Floatboat 里：拆层要等 Combo 开放

Combo 暂时只返回单张压平的图片，还不能拆层。需要分层文件时，目前要用 Google AI Studio、Gemini API 或 Flow。在 Floatboat 里可以先把海报的画面和文字改到定稿，再拿成品去拆层；如果只是需要一个单独的主体，也可以直接让 Combo 把主体画在纯色背景上，后期处理更省事。

## 原生透明背景：不再画假棋盘格

上一代模型被要求「透明背景」时，常常老老实实画一张灰白棋盘格，看着像透明，导出来是实心像素。[Promptslove 的评测](https://promptslove.com/blog/nano-banana-3-review/)把这个差别放在开头：Nano Banana 3 给的是真 alpha，2.1 给的是画出来的棋盘格。官方模型卡的 Transparency 一项，NB3 是 0.93，2.1 是 0.429，GPT-Image-2.5 Sunburst 是 0.922，基本与 OpenAI 打平。

[@kimmonismus](https://x.com/kimmonismus/status/2130349067033301424) 在提前体验期发了 11 项测试，其中两项就是透明：一个咖啡罐放到深色和浅色底上边缘都干净，大理石台面上的阴影也对；一只逆光的金毛幼犬一键去掉背景，毛发边缘没有绿边，被草挡住的爪子也补了出来，只是尾巴尖还留着三根草叶。

![@kimmonismus 的去背景测试：左边是坐在逆光草地上的金毛幼犬原图，右边是去掉背景后的透明底输出，毛发边缘干净，尾巴尖残留几根草叶](/blog/images/nano-banana-3/x-kimmonismus-puppy-cutout.webp)

图：@kimmonismus 的去背景测试，左为原图，右为透明底输出。作者注明这是 Google 邀请的提前体验。（[原帖](https://x.com/kimmonismus/status/2130349355316166970)）

做图标和游戏素材也直接受益。@Rickhuanglp 一次生成了 2048×2048 的 RGBA 悬浮艇图标，拿去就能叠在任何背景上。

![@Rickhuanglp 生成的 2048×2048 RGBA 悬浮艇图标，左半边显示在透明棋盘格上，右半边叠在深蓝色游戏画布上，边缘的青色光晕保留](/blog/images/nano-banana-3/x-rickhuanglp-transparent-icon.webp)

图：2048×2048 的 RGBA 悬浮艇图标。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

### 在 Floatboat 里：先出纯色底，再去底

Combo 暂时不输出带透明通道的图片。做图标、贴纸或游戏素材时，可以在需求里写明「纯白背景」或「纯色背景、主体完整、不要投影」，出图后再用设计工具去底。注意：如果图里出现了灰白棋盘格，那是画出来的，不是真透明。

## 点选或用提示词隔离物体

这项能力在不同入口长得不一样。[Gemini app](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) 里是点选：点中图里的一个东西，只改它。[Flow](https://x.com/FlowbyGoogle/status/2130357266599797197) 里有交互式图像编辑器，点任意物体可以移动、改色或单独抽出来，换镜头时不用重写提示词。API 里则分成两种：物体分割把一个或多个物体抠成透明 PNG；硬蒙版编辑接收一张黑白 PNG，只改白色区域，其余像素保持不变。

社区里最能说明问题的是「镜子」测试。@kimmonismus 让裁缝对着镜子举一块写着「OPEN 09:00」的牌子，一次编辑改成「CLOSED」，围裙换成森林绿，镜子里的字也正确地左右反转了。同一组测试里，棋盘两边各坐一人，只把右边的折纸鹤变成青苹果、只把左边的芥末黄开衫变成炭灰，两处互不串改。

![@kimmonismus 的镜子编辑测试：左图裁缝系着橙色围裙，镜中牌子写着 OPEN 09:00；右图围裙变成森林绿，镜中牌子变成左右反转的 CLOSED](/blog/images/nano-banana-3/x-kimmonismus-mirror-edit.webp)

图：改牌子文字和围裙颜色，镜中的倒影跟着变。（[原帖](https://x.com/kimmonismus/status/2130349277608304640)）

还有一种更省事的写法：直接在图上用红圈、箭头和手写字标出改动，提示词只写一句「Apply the edits written on this image.」Promptslove 用这个方法一次写了 8 条修改，模型全部执行并擦掉了标记。

官方自己承认的问题也在这里：涂鸦和蒙版编辑有时只执行一部分指令，会留下墨迹；编辑时偶尔保留输入图的姿态，不肯动；左右偶尔会混淆。

![DeepMind 模型卡 Intended Usage and Limitations 一节的截图，列出小字渲染差、角色一致性不总是完美、蒙版和涂鸦编辑部分执行、姿态粘连和左右混淆等限制](/blog/images/nano-banana-3/shot-modelcard-limits.webp)

图：DeepMind 模型卡列出的已知限制。

### 在 Floatboat 里：用一句话圈定改动范围

Combo 没有点选，也不能上传蒙版，但改图时把「改什么」和「保留什么」都写清楚，效果可以很接近。我们生成了一张精华产品图，再把它作为参考图，只说了一句：只把瓶盖和滴管胶头改成墨绿色 **#1F6F5C**，其余保持完全不变。

![左边是原图：琥珀色玻璃滴管瓶，黑色瓶盖，白色标签写着 LUMEN 和 Vitamin C Brightening Serum，旁边是切开的血橙；右边是改图后的版本，只有瓶盖和胶头变成墨绿色，标签、血橙、台面和光线都没有变化](/blog/images/nano-banana-3/serum-recolor-before-after.webp)

逐像素对比两张图，把 RGB 三通道差值之和超过 60 的像素算作「明显变化」，整张图只有 **0.34%** 的像素明显变化，全部集中在瓶盖和滴管范围内。标签上的小字、血橙的果肉纹理、石面的光影都和原图一致。改动多的时候，也可以试试上面的标注写法：在图上圈出要改的地方，把这张图拖进对话，再说「按图上的标注修改」。

## 按 hex 改色，按字体名换字

[官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)说可以用 hex 色值改颜色、用字体名换字体。对做品牌的人，这比「换成高级一点的蓝」靠谱得多。

@kimmonismus 的手表测试写法可以直接抄：「Swap the brass case for slate titanium (#6E7A85); Move the hands from 10:10 to 04:20」，表壳换了色，镜面反光也保留了；不过从下面的截图看，指针并没有从 10:10 调到 04:20。@Rickhuanglp 在单轮里同时做了 #FF4D00 改色和 Playfair Display 换字体，背景几乎没动，平均像素差 1.60/255（作者自报）。

![@Rickhuanglp 的单轮精确编辑：HOVERCRAFT BAY 海报中的黄色气垫船改成 #FF4D00 橙色，标题从几何无衬线体换成 Playfair Display 衬线体，港口小镇、码头、灯塔和天空保持不变](/blog/images/nano-banana-3/x-rickhuanglp-hex-font.webp)

图：单轮内改成 #FF4D00 并换成 Playfair Display。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

![@kimmonismus 的手表测试：木桌上一只黄铜表壳的手表、放大镜和玻璃杯，编辑后表壳变成石板灰钛色，指针位置和其余物品、光影都没有变化](/blog/images/nano-banana-3/x-kimmonismus-watch-hex.webp)

图：表壳改成 #6E7A85；提示词同时要求调整指针，但这组截图里指针位置没有变。（[原帖](https://x.com/kimmonismus/status/2130349132070125705)）

但别把 hex 当成精确取色。Promptslove 要求 #FF5A1F，实测出来是 #FF5821，肉眼看不出，印刷和品牌规范却会在意。官方模型卡也没回避：Color Control 一项 NB3 是 1033，GPT-Image-2.5 Sunburst 是 1146，Google 自己的表里这一项输了；Font Control 1034 对 1045，也略输。稳妥的做法是出图后用取色器核一遍，关键色在后期统一校正。

### 在 Floatboat 里：色值和字体名直接写进需求

在 Floatboat 里改色、换字体不需要额外设置，把 hex 色值和字体名原样写进改图需求就行，比如「标题换成 Playfair Display，按钮改成 #FF4D00，其他不动」。上一节的瓶盖就是按 #1F6F5C 改的。交付品牌物料前，用取色器核对一下关键色。

## 分层 SVG：图里的字还是字

这是这一代最像「文件格式」的功能。它输出 `image/svg+xml`，里面是图像层和用 `<text>`、`<g>` 分组的文字，同时附带一张压平的 PNG 预览。要注意 SVG 里的图像层仍然是位图，它不是把插画矢量化，而是把一张图拆成可编辑的容器，文字部分能在任何 SVG 编辑器里直接改。

目前只在 API 和 Flow 里能用。[@GoogleDeepMind 的演示](https://x.com/GoogleDeepMind/status/2130701692882534741)里，字能原地改，贴在曲面上的标签会跟着曲面走，移动物体时光影也会变。模型卡里 Layered SVG 的人评 Elo 是 1093，GPT-Image-2.5 Sunburst 是 994。

![@GoogleDeepMind 分层 SVG 演示视频封面：蓝色房间里一把蓝色绒面单人椅和一盏橙色灯罩的落地弧形灯，灯周围有选框](/blog/images/nano-banana-3/x-googledeepmind-svg.webp)

图：@GoogleDeepMind 的分层 SVG 演示视频封面。（[原帖](https://x.com/GoogleDeepMind/status/2130701692882534741)）

做多语言广告图的人会最先用上：同一张海报换一种语言，只改 `<text>` 节点，画面一个像素都不用重算。OpenAI 的 [GPT Image 2.6](https://openai.com/index/introducing-images-2-6/) 也支持 SVG 导出，两家的 SVG 目前还没有公开的同题对比。

### 在 Floatboat 里：多语言版本先用改图翻译

Combo 暂不输出 SVG。要出多语言版本，可以把成品图当参考图，让它翻译图里的文字、保持其他不变。我们把下文「图表和图中文字」里那张中文信息图作为参考图交给 Nano Banana 3，只说了一句：把图里所有中文翻译成自然的英文，版式、配色、插画都不变。

![同一张信息图翻译成英文后的版本：标题 6 STEPS TO POUR-OVER COFFEE，Grind Beans、Rinse & Pre-warm、Bloom、First Pour、Second Pour、Finish 六个步骤，插画与布局和中文版完全一致](/blog/images/nano-banana-3/infographic-en.webp)

卡片位置、插画、配色、数字都没动，只有语言变了，「闷蒸」还被译成了咖啡师常用的「Bloom」。和 SVG 不同，这是整张重新生成，交付前要逐字核对。

## 8K 和直接放大

据 [Vertex 文档](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3)，分辨率有 1K（默认）、2K、4K 和 8K（约 6700 万像素）四档，也可以自定义宽高，范围约 512×512 到 2048×2048，画幅比例从 1:8 到 8:1。另一个新能力是直接放大：把已有的图放大到 2K、4K 或 8K，构图保持不变。

8K 的单张成本远高于 1K（[定价页](https://ai.google.dev/gemini-api/docs/pricing)）。Promptslove 通过 OpenRouter 实测，2K 一张约 10.6 秒，8K 约 29 秒。所以合理的流程是用 1K 或 2K 反复试，定稿后再放大，别一上来就开 8K。

### 在 Floatboat 里：最高 4K，先小后大

Combo 支持 1K、2K、4K，不写就是 1K。同样建议先用 1K 试构图，定稿后在需求里写「4K」再出一张。4K 下 16:9 的图是 5440 × 3060 像素，比如这只悬停取食的蜂鸟：

![Nano Banana 3 以 4K 生成的蜂鸟微距照片：一只红喉蜂鸟悬停在紫色鼠尾草花前，翅膀轻微运动模糊，背景是柔和的绿色虚化](/blog/images/nano-banana-3/hummingbird-4k.webp)

再从原图按 100% 裁出鸟头部分：

![4K 原图按原始像素裁切的蜂鸟头部特写：喉部红宝石色羽毛一片片清晰分明，眼睛里有高光反射，头顶绿色羽毛呈现金属光泽](/blog/images/nano-banana-3/hummingbird-4k-crop.webp)

喉部一片片的羽毛、眼睛里的反光、头顶的金属光泽，放大到原始像素依然清楚，够做印刷物或大屏壁纸。8K 和「直接放大」模式暂未在 Combo 中开放。

## 多图编辑与角色一致性

[Vertex 文档](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3)建议最多给 14 张参考图。官方模型卡里，Character Consistency 1053 对 Nano Banana 2.1 的 960 和 GPT-Image-2.5 Sunburst 的 1016，Product Consistency 1053 对 979 和 1003。第三方的 [LMArena 多图编辑榜](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/image_edit/latest)上它排第 2，得分 1498，在其中的 3D 子类[排第 1](https://arena.ai/leaderboard/image/image-edit/single-image/models/gemini-nano-banana-3-jjha)。

@kimmonismus 把同一位植物学家从温室挪到东京下雨的电车站，眉毛上的一道缺口两张图里都在。这种稳定性对做系列广告、绘本和漫画很关键。API 侧还提供有状态的 Interactions API，多轮修改时不必每次重传全部上下文。

一致性也有反面。[r/GeminiAI 上的热帖](https://www.reddit.com/r/GeminiAI/comments/1yg8o4d/image_generation_sucks_now/)抱怨它对参考图「贴得太死」，想改姿势改不动，这和模型卡承认的「姿态粘连」是同一个现象。模型卡同样写明角色一致性并不总是完美。

### 在 Floatboat 里：最多 10 张参考图

Combo 一次最多接受 10 张参考图。我们用同一张精华产品图做参考，让 Nano Banana 3 分别生成了浴室台面、户外手持和白底主图三个场景：

![同一瓶 LUMEN 精华在三个场景中：上方是清晨浴室大理石台面、旁边有白毛巾和尤加利叶；左下是女性手在棕榈叶背景前握着瓶子；右下是纯白背景的电商主图。三张图里瓶型、颜色和标签文字完全一致](/blog/images/nano-banana-3/serum-three-scenes.webp)

三张图分别是 16:9、4:5 和 1:1，但瓶身弧度、琥珀色玻璃和标签上的三行字（LUMEN、Vitamin C Brightening Serum、30 ml / 1.0 fl oz）完全一致。再把一张角色设定图和这张产品图一起交给模型，让少年快递员把精华送到顾客门口：

![合成后的广告画面：少年快递员站在洒满午后阳光的木门前，双手捧着打开的牛皮纸快递盒，盒子里立着 LUMEN 精华瓶，旁边放着一片血橙](/blog/images/nano-banana-3/merge-courier-serum.webp)

人物来自插画，商品来自写实风格的产品图，合成后光线和透视融为同一个画面；瓶身上的 LUMEN 仍然清晰，帽子和挎包也和设定图一致。

## 图表和图中文字

模型卡里两项自动评分：Text Rendering 0.716（2.1 是 0.592，GPT-Image-2.5 Sunburst 是 0.652），World Knowledge 0.776（0.600 和 0.738）。LMArena 单图编辑的文字渲染子类，它排第 3。

@kimmonismus 做了两个德语测试：一张固定 hex 配色的瑞士音乐节海报，一张喷气发动机剖面图，五个部件标签从英语翻成德语，图没动。HN 上 scottlamb 让它画「拉链式并线」的交通示意图，[说这次终于画对了](https://news.ycombinator.com/item?id=50811205)，之前的模型画得像车祸现场。

![@kimmonismus 的剖面图翻译测试：左边是英文标注的涡扇发动机剖面图 HOW A TURBOFAN JET ENGINE WORKS，右边是德文版 SO FUNKTIONIERT EIN TURBOFAN-TRIEBWERK，五个部件标签都译成德语，图形不变](/blog/images/nano-banana-3/x-kimmonismus-german-cutaway.webp)

图：发动机剖面图的五个标签从英语翻成德语。（[原帖](https://x.com/kimmonismus/status/2130349251280654457)）

文字仍是它的弱项之一。官方说小字、长段落和整页文字渲染较差，1K 下常常模糊。Promptslove 遇到过屏幕里的小字变成乱码，以及凭空加上真实品牌的 logo。做电商详情页时，大标题可以交给它，参数表最好还是后期排版。

### 在 Floatboat 里：中文信息图一次出对

中文笔画多，是图像模型最容易写错的文字之一。我们让 Nano Banana 3 出一张 3:4 的手冲咖啡信息图，把每一步的名称、说明、克数和时间都写进了需求：

> 提示词要点：标题「手冲咖啡的 6 个步骤」加一行副标题；2×3 共 6 张卡片，每张有扁平插画、步骤编号、步骤名和一句说明；底部一行写水温 92°C、粉水比 1:16.7；米白底，咖啡棕配深绿。

![Nano Banana 3 生成的中文手冲咖啡信息图：标题「手冲咖啡的 6 个步骤」，6 张卡片分别是磨豆、温杯润纸、闷蒸、第一段注水、第二段注水、完成，每张都有插画，多数标有克数或时间，底部写着水温 92 °C 和粉水比 1:16.7](/blog/images/nano-banana-3/infographic-zh.webp)

90 个汉字，加上 18 g、36 g、150 g、300 g、30 秒、2 分 30 秒、1:16.7 这些数字，第一次生成全部正确。和上面说的短板一致，要让人读的字最好都写进需求，并给足字号；参数密集的图交付前逐行核对。

## 社区玩出来的四种用法

**分割、深度和法线图。** 官方把「可提示的稠密视觉感知」列为正式能力：输出与原图逐像素对齐的实例分割、度量深度和表面法线图。[@dotey](https://x.com/dotey/status/2130438265517830420) 演示了做法：先约定颜色规则，比如「每颗玉米粒涂一种不同的纯色，其余涂黑」，或者「朝左的面涂粉红、朝上的涂浅绿、正对镜头的涂浅蓝」，再用小程序把颜色换算成轮廓、距离或朝向。以前要单独跑一个分割模型的事，现在一句提示就能出一张可用的掩码。

**四视图转 3D。** [@OdinLovis](https://x.com/OdinLovis/status/2130424945025106326) 先用 NB3 生成角色的前、左、后、右四个视图，再交给 Tripo 3.5 的多视图模式生成 3D 模型，全程只用 fal 的一个 API key。@Rickhuanglp 也在一次追问里把一个图标展开成四张正交视图。

![@Rickhuanglp 把黄蓝配色的悬浮艇图标展开成四张正交视图：FRONT VIEW、SIDE VIEW、BACK VIEW 和 TOP VIEW](/blog/images/nano-banana-3/x-rickhuanglp-four-views.webp)

图：同一个图标展开成四张正交视图。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

**Live2D 和 DragonBones 动画。** 这是中文圈传播最广的玩法。[@Gorden_Sun](https://x.com/Gorden_Sun/status/2130555232119849156) 的提示词是：「先使用Nano Banana 3生成一张原神女骑士角色”琴”的立绘图，然后根据这张图，再使用Nano Banana 3生成她的dragonbones龙骨图，透明底。然后再在web网页里做一个简单的游戏demo，制作这个角色的一些动作」。结果是一个有 15 根骨骼、13 个插槽的[网页 demo](https://gordensun.github.io/DragonBonesAnimateDemo/)，能做待机、奔跑、跳跃和三连击。作者自己也说，这只是一句话 demo，离做成游戏还差很多。示例用的是现成游戏角色，商用要换成自己的原创角色。[@op7418](https://x.com/op7418/status/2130870306009227733) 用 Neon、NB3 和 Seedaudio 1.5 做了 Live2D 式的对话动画，表情和动作跟着音频走，他说以前这一步要花钱请画师拆件。

![@op7418 的 Live2D 式对话动画视频封面：中式庭院前站着一位白衣长发古风男子和一位手持团扇的双髻少女，下方是对话框](/blog/images/nano-banana-3/x-op7418-live2d.webp)

图：@op7418 的 Live2D 式对话动画视频封面。（[原帖](https://x.com/op7418/status/2130870306009227733)）

![@Gorden_Sun 的演示截图：左侧是 agent 对话里的中文提示词和执行步骤，右侧是网页里带骨骼动画的金发女骑士角色和动作按钮](/blog/images/nano-banana-3/x-gorden-sun-dragonbones.webp)

图：@Gorden_Sun 的演示，左侧是提示词，右侧是网页里的角色动画。（[原帖](https://x.com/Gorden_Sun/status/2130555232119849156)）

**笔记变漫画。** Gemini Notebook [新增了漫画功能](https://x.com/Gemini_Notebook/status/2130352308068524537)，把笔记画成多格漫画，可以改风格、语言、格式和长度，先向 Pro 和 Ultra 用户开放。Google Labs 的 [Josh Woodward](https://x.com/joshwoodward/status/2130411009047490569) 用它把一场两千多年前的斯多葛学派争论画成 5 格漫画，人物前后一致，图里的受力示意图也读得懂。

![Gemini Notebook 生成的 5 格漫画：古雅典画廊柱廊下，一位年轻学生和一位斯多葛哲学家讨论命运与自由意志，中间一格用圆柱和圆锥受同样推力后滚动方向不同来示意](/blog/images/nano-banana-3/x-joshwoodward-notebook-comic.webp)

图：Gemini Notebook 生成的 5 格漫画。（[原帖](https://x.com/joshwoodward/status/2130411009047490569)）

### 在 Floatboat 里：多视图和漫画可以直接做

四种玩法里，多视图和漫画都在 Combo 支持的范围内（文生图加参考图改图）。我们先让 Nano Banana 3 画了一张原创角色的四视图设定图：

![原创动画角色设定图：一位戴橙色针织帽、穿橄榄绿工装夹克和卡其色长裤的少年快递员，从左到右是正面、3/4 侧面、侧面、背面四个视图，下方分别标注文字，斜挎的棕色邮差包上有白色纸船图案](/blog/images/nano-banana-3/character-sheet.webp)

再用这张设定图做参考，把四格台词写进需求，出了一页漫画：

> 提示词要点：用参考图里的快递员；第 1 格雨中骑车，「最后一单！」；第 2 格按门铃，「您好，快递～」；第 3 格老奶奶递伞，「雨大，拿着吧。」；第 4 格撑伞离开、回头挥手，「谢谢奶奶！」

![用同一个角色画的四格漫画：雨夜少年骑车送快递说「最后一单！」，按门铃说「您好，快递～」，白发老奶奶递来蓝色雨伞说「雨大，拿着吧。」，少年推着自行车撑伞离开、笑着说「谢谢奶奶！」，老奶奶在门口挥手](/blog/images/nano-banana-3/comic-zh.webp)

针织帽、夹克、邮差包在每一格里都没走样，台词也都写对了；第 2 格门边的小门牌仍然看不清，和前面说的小字短板一致。分割、深度、法线这类色块图，可以照 @dotey 的颜色规则写进改图需求试试，但 Combo 没有专门的感知图输出；Live2D 和龙骨拆件依赖透明底素材，要等透明背景开放。

## 在哪能用

据 [Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)，普通用户可以在 Gemini app、Google 搜索的 AI Mode 和 Lens 的创作功能、Gemini Notebook 里用；AI Pro 和 Ultra 订阅者还能在 Google Pics、Docs、Slides 和 Drive 里用；Flow 对 Pro 和 Ultra 开放额外工具；Adobe、Figma Weave、Comfy 和 Unreal Engine 的集成在陆续上线。[Gemini app](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) 限 18 岁以上，额度按订阅不同，一次最多出 4 张，Pro 和 Ultra 是 10 张。[搜索里的创作功能](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/)要求登录、年满 18 岁，并且身处 AI Mode 支持的地区和语言。企业用户走 [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3)。

几个容易漏看的点：

- 图层拆分和分层 SVG 按图层数计费，每层按自己的分辨率档收费，层数越多越贵。
- 旧的 Nano Banana（`gemini-2.5-flash-image`）已被标为弃用，2027 年 3 月 15 日关停；2.1 仍可用，没有公布关停日期。
- 每张生成或编辑的图都带不可见的 SynthID 水印和 C2PA 内容凭证。

开发者在 Vertex 上要注意这些限制（[Vertex 文档](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3)）：

- 只在 global 端点提供，发布时不支持数据驻留和客户管理加密密钥（CMEK）。对数据出境有要求的团队，这一条可能直接卡住。
- 设置 temperature、topP、topK、seed、logprobs 会返回 HTTP 400 INVALID_ARGUMENT。从旧代码迁移时，记得把这些参数删掉。
- 不支持函数调用、结构化输出、代码执行、URL context 和调优。
- `thinkingConfig.includeThoughts` 默认是 false。

![Google Cloud 文档 Gemini Nano Banana 3 页面截图，列出 token 上限、分辨率与画幅比例、仅 global 端点、不支持数据驻留和 CMEK，以及采样参数会返回 400 错误等规格](/blog/images/nano-banana-3/shot-vertex-specs.webp)

图：Vertex 文档列出的分辨率、端点和采样参数限制。

### 在 Floatboat 里：装好就能用

在 Floatboat 里用不需要自己写 API 请求，也不用管端点和采样参数：登录桌面端后 Combo 会自动安装，在对话里描述需求就行，具体步骤见开头「在 Floatboat 里怎么开始」。按 Google 的说明，Nano Banana 3 生成的图都带有 SynthID 隐形水印，商用发布前请先确认目标平台对 AI 生成内容的规定。

## 榜单和口碑：官方自报和第三方分开看

**官方自报。** 模型卡里的数字来自 Google 内部评测集，并排人评 Elo 加单边自动评分。对手只选了 Nano Banana 2.1 和 GPT-Image-2.5 Sunburst，没有 11 月 4 日已经发布的 GPT Image 2.6。在这张自己出题的表里，NB3 仍然输了两项：Color Control（1033 对 1146）和 Stylization（1040，比 2.1 的 1098 还低）。

![DeepMind 模型卡 Capabilities: Editing 表格截图，对比 Nano Banana 3、Nano Banana 2.1 和 GPT-Image-2.5 Sunburst 在角色一致性、蒙版编辑、图层拆分、产品一致性和风格化上的得分](/blog/images/nano-banana-3/shot-modelcard-editing.webp)

图：模型卡里编辑类的评测结果。

**第三方榜单。** [LMArena 的单图编辑榜](https://arena.ai/leaderboard/image/image-edit/single-image)上，NB3 发布当天排第 4，1480 ±10 分，3,471 票；前三名都是 OpenAI：GPT-Image-2.5 Sunburst 1518、2.5 Flare 1485、2.6 Sunburst（Medium）1481。Nano Banana 2.1 排第 12，1416 分。子类里它的 3D 排第 2、文字渲染第 3，写实照片第 5，人像只排第 7。多图编辑榜排第 2，文生图榜排第 7（[@arena](https://x.com/arena/status/2130431738749055058)）。[Artificial Analysis 的文生图榜](https://artificialanalysis.ai/image/leaderboard/text-to-image)上，它排第 4，1212 ±14，排名区间 3 到 7，5,035 个样本；第 1 名是 GPT Image 2.6 Sunburst（max）1266，FLUX 3.1 Image（Fast）第 8，1186，Nano Banana 2.1 第 11，1171。票数还少，分数会漂。

![Artificial Analysis 文生图榜 AA-Image-T2I v2.1 截图，GPT Image 2.6 Sunburst (max) 排第 1，Nano Banana 3 以 1212 分排第 4](/blog/images/nano-banana-3/shot-aa-t2i.webp)

图：Artificial Analysis 文生图榜，NB3 排第 4。

这两个榜都是让人对两张平面图投票。图层、透明通道、分层 SVG 这些 NB3 最强的能力，在投票里根本看不到。所以榜单告诉你的是「单张图好不好看」，不告诉你「交付物好不好用」。

[Hacker News 的发布讨论串](https://news.ycombinator.com/item?id=50810966)拿到了 1,297 分。其中[一个用户](https://news.ycombinator.com/item?id=50812110)做了 NB3 对 2.1 的盲投网页，几千票下来 NB3 胜率约 60%；他也指出两代都有同样的毛病，让画「抛三个橙子的凤头鹦鹉」，两个模型都画了 4 个。[TechRadar](https://www.techradar.com/ai-platforms-assistants/nano-banana-3-is-atrocious-googles-new-ai-image-generator-is-getting-a-kicking-on-reddit-so-i-tested-it-against-chatgpt-images-to-see-if-it-really-is-that-bad) 用三个提示词对比 ChatGPT，NB3 赢了两局，作者也承认三组不够下结论，而且没测人脸编辑。

**争议集中在人脸。** r/GeminiAI 的热帖「Image generation sucks now」说脸被画得更年轻、更像娃娃，对参考图贴得太死，刷新多少次结果都几乎一样；有跟帖说在 Flow 里并排出四张，2.1 四张各不相同，NB3 的四张几乎是同一张。HN 上也是两种声音：[minimaxir](https://news.ycombinator.com/item?id=50811960) 在他的老测试集上觉得 NB3 明显更写实，没有 AI 塑料感；[pupppet](https://news.ycombinator.com/item?id=50814428) 则说它看起来比 Gemini 3 Pro 假得多。[@DavidRunsAds](https://x.com/DavidRunsAds/status/2130372434050072600) 拿它和 2.1、GPT Image 2.6、Higgsfield Soul 2.0 做 UGC 人像对比，结论是「nothing game changing」。

![@DavidRunsAds 的四模型人像对比：同一位金发女性的自拍，从左到右分别由 Nano Banana 3、Nano Banana 2.1、GPT Image 2.6 和 Higgsfield Soul 2.0 生成](/blog/images/nano-banana-3/x-davidrunsads-faces.webp)

图：@DavidRunsAds 的对比，从左到右为 Nano Banana 3、Nano Banana 2.1、GPT Image 2.6、Higgsfield Soul 2.0。（[原帖](https://x.com/DavidRunsAds/status/2130372434050072600)）

## 和 GPT Image 2.6、FLUX 3.1、Midjourney V9 怎么选

[GPT Image 2.6](https://openai.com/index/introducing-images-2-6/)（11 月 4 日）分 Flare 和 Sunburst 两档，比 2.5 快 50%，支持 GIF、SVG 导出和标注式编辑，在 LMArena 和 Artificial Analysis 两个榜上都压着 NB3。代价是贵：在 Artificial Analysis 的折算里，它的单价比 NB3 高得多。一张图要打动人，选它。

[FLUX 3.1 Image](https://bfl.ai/blog/flux-3-1)（12 月 3 日）主打速度和价格，1MP 约 3 秒，单价更低，支持掩码、hex、最多 10 张参考图和边界框，权重可以授权部署。要大批量、要私有化，选它。

[Midjourney V9](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version)（12 月 9 日成为默认版本）提示词可以比 V8.2 长 4 倍，文字渲染更可靠，新增 Thinking 模式和 4K 放大器，编辑仍用 V8.2 的编辑模型。要风格和审美，它仍是那条路。

Nano Banana 3 的位置很清楚：出图之后还要进设计工具、游戏引擎或网页的场景，图层、透明、SVG 和精确编辑都在一个便宜的 API 里。竞品各有其中几项，但还没有一家把图层拆分也做进来。

### 在 Floatboat 里：用自己的需求比一比

榜单只能参考，最准的还是拿你自己的需求试。如果「生成图片」里列出了多个生图 Combo，可以用同一段需求分别出图，放在一起看哪个更合用。想看更早一轮的横向对比，可以读我们的 [GPT Image 2、Midjourney 与 Nano Banana 2 对比](/zh/blog/gpt-image-2-vs-midjourney-nano-banana-2)；Floatboat 里完整的 Gemini 模型阵容见 [Gemini 模型页](/zh/models/gemini)。

## 结论：图像模型在变成文件格式

看完这些功能，结论是 Nano Banana 3 押的方向和榜单测的东西不在一个维度。榜单还在比谁的单张图更像照片，Google 把力气花在了「输出能不能直接进下一道工序」上：透明通道让图能叠，图层让图能拆，SVG 让字能改，蒙版让改动有边界，深度和法线让图能进 3D。每一项单看都不惊艳，合起来，模型交付的就从一张图变成了一组素材文件。

这对做内容和电商的人意义很实际。以前一套商品图要经过生图、抠图、排版、改色、出多语言版本好几道手，现在前四道可以压进一次 API 调用，按层付钱。真正的门槛变成了你的下游工具能不能吃进这些文件，以及你愿不愿意为每张图多核一遍颜色、多看一眼小字。

写实人像上它确实没赢，人脸争议也值得认真对待。但如果你的工作是生产素材，而不是在投票里赢一张图，这一代值得马上接进流水线试一试。

*本文正文原载于 Remy 的博客（[原文](https://redreamality.com/cn/blog/nano-banana-3-features/)），Floatboat 团队补充了各节「在 Floatboat 里」的用法和实测图。社区截图版权归各原帖作者所有，均已注明出处。*
