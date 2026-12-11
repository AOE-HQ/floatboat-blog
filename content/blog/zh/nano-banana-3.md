---
title: "Nano Banana 3 上线 Floatboat：改哪里只动哪里，商品和角色换了场景也不走样"
seoTitle: "Nano Banana 3 上线 Floatboat：精准改图、评测对比与使用方法"
seoDescription: "Nano Banana 3 已上线 Floatboat。汇总首批外部评测：改图时未编辑区域几乎不动，商品与角色跨场景一致；附 Floatboat 中的使用步骤、写需求的方法和常见任务的说法。"
description: "Google 12 月 8 日发布的 Nano Banana 3 已上线 Floatboat。首批评测的共识很清楚：一句话出图它不是最惊艳的，但改图最准。本文先讲在 Floatboat 里怎么用，再用评测数据、社区案例和我们自己的测试图，看它强在哪、什么时候该换别的模型。"
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-zh.webp"
locale: "zh"
draft: false
---

Google 在 12 月 8 日发布了 **Nano Banana 3**（`gemini-nano-banana-3`），现在已经可以在 Floatboat 桌面端通过内置 Combo [**Nano Banana 3**](https://floatboat.ai/zh/combostore/nano-banana-3-image-generation-33hH2J) 使用：在对话里说一句话，就能出图、改图、把几张图合成一张。

发布两天，首批评测给出的结论出奇一致。只比「一句提示词出一张图」，它还追不上 OpenAI 的 GPT Image 2.6，[爱范儿](https://finance.sina.com.cn/tech/roll/2026-12-09/doc-inkcnwnu5718953.shtml)的说法是「还没摆脱浓浓的 AI 味」。但只要任务是**改图**，它在多家评测里都明显领先：要它只给一把伞换颜色，[Renoise](https://renoise.ai/blog/nano-banana-3-review) 测得它只动了 1.1% 的像素，GPT Image 2.6 动了 24.5%，上一代 Nano Banana 2.1 动了 34.6%。

| | 结论 |
| --- | --- |
| 最强 | 改图只动要改的地方；商品、角色换场景后仍然认得出 |
| 够用 | 中英文文字（标题、菜单、信息图），4K 细节 |
| 不如对手 | 单张图的审美和质感、文字密集的海报排版；写实人像争议较多 |
| 在 Floatboat 里 | 点输入框旁的「生成图片」，用一句话描述要做什么、保留什么 |

## 在 Floatboat 里怎么用

### 三步开始

1. **登录 Floatboat 桌面端，新建一个对话。** 内置 Combo 会自动安装并挂到每个新对话上，不用去商店添加。
2. **点输入框旁的「生成图片」。** 如果列出了多个生图 Combo，勾选 **Nano Banana 3**。输入框里会出现「使用[Nano Banana 3 Combo Skill]执行任务：」。
3. **在后面接着写需求，发送。** 要改图或合成，就把参考图拖进对话，或给出本地路径、图片链接。

不点「生成图片」、直接说「帮我画一张……」也能出图；点一下是为了确保这次用的是 Nano Banana 3。

### 一句需求写清楚这几件事

Google 在官方的 [Nano Banana 提示词指南](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)里给了几条习惯，放到 Floatboat 里同样适用：

- **改图时说清「保留什么」。** 指南管这叫 keep clause：在需求最后写上「其余保持完全不变」，或者点名要锁定的东西，比如「保留人物姿势、灯光和机位」。这一句是让它只改一处的关键。
- **一次只改一件事。** 先出一张底图，再一轮一轮地改，比一次写十个要求更稳。
- **用精确值代替形容词。** 颜色写 hex（如 #1F6F5C），字体写名字（如 Playfair Display），图里要出现的文字放进引号。
- **给每张参考图分配角色。** 比如「第 1 张是商品，第 2 张是人物，只参考第 2 张的服装」。
- **说明比例、清晰度和张数。** 比如「16:9，4K，出 2 张」；不写就是 1K、1 张、由模型决定构图。

### 常见任务这样说

| 想做什么 | 附上的图 | 可以这样说 |
| --- | --- | --- |
| 带文字的海报或信息图 | 不需要 | 3:4 信息图，标题「手冲咖啡的 6 个步骤」，2×3 六张卡片，每张有插画、步骤名和一句说明，米白底 |
| 只改一处 | 原图 | 只把瓶盖改成墨绿色 #1F6F5C，其余保持完全不变 |
| 换字体或品牌色 | 原图 | 标题换成 Playfair Display，按钮改成 #FF4D00，画面其他部分不动 |
| 翻译图里的文字 | 原图 | 把图里所有中文翻译成自然的英文，版式、配色和插画都不变 |
| 同一商品换场景 | 商品图 | 保持瓶子、标签文字完全一致，放到清晨浴室的大理石台面上，16:9 |
| 人物和商品合成 | 人物图、商品图 | 第 1 张是快递员，第 2 张是精华；让快递员在门口递出装着这瓶精华的快递盒 |
| 角色设定图 | 不需要 | 原创少年快递员角色设定图，正面、3/4 侧面、侧面、背面四个视图，白底，下方标注 |
| 漫画分镜 | 角色设定图 | 用参考图里的角色画四格漫画，每格的画面和台词如下：…… |
| 定稿出大图 | 定稿图 | 保持构图和内容不变，出 4K |

### 出图之后

图片默认保存在「下载」文件夹，也可以在需求里指定目录。想接着改，把那张图拖回对话，说明要改哪里就行。Combo 和对话里的 agent 在同一个[工作空间](/zh/blog/what-is-an-agent-harness)里，你可以先让对话模型写好文案和镜头清单，再交给 Combo 出图，最后让 agent 把一批图按用途重命名、归档。定稿的图还可以交给 [MAGI-2](/zh/blog/magi-2) 当开头画面，做成一段带声音的视频。

| 能力 | Floatboat 中的 Nano Banana 3 |
| --- | --- |
| 文生图（含中英文文字） | 支持 |
| 改图 | 1 张参考图 |
| 多图合成 | 2～10 张参考图（JPEG、PNG、WebP，单张不超过 20 MB） |
| 画面比例 | auto、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 |
| 清晰度 | 1K、2K、4K |
| 一次生成 | 1～4 张 |

下文「我们的测试」里的图片，是我们按上表里的参数直接调用 Nano Banana 3 的 API 生成的，未经修图（对比图是左右拼版，大图在页面上做了缩放）。

## 最强的地方：改哪里只动哪里

以前的图像模型改图，其实是「参考原图重画一张」：你只想换个颜色，背景里的树叶、人物的表情、桌上的杂物都会跟着变。Nano Banana 3 把这件事做对了，多家评测用像素数据证明了这一点：

- [LobeHub](https://lobehub.com/blog/nano-banana-3-vs-gpt-image) 在同一张客厅图上连改三轮（换沙发面料、换落地灯、加一只猫），统计本不该变的区域：Nano Banana 3 三轮下来变化 0.37%、0.39%、0.45%，GPT Image 2.6 是 1.7%、4.4%、8.3%，越改越漂。
- [i10x](https://i10x.ai/news/nano-banana-3-test-edit-drift-transparent-png-speed-cost) 测编辑区域以外的平均色差（0～255），Nano Banana 3 是 0.57，Nano Banana 2.1 是 2.75，Nano Banana Pro 是 1.36。
- [Builder.io](https://www.builder.io/blog/nano-banana-3-vs-gpt-image-2-6) 用 10 个真实任务对比，Nano Banana 3 赢了 8 个，GPT Image 2.6 只赢了活动海报一项；作者的总结是，凡是从真实照片出发的任务，Nano Banana 3 每次都赢。

X 上最直观的例子来自 @kimmonismus：裁缝对着镜子举着「OPEN 09:00」的牌子，一次编辑改成「CLOSED」、围裙换成森林绿，镜子里的字也跟着左右反转，店里其他东西纹丝不动。

![@kimmonismus 的镜子编辑：左图裁缝系着橙色围裙，镜中牌子写着 OPEN 09:00；右图围裙变成森林绿，镜中牌子变成左右反转的 CLOSED，店内陈设不变](/blog/images/nano-banana-3/x-kimmonismus-mirror-edit.webp)

图：@kimmonismus 的镜子编辑测试，作者注明为 Google 邀请的提前体验。（[原帖](https://x.com/kimmonismus/status/2130349277608304640)）

指定 hex 色值和字体名同样管用。@Rickhuanglp 在一轮编辑里把气垫船改成 #FF4D00、把标题换成 Playfair Display，港口、灯塔和天空几乎没动，他自测的平均像素差是 1.60/255。

![@Rickhuanglp 的单轮精确编辑：HOVERCRAFT BAY 海报中的黄色气垫船改成 #FF4D00 橙色，标题从几何无衬线体换成 Playfair Display 衬线体，港口小镇、码头、灯塔和天空保持不变](/blog/images/nano-banana-3/x-rickhuanglp-hex-font.webp)

图：同一轮内改色并换字体。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

### 我们的测试：只换瓶盖颜色

我们先生成一张精华产品图，再把它作为参考图，只说了一句：只把瓶盖和滴管胶头改成墨绿色 #1F6F5C，其余保持完全不变。

![左边是原图：琥珀色玻璃滴管瓶，黑色瓶盖，白色标签写着 LUMEN 和 Vitamin C Brightening Serum，旁边是切开的血橙；右边是改图后的版本，只有瓶盖和胶头变成墨绿色，标签、血橙、台面和光线都没有变化](/blog/images/nano-banana-3/serum-recolor-before-after.webp)

逐像素对比，把 RGB 三通道差值之和超过 60 的像素算作「明显变化」，整张图只有 **0.34%** 的像素变了，全部在瓶盖和滴管范围内，标签小字、血橙果肉和石面光影都和原图一致。

要注意两点。第一，hex 不等于精确取色：[PixTV](https://www.pixtv.ai/blog/nano-banana-3-vs-gpt-image-2-6-vs-seedream-5-5) 要求一支 #0047AB 的哑光钴蓝钢笔，Nano Banana 3 出的颜色偏向带金属感的缎面蓝，这一项 GPT Image 2.6 更准；PixTV 也引用了模型卡的说法，hex 色值是「接近，但不保证」。品牌物料交付前，最好用取色器核一遍。第二，它偶尔会「顺手」多改一点：[StartAI](https://istarry.com.cn/ps/nano-banana-3-six-tests-review/) 连改十轮客厅图，没被要求修改的物品一直很稳，但只让它改杂志封面的字时，它把封面配图也换了。遇到这种情况，把不想变的东西点名写进需求。

## 商品和角色：换了场景也认得出

做电商和品牌素材，最怕同一个商品在每张图里都长得不太一样。[Gaurav Tiwari](https://gauravtiwari.org/nano-banana-3/) 用一个虚构的 KORA 精华做测试，标签上「Niacinamide 10% + Zinc 1%」这样的小字在 6 个场景里都保持一致。

### 我们的测试：一张商品图，三个场景，再加一个人物

用同一张精华产品图做参考，我们让它分别生成浴室台面、户外手持和白底主图：

![同一瓶 LUMEN 精华在三个场景中：上方是清晨浴室大理石台面、旁边有白毛巾和尤加利叶；左下是女性手在棕榈叶背景前握着瓶子；右下是纯白背景的电商主图。三张图里瓶型、颜色和标签文字完全一致](/blog/images/nano-banana-3/serum-three-scenes.webp)

三张图分别是 16:9、4:5 和 1:1，瓶身弧度、琥珀色玻璃和标签文字都没变。接着我们画了一个原创角色的四视图设定图：

![原创动画角色设定图：一位戴橙色针织帽、穿橄榄绿工装夹克和卡其色长裤的少年快递员，从左到右是正面、3/4 侧面、侧面、背面四个视图，下方分别标注文字，斜挎的棕色邮差包上有白色纸船图案](/blog/images/nano-banana-3/character-sheet.webp)

再把设定图和商品图一起交给它，让快递员把精华送到顾客门口：

![合成后的广告画面：少年快递员站在洒满午后阳光的木门前，双手捧着打开的牛皮纸快递盒，盒子里立着 LUMEN 精华瓶，旁边放着一片血橙](/blog/images/nano-banana-3/merge-courier-serum.webp)

人物来自插画，商品来自写实风格的产品图，合成后光线和透视是一个整体，瓶身上的 LUMEN 仍然清楚，帽子和挎包也和设定图一致。最后用设定图做参考，把台词写进需求，出了一页四格漫画：

![用同一个角色画的四格漫画：雨夜少年骑车送快递说「最后一单！」，按门铃说「您好，快递～」，白发老奶奶递来蓝色雨伞说「雨大，拿着吧。」，少年推着自行车撑伞离开、笑着说「谢谢奶奶！」，老奶奶在门口挥手](/blog/images/nano-banana-3/comic-zh.webp)

针织帽、夹克、邮差包在每一格里都没走样，台词也写对了；再改一次，就能把整页台词翻译成英文。多视图在社区里还有更进一步的用法：@Rickhuanglp 在一次追问里把一个图标展开成前、侧、后、顶四张正交视图，有人再把这类视图交给 3D 生成工具建模。

![@Rickhuanglp 把黄蓝配色的悬浮艇图标展开成四张正交视图：FRONT VIEW、SIDE VIEW、BACK VIEW 和 TOP VIEW](/blog/images/nano-banana-3/x-rickhuanglp-four-views.webp)

图：同一个图标展开成四张正交视图。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

角色一致性也不是百分之百。StartAI 用同一个女主角出四张分镜，脸保住了，但手套左右戴反、眉尾伤疤换了位置，关键道具也变了样。做系列内容时，把容易出错的细节（左右手、伤疤位置、配饰）直接写进需求，出图后逐格检查。

## 图里的文字：中文能写对，海报排版还差一截

### 我们的测试：90 个汉字的信息图

中文笔画多，一直是图像模型最容易写错的文字。我们让它出一张 3:4 的手冲咖啡信息图，把每一步的名称、说明、克数和时间都写进需求：

![Nano Banana 3 生成的中文手冲咖啡信息图：标题「手冲咖啡的 6 个步骤」，6 张卡片分别是磨豆、温杯润纸、闷蒸、第一段注水、第二段注水、完成，每张都有插画，多数标有克数或时间，底部写着水温 92 °C 和粉水比 1:16.7](/blog/images/nano-banana-3/infographic-zh.webp)

90 个汉字，加上 18 g、36 g、150 g、300 g、30 秒、2 分 30 秒、1:16.7 这些数字，第一次生成全部正确。接着把这张图作为参考图，只说一句「把图里所有中文翻译成自然的英文，版式、配色和插画都不变」：

![同一张信息图翻译成英文后的版本：标题 6 STEPS TO POUR-OVER COFFEE，Grind Beans、Rinse & Pre-warm、Bloom、First Pour、Second Pour、Finish 六个步骤，插画与布局和中文版完全一致](/blog/images/nano-banana-3/infographic-en.webp)

卡片、插画和数字都在原位，「闷蒸」被译成了咖啡师常用的「Bloom」。做多语言版本的商品图、菜单和社媒图，这一步以前要回到设计师手里。@kimmonismus 也做过同样的事：一张涡扇发动机剖面图，五个部件标签从英语翻成德语，图形没动。

![@kimmonismus 的剖面图翻译测试：左边是英文标注的涡扇发动机剖面图 HOW A TURBOFAN JET ENGINE WORKS，右边是德文版 SO FUNKTIONIERT EIN TURBOFAN-TRIEBWERK，五个部件标签都译成德语，图形不变](/blog/images/nano-banana-3/x-kimmonismus-german-cutaway.webp)

图：剖面图标签从英语翻成德语。（[原帖](https://x.com/kimmonismus/status/2130349251280654457)）

StartAI 的测试结论类似：中英双语菜单里的菜名和价格、电影海报底部密集的演职员表，以及一张有 16 个站点、6 组换乘的虚构地铁线路图，都画得准确。

但「文字写对」不等于「排版好看」。Renoise 让几个模型做同一张电影海报，GPT Image 2.6 的成品最完整，Nano Banana 3 英文写对了，背景霓虹招牌上的中文却是乱码；Builder.io 的 10 项任务里，它唯一输掉的就是活动海报。我们自己的四格漫画里，第 2 格门边的小门牌也写成了乱码。要让人读的字，都写进需求、放进引号，并留出足够的字号。

## 4K 细节

清晰度选 4K 时，16:9 的图是 5440 × 3060 像素。我们生成了一只悬停取食的蜂鸟：

![Nano Banana 3 以 4K 生成的蜂鸟微距照片：一只红喉蜂鸟悬停在紫色鼠尾草花前，翅膀轻微运动模糊，背景是柔和的绿色虚化](/blog/images/nano-banana-3/hummingbird-4k.webp)

从原图按 100% 裁出鸟头：

![4K 原图按原始像素裁切的蜂鸟头部特写：喉部红宝石色羽毛一片片清晰分明，眼睛里有高光反射，头顶绿色羽毛呈现金属光泽](/blog/images/nano-banana-3/hummingbird-4k-crop.webp)

喉部的羽毛一片片分得清，眼睛里有反光，头顶有金属光泽，够做印刷物或大屏壁纸。建议先用 1K 把构图试对，定稿后再在需求里写「4K」出最终版。

## Google 这一代还加了什么

这次发布最受关注的，还有几项直接「出文件」的新能力（[Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)）：

- **拆图层：** 一张平面图拆成 3～6 个对齐的图层，背景被挡住的部分会补画出来。
- **透明背景：** 直接输出带透明通道的 PNG，而不是像上一代那样画一张假的棋盘格。i10x 两次测试都拿到了真正的透明 PNG，Nano Banana 2.1 和 Pro 则全部是不透明图片。
- **分层 SVG：** 图里的文字保存成可编辑的文本节点。
- **8K 与直接放大：** 把已有的图放大到 2K、4K 或 8K，构图不变。

![@Rickhuanglp 的图层拆分测试截图：左侧是一张 NORDIC POUR 平面海报，右侧拆成三层，分别是补全后的背景、透明底的陶土咖啡壶主体和透明底的标题文字](/blog/images/nano-banana-3/x-rickhuanglp-layers.webp)

图：@Rickhuanglp 在 AI Studio 里把一张海报拆成背景、主体和文字三层。（[原帖](https://x.com/Rickhuanglp/status/2130505203246059977)）

![@kimmonismus 的去背景测试：左边是坐在逆光草地上的金毛幼犬原图，右边是去掉背景后的透明底输出，毛发边缘干净，尾巴尖残留几根草叶](/blog/images/nano-banana-3/x-kimmonismus-puppy-cutout.webp)

图：@kimmonismus 的去背景测试，毛发边缘干净，尾巴尖还留着几根草叶。（[原帖](https://x.com/kimmonismus/status/2130349355316166970)）

这些能力的精度还在爬坡。Gaurav Tiwari 把拆出的 4 个图层叠回去，发现物体层被放大、错了位，只有 77.4% 的像素和原图基本一致；StartAI 拆香水海报时，植物和瓶身边缘有白边和锯齿，文字和几何图形还被合进了同一层。

社区里传播最广的玩法也建立在这些能力上。[@Gorden_Sun](https://x.com/Gorden_Sun/status/2130555232119849156) 用一段话让 agent 先画角色立绘、再拆出透明底的 DragonBones 骨骼部件，最后做成一个能跑能跳的[网页小游戏 demo](https://gordensun.github.io/DragonBonesAnimateDemo/)；[@op7418](https://x.com/op7418/status/2130870306009227733) 做了表情和动作跟着语音走的 Live2D 式对话动画。

![@Gorden_Sun 的演示截图：左侧是 agent 对话里的中文提示词和执行步骤，右侧是网页里带骨骼动画的金发女骑士角色和动作按钮](/blog/images/nano-banana-3/x-gorden-sun-dragonbones.webp)

图：@Gorden_Sun 的演示，左侧是提示词和执行过程，右侧是网页里的角色动画。（[原帖](https://x.com/Gorden_Sun/status/2130555232119849156)）

![@op7418 的 Live2D 式对话动画视频封面：中式庭院前站着一位白衣长发古风男子和一位手持团扇的双髻少女，下方是对话框](/blog/images/nano-banana-3/x-op7418-live2d.webp)

图：@op7418 的 Live2D 式对话动画。（[原帖](https://x.com/op7418/status/2130870306009227733)）

## 什么时候该换别的模型

- **只要一张好看的图：** 爱范儿的实测认为它画面容易显脏、材质有塑料感；[ChatX](https://chatx.ai/blog/nano-banana-3-vs-gpt-image-2-6-comparison/) 的五轮对比里，四轮从零出图都是 GPT Image 2.6 赢，唯一一轮改真实照片打成平手。
- **文字密集的海报和包装：** Renoise 认为海报、包装这类设计排版 GPT Image 2.6 更强，Builder.io 唯一判给 GPT Image 2.6 的也是活动海报。
- **写实人像：** [r/GeminiAI](https://www.reddit.com/r/GeminiAI/comments/1yg8o4d/image_generation_sucks_now/) 上，一个题为「Image generation sucks now」的热帖集中吐槽了人脸效果，觉得新版的人像反而不如以前自然。@DavidRunsAds 把同一条自拍提示词交给四个模型，结论是「没有颠覆性的变化」。

![@DavidRunsAds 的四模型人像对比：同一位金发女性的自拍，从左到右分别由 Nano Banana 3、Nano Banana 2.1、GPT Image 2.6 和 Higgsfield Soul 2.0 生成](/blog/images/nano-banana-3/x-davidrunsads-faces.webp)

图：从左到右为 Nano Banana 3、Nano Banana 2.1、GPT Image 2.6、Higgsfield Soul 2.0。（[原帖](https://x.com/DavidRunsAds/status/2130372434050072600)）

最可靠的办法是拿自己的需求试：如果「生成图片」里列出了多个生图 Combo，用同一段需求分别出一张，放在一起比。想看更早一轮的横向对比，可以读 [GPT Image 2、Midjourney 与 Nano Banana 2 对比](/zh/blog/gpt-image-2-vs-midjourney-nano-banana-2)；Floatboat 里完整的 Gemini 模型阵容见 [Gemini 模型页](/zh/models/gemini)。

## 小结

如果你的工作是「把一张图改对」，而不是「一次画出最惊艳的图」，Nano Banana 3 是现在最值得用的图像模型：改一处只动一处，商品和角色跨场景认得出，中文也能写对。在 Floatboat 里，点「生成图片」，写清楚改什么、保留什么，剩下的交给它。

按 Google 的说明，Nano Banana 3 生成或编辑的每张图都带有 SynthID 隐形水印，商用发布前请先确认目标平台对 AI 生成内容的规定。

*文中 X 社区案例部分参考了 [Remy 的整理](https://redreamality.com/cn/blog/nano-banana-3-features/)，截图版权归各原帖作者所有。*
