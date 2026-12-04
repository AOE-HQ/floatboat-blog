---
title: "MiniMax-M4 正式上线 Floatboat：1M 原生多模态规格、价格与实战用法"
seoTitle: "MiniMax-M4：1M 多模态规格、API 价格与 Floatboat 使用指南"
seoDescription: "MiniMax-M4 采用 2.74T MoE（66B 激活）、1M 上下文与原生识图，官方按量输入 0.80 美元、缓存 0.05 美元。了解其架构细节、协议兼容性，以及如何在 Floatboat 以 0.3x 直接上手。"
description: "MiniMax-M4 现已上线 Floatboat 桌面端模型选择器（0.3x）。本文结合官方技术文档与线上实测，拆解 2.74T MoE、MSA2 与 MFlashKV 架构、开放权重状态、1M 全窗口统一价，以及在 Floatboat 中的适用场景。"
slug: "minimax-m4"
date: "2026-12-04"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/minimax-m4/og-zh.webp"
locale: "zh"
draft: false
---

MiniMax 于 2026 年 12 月 3 日发布旗舰多模态推理模型 **MiniMax-M4**，现已同步接入 Floatboat 桌面端——打开模型选择器进入 **更多 → MiniMax-M4** 即可直接使用，显示倍率为 **0.3x**。模型采用 2.74 万亿总参数、每 token 激活 660 亿参数的 MoE 架构，支持 100 万 token 上下文、原生识图与工具调用；官方国际站按量价为输入 0.80 美元 / 输出 3.10 美元 / 缓存命中 0.05 美元（每百万 token，1M 窗口内不分档）。 [MiniMax-M4 官方 GitHub 仓库](https://github.com/MiniMax-AI/MiniMax-M4) · [MiniMax 官方价格页](https://platform.minimax.io/docs/pricing/overview)

**本文参数与实测数据于 2026 年 12 月 4 日对照 MiniMax 官方仓库、定价文档及 `https://api.minimax.io` 线上实测核对。**

对个人开发者和小团队来说，比起看发布会上的跑分榜，更关键的是两个问题：这款 0.3x 价位的原生多模态推理模型底层到底做了什么取舍？在 Claude、GPT、Gemini、GLM 已经各占一席的工作区里，哪些任务交给 M4 最划算？

## MiniMax-M4 的核心规格与底层设计

根据 [MiniMax-M4 官方技术说明](https://github.com/MiniMax-AI/MiniMax-M4)，M4 的设计主线是「在算力与显存受限的条件下继续推高智能上限」：

- **2.74T / 66B 激活的 MoE 架构**：总参数 2.74 万亿，单次推理激活 660 亿参数，原生支持 **1,000,000 token 上下文窗口**。
- **原生多模态理解**：直接在一个模型内处理文本、代码与图片输入，不需要外挂视觉模型把图片先转成文字，适合带截图的多轮 Agent 工具循环。
- **MSA2 与 MFlashKV**：引入 MiniMax Sparse Attention 2（MSA2）稀疏注意力与 MFlashKV，把运行期 KV Cache 直接卸载到 SSD 且不牺牲推理延迟，缓解不同硬件集群上的 HBM 显存瓶颈。
- **先扩后收的强化学习（MOPD）**：在多集群上与领域专家并行训练垂类强化学习模型，再通过多教师在策略蒸馏（Multi-Teacher On-Policy Distillation）合并进单一统一模型。
- **常开自适应思考**：M4 默认开启内部推理，不支持直接关闭思考，但可以通过 `effort`（`low`、`medium`、`high`、`xhigh`、`max`）调节推理深度——与我们在 [AI 工作的思考深度控制](/zh/blog/effort-control-fast-mode-ai-work) 中讨论的思路一致，按任务复杂度分配思考预算。

### 开放权重现状：自托管前先核验工件与协议

MiniMax 将 M4 定位为开放权重（open-weight）旗舰模型，但**截至 2026 年 12 月 4 日，官方 GitHub 仓库的 Release Status 仍标注为 “We will release the weights soon.”**，目前仅托管 API 开放调用。正如我们在评估 [GLM-5.3 开放权重状态](/zh/blog/glm-5-3) 时强调的那样，在权重文件、校验和与完整许可证正式公布之前，不要提前按自托管成本拍板硬件预算。

## 价格与成本拆解：为什么在 Floatboat 里是 0.3x

与早期部分模型超过 200K 或 512K 上下文就翻倍计费不同，MiniMax-M4 在国际站按量 API 上采用 **1M 全窗口统一单价**：

| 指标 | MiniMax-M4 | MiniMax-M3 | GLM-5.4（对照） |
| --- | ---: | ---: | ---: |
| 上下文窗口 | 1,000,000 | 1,000,000 | 1,000,000 |
| 输入（每百万 token） | $0.80 | $0.30（≤512K） | $1.40 |
| 输出（每百万 token） | $3.10 | $1.20（≤512K） | $4.40 |
| 缓存命中（每百万 token） | $0.05 | $0.06 | $0.26 |
| Floatboat 选择器标签 | **0.3x** | — | 0.6x |

对多轮 Agent 任务最关键的是 **缓存命中低至 0.05 美元/百万 token**（相当于未命中输入价的 6.25%，折扣超过 93%）。在真实工作流里，系统提示词、工具定义和前面十几轮对话往往占了绝大部分输入 token。以一次 20 轮的代码或长文档任务估算：若每轮平均 12 万输入（85% 命中缓存）加 1,500 输出，单轮上游 token 成本大约只有 0.02 美元左右，在保持 1M 窗口、多模态识图与长程推理的同时，把多轮试错成本压到了主流旗舰的几分之一。

需要注意：**思考过程消耗的 reasoning token 按输出计费**。简单问答如果开过高思考档位会拉长首字与输出费用；而在跨文件重构、复杂排查或长文档核对里，多花的思考 token 往往能省下好几轮无效工具重试。

## 三套 API 协议实测与接入注意点

如果你通过国际站 `https://api.minimax.io` 自建网关调用 `MiniMax-M4`（注意与国内站 `api.minimaxi.com` 密钥不互通），我们在 2026 年 12 月 4 日实测确认三套主流协议均原生可用：

1. **OpenAI Chat Completions（`/v1/chat/completions`）**：思考内容独立放在 `reasoning_content` 字段（不像旧版 `MiniMax-M3` 那样把 `<think>` 混进正文），流式工具调用与 base64 `image_url` 识图正常；传 `stream_options.include_usage: true` 后流末返回精确的 `cached_tokens`。
2. **Anthropic Messages（`/anthropic/v1/messages`）**：MiniMax 官方推荐路径，原生保留带签名的 `thinking` 交错推理块与 `cache_read_input_tokens`。
3. **OpenAI Responses（`/v1/responses`）**：原生支持 `instructions`、`reasoning.effort`、`function_call` / `function_call_output`、`input_image` 及流式 `response.completed` 用量，且兼容跨供应商无 `reasoning` 的工具历史回放。

自建中转站或网关时有两个容易踩的细节：一是部分客户端会把模型 ID 统一转成全小写 `minimax-m4`，网关需配置 `minimax-m4 → MiniMax-M4` 映射；二是流式转发务必保留 `stream_options`，否则上游不返回流式用量，网关退化为本地估 token 时会丢失缓存命中折扣。

## 现在如何在 Floatboat 桌面端直接使用 MiniMax-M4

在 Floatboat 里无需自己申请 MiniMax 国际站密钥或配置代理：

1. 打开 Floatboat 桌面端任意会话。
2. 点击输入框下方的模型选择器，展开 **更多** 菜单。
3. 选择 **MiniMax-M4**（显示倍率 `0.3x`，1M 上下文）。

Floatboat 已在网关层完成流式缓存计费、多轮工具调用与原生图片输入适配，直接拖入本地截图或设计稿就能让 M4 识图并联动工具执行，不需要转成纯文本兜底。（当前桌面客户端版本尚未内置 MiniMax 品牌图标，菜单左侧暂显示字母 `M` 占位，不影响实际调用与计费。）

### 在多模型工作区里，哪些活最适合交给 MiniMax-M4

Floatboat 支持在同一套 [Agent Harness](/zh/blog/what-is-an-agent-harness) 与已授权的 [Agent 连接器](/zh/blog/ai-agent-connectors-explained) 里按步骤随时切换模型，不必把所有任务锁死在同一家厂商：

- **优先用 MiniMax-M4（0.3x）**：超长上下文的代码库/资料汇总（高缓存命中下成本极低）、带界面截图的前端页面走查与样式修改、结构化数据分析、需要反复跑几轮验证的原型开发。
- **切换更高档旗舰**：极难的跨系统底层排障、复杂安全审查或边界极多的核心架构改造，仍可按需切到 Claude Opus / Fable、GPT-6.2 或 Gemini 4。
- **视频与音频生成**：MiniMax-M4 是文本与视觉推理模型；如果需要音视频生成，请使用独立视频工作流，详见 [MiniMax H3 介绍](/zh/blog/what-is-minimax-h3)。关于 MiniMax 模型家族在 Floatboat 中的完整接入状态，可查看 [MiniMax 模型页](/zh/models/minimax)。

## 结论：用一个可验收的真实任务先试跑

不要只凭评测榜单决定模型选型。挑一个你本来就知道验收标准的真实任务——比如带现有单测的多文件改动、看截图修页面布局，或长文档字段抽查——在 Floatboat 里切到 **MiniMax-M4（0.3x）** 跑一轮，对比产出质量、工具调用准确率和整轮消耗的积分。凭借 0.05 美元/百万缓存读与桌面端 0.3x 的定位，它非常值得直接放进日常多模型工具箱里实测。
