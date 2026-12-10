---
title: "Nano Banana 3 上线 Floatboat：中文排版零错字，改哪里只动哪里"
seoTitle: "Nano Banana 3：中文零错字、精准改图与跨图一致性实测"
seoDescription: "Nano Banana 3 实测：90 个汉字的信息图一次全对，一句话整图翻译成英文，改瓶盖颜色只动 0.34% 的像素，同一商品和角色跨图不走样。附提示词与 Floatboat 用法。"
description: "Google Nano Banana 3 已通过内置 Combo 接入 Floatboat。我们用 12 张实测图验证它最被称道的几项能力：中文排版零错字、图内文字翻译、只改一处的精准编辑、商品与角色跨图一致、多图合成和 4K 细节，并如实写出它的短板。"
slug: "nano-banana-3"
date: "2026-12-10"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/nano-banana-3/og-zh.webp"
locale: "zh"
draft: false
---

过去用 AI 出图，最让人头疼的往往不是画得不够美，而是三件事：图里的字写错、只想改一处却整张重画、同一个商品或角色换个场景就变了样。Google 12 月 8 日发布的 **Nano Banana 3**，正是冲着这三件事来的。它现在已经通过内置 Combo [**Nano Banana 3 Image Generation**](https://floatboat.ai/zh/combostore/nano-banana-3-image-generation-33hH2J) 接入 Floatboat 桌面端，在对话里用一句话描述就能出图、改图、合成。 [Google 官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [Gemini API 模型说明](https://aistudio.google.com/docs/models/gemini-nano-banana-3)

**本文模型信息于 2026 年 12 月 10 日对照 Google 官方发布与 Gemini API 文档核对；文中所有示例图均由 Nano Banana 3 直接生成，未做修图（对比图为拼版，大图在页面上缩小显示）。**

Google 称它是「迄今最精确的图像模型」，[Renoise](https://renoise.ai/blog/nano-banana-3-review) 和 [PhotoWorkout](https://www.photoworkout.com/nano-banana-3-test/) 等首批评测也都把精准编辑列为它最突出的长处。我们没有只看宣传，而是挑了这些评测里反复提到的几项能力逐一实测。所用的比例、清晰度和参考图数量都在 Floatboat Combo 的可选范围内；每个例子都写明了给模型的指令，第 1、4 节还附上了提示词要点，在 Floatboat 里可以直接照着跑。

## 1. 中文排版：90 个汉字加十几组数字，一次全对

中文是生图模型的老大难，笔画一多就缺笔少画，数字和单位更容易乱。我们让它做一张 3:4 的手冲咖啡信息图，把 6 个步骤的名称、说明、克数和时间全部写进提示词。

> 提示词要点：顶部大标题「手冲咖啡的 6 个步骤」，副标题「一杯 300 ml 的标准冲煮」；2 列 3 行 6 张卡片，每张有扁平插画、序号、步骤名和一行说明；底部小字「水温 92 °C · 粉水比 1:16.7」；米白底，咖啡棕配墨绿。

![Nano Banana 3 生成的中文手冲咖啡信息图：标题「手冲咖啡的 6 个步骤」，6 张卡片分别是磨豆、温杯润纸、闷蒸、第一段注水、第二段注水、完成，每张都有插画、克数或时间，底部写着水温 92 °C 和粉水比 1:16.7](/blog/images/nano-banana-3/infographic-zh.webp)

90 个汉字、18 g / 36 g / 150 g / 300 g、30 秒、2 分 30 秒、1:16.7，第一次生成就全部正确，两个计时器插画还分别显示 30s 和 02:30，和对应步骤一致。

### 一句话，把整张图翻译成英文

把上面这张图作为参考图，只说一句「把所有中文翻译成地道英文，版式、配色、插画全部不变」：

![同一张信息图翻译成英文后的版本：标题 6 STEPS TO POUR-OVER COFFEE，Grind Beans、Rinse & Pre-warm、Bloom、First Pour、Second Pour、Finish 六个步骤，插画与布局和中文版完全一致](/blog/images/nano-banana-3/infographic-en.webp)

卡片位置、插画、配色和数字都没动，只是文字换成了英文，「闷蒸」也被译成了手冲圈里通用的 Bloom。做出海电商详情页、双语菜单、多语种社媒图时，这一步原本要找设计师重新排一遍。

## 2. 只改一处：换瓶盖颜色，变化全部落在瓶盖上

先生成一张精华液产品图，再让它「只把瓶盖和滴管胶头改成墨绿色 #1F6F5C，其余完全不变」：

![左边是原图：琥珀色玻璃滴管瓶，黑色瓶盖，白色标签写着 LUMEN 和 Vitamin C Brightening Serum，旁边是切开的血橙；右边是改图后的版本，只有瓶盖和胶头变成墨绿色，标签、血橙、台面和光线都没有变化](/blog/images/nano-banana-3/serum-recolor-before-after.webp)

我们把前后两张图逐像素对比，以 RGB 三通道差值之和超过 60 作为「明显变化」：这样的像素只占整张图的 **0.34%**，而且全部落在瓶盖和胶头范围内。标签上的小字、血橙果肉的纹理、台面上的光斑都和原图一致，指定的十六进制色值也照做了。

## 3. 同一瓶精华，换三个场景，标签一个字没变

做电商和品牌内容，最怕主图、场景图、手持图里的产品长得不一样。把上一节的原图作为参考，分别生成浴室台面、户外手持和白底主图：

![同一瓶 LUMEN 精华在三个场景中：上方是清晨浴室大理石台面、旁边有白毛巾和尤加利叶；左下是女性手在棕榈叶背景前握着瓶子；右下是纯白背景的电商主图。三张图里瓶型、颜色和标签文字完全一致](/blog/images/nano-banana-3/serum-three-scenes.webp)

三张图的比例分别是 16:9、4:5 和 1:1，瓶身弧度、琥珀色玻璃、「LUMEN」「Vitamin C Brightening Serum」「30 ml / 1.0 fl oz」三行标签全部一致。一张产品图就能扩出一整套投放素材。

## 4. 从角色设定图到四格漫画，人物不走样

先让它画一张原创角色的四视图设定稿：

![原创动画角色设定图：一位戴橙色针织帽、穿橄榄绿工装夹克和卡其色长裤的少年快递员，从左到右是正面、3/4 侧面、侧面、背面四个视图，下方分别标注文字，斜挎的棕色邮差包上有白色纸船图案](/blog/images/nano-banana-3/character-sheet.webp)

四个角度的身材比例、夹克口袋、裤脚卷边，连邮差包上的小纸船图案都一致。再把这张设定稿作为参考图，让它画一页四格漫画，对白直接写进提示词：

> 提示词要点：用参考图里的少年画竖版四格漫画。第 1 格雨夜骑车「最后一单！」；第 2 格按门铃「您好，快递～」；第 3 格老奶奶递伞「雨大，拿着吧。」；第 4 格撑伞回头挥手「谢谢奶奶！」

![用同一个角色画的四格漫画：雨夜少年骑车送快递说「最后一单！」，按门铃说「您好，快递～」，白发老奶奶递来蓝色雨伞说「雨大，拿着吧。」，少年推着自行车撑伞离开、笑着说「谢谢奶奶！」，老奶奶在门口挥手](/blog/images/nano-banana-3/comic-zh.webp)

四格里人物的帽子、夹克、邮差包始终一致，四句对白一个错字都没有，景别有远有近，分镜节奏也自然。做绘本、条漫或品牌 IP 内容，这一步省掉的是大量反复抽卡的时间。

## 5. 多图合成：角色加产品，一张广告图

Combo 一次最多可以给 10 张参考图。我们把第 4 节的角色设定稿和第 2 节的产品原图一起给它，让少年把这瓶精华送到顾客门口：

![合成后的广告画面：少年快递员站在洒满午后阳光的木门前，双手捧着打开的牛皮纸快递盒，盒子里立着 LUMEN 精华瓶，旁边放着一片血橙](/blog/images/nano-banana-3/merge-courier-serum.webp)

角色来自一张插画，产品来自一张照片，合成后光线和透视却融为同一个画面。瓶身上的「LUMEN」依旧清晰，少年的帽子和邮差包也和设定稿一致。它还自己在盒子里放了一片血橙，呼应产品原图里的道具。

## 6. 4K：放大到原尺寸看羽毛

选 4K 时，16:9 的画面输出为 5440 × 3060 像素。下面是一只悬停吸蜜的蜂鸟：

![Nano Banana 3 以 4K 生成的蜂鸟微距照片：一只红喉蜂鸟悬停在紫色鼠尾草花前，翅膀轻微运动模糊，背景是柔和的绿色虚化](/blog/images/nano-banana-3/hummingbird-4k.webp)

从原图中按 1:1 原始像素裁出蜂鸟头部：

![4K 原图按原始像素裁切的蜂鸟头部特写：喉部红宝石色羽毛一片片清晰分明，眼睛里有高光反射，头顶绿色羽毛呈现金属光泽](/blog/images/nano-banana-3/hummingbird-4k-crop.webp)

喉部每一片鳞状羽毛的纹路、眼睛里的反光、头顶羽毛的金属光泽都清晰可辨，用来印刷海报或做大屏壁纸都够用。这张 4K 图生成只用了 20 秒左右；整批图单张耗时在 16～28 秒之间。

## 在 Floatboat 里怎么用

1. 登录 **Floatboat** 桌面端。内置 Combo 会自动安装，不需要去 Combo 商店手动添加。
2. 新建一个对话。内置 Combo 会自动挂到每个新对话上，直接说「帮我画一张……」就可以。
3. 想确保用 Nano Banana 3 出图，点输入框旁的「**生成图片**」；如果列出了多个生图 Combo，勾选 **Nano Banana 3 Image Generation**。输入框里会出现「使用[Nano Banana 3 Image Generation Combo Skill]执行任务：」，在后面接着写需求即可。
4. 用自然语言描述想要的画面。比例、清晰度、张数有要求就一起说；不说的话默认 1K、一张、由模型决定构图。
5. 要改图或合成时，把参考图发进对话（或给出本地路径、图片链接），并说明每张图的作用。

生成的图片默认保存在「下载」文件夹，也可以在描述里指定目录。Combo 运行在同一个 Floatboat [Agent 工作区](/zh/blog/what-is-an-agent-harness)里，你可以先让对话模型（例如 [Gemini 3.8 Flash](/zh/blog/gemini-3-8-flash)）把文案和画面清单写好，再在同一个对话里交给 Combo 出图，出完让 Agent 接着批量改名、归档或配好社媒文案。

| 能力 | Floatboat Combo |
| --- | --- |
| 文生图（中英文文字） | 支持 |
| 改图 | 支持，1 张参考图 |
| 多图合成 | 支持，2～10 张参考图（JPEG、PNG、WebP，单张不超过 20 MB） |
| 画面比例 | auto、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 |
| 清晰度 | 1K、2K、4K |
| 单次张数 | 1～4 张 |
| 图层拆分、SVG 输出、透明背景、8K | 暂未开放（Google 自家工具和 API 已提供） |

## 它也有短板

- **画面角落的小字仍会糊**：第 4 节四格漫画第 2 格门边的小门牌，字就是看不清的乱码，[Renoise 的评测](https://renoise.ai/blog/nano-banana-3-review)里霓虹招牌上的中文也有同样问题。真正需要读的字，请写进提示词并给足字号。
- **密集数字要人工复核**：[Renoise 的评测](https://renoise.ai/blog/nano-banana-3-review)中，一张满屏数字的财务模型截图出现了数据错列、数值前后不一致。财务、价格类内容出图后务必逐项核对。
- **改图是重新生成，不是像素拷贝**：我们这次的改动区域非常干净，但 [PhotoWorkout 的实测](https://www.photoworkout.com/nano-banana-3-test/)发现，抠图时相机拨盘纹理等细节被重新绘制过。需要严格保留原始像素的商品精修，仍建议交给专业修图工具。
- **部分新能力在 Combo 里还用不了**：图层拆分、SVG、透明背景和 8K 放大目前要在 Google 自家工具或 API 中使用。

另外，每张由 Nano Banana 3 生成或编辑的图片都带有 Google 的 SynthID 隐形水印和 C2PA 内容凭证。用于商业发布前，请先确认目标平台对 AI 生成内容的规定。想横向比较不同生图模型，可以参考我们的 [GPT Image 2、Midjourney 与 Nano Banana 2 对比](/zh/blog/gpt-image-2-vs-midjourney-nano-banana-2)；Gemini 系列在 Floatboat 中的完整情况见 [Gemini 模型页](/zh/models/gemini)。
