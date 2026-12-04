---
title: "MiniMax-M4 正式上线 Floatboat：1M 原生多模态规格与实战用法"
seoTitle: "MiniMax-M4：1M 多模态规格与 Floatboat 实战指南"
seoDescription: "MiniMax-M4 采用 2.74T MoE（66B 激活）、1M 上下文与原生识图能力。本文梳理其核心架构、开放权重状态，以及在 Floatboat 桌面端以 0.3x 上手的高频工作流。"
description: "MiniMax-M4 现已上线 Floatboat 桌面端模型选择器（0.3x）。本文梳理 2.74T MoE、MSA2 与 MFlashKV 架构、开放权重进展，并结合看图改界面、长文档核查与多步工具协作给出 Floatboat 实战用法。"
slug: "minimax-m4"
date: "2026-12-04"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/minimax-m4/og-zh.webp"
locale: "zh"
draft: false
---

MiniMax 于 2026 年 12 月 3 日发布旗舰原生多模态推理模型 **MiniMax-M4**，现已同步接入 Floatboat 桌面端——打开模型选择器进入 **更多 → MiniMax-M4** 即可直接使用，显示倍率为 **0.3x**。模型采用 2.74 万亿总参数、每 token 激活 660 亿参数的 MoE 架构，具备 100 万 token 上下文窗口、原生图片理解与多步工具协作能力。 [MiniMax-M4 官方 GitHub 仓库](https://github.com/MiniMax-AI/MiniMax-M4) · [MiniMax 官方价格页](https://platform.minimax.io/docs/pricing/overview)

**本文规格与发布状态于 2026 年 12 月 4 日对照 MiniMax 官方仓库及平台文档核对。**

对个人开发者和小团队来说，比起看发布会上的跑分图，更关心的是两件事：M4 底层到底做了哪些关键升级？以及在 Floatboat 桌面端里，哪些日常工作切到它最顺手？

## MiniMax-M4 的核心规格与底层设计

根据 [MiniMax-M4 官方技术说明](https://github.com/MiniMax-AI/MiniMax-M4)，M4 的核心方向是在算力与显存受限的条件下继续推高智能上限：

- **2.74T / 66B 激活的 MoE 架构**：总参数 2.74 万亿，单次推理激活 660 亿参数，原生支持 **1,000,000 token 上下文窗口**。
- **原生多模态理解**：直接在一个模型内同时理解文本、代码与图片输入，无需外挂视觉模型先把图片转成文字，适合带截图的多轮交互。
- **MSA2 与 MFlashKV**：引入 MiniMax Sparse Attention 2（MSA2）稀疏注意力与 MFlashKV，把运行期 KV Cache 直接卸载到 SSD 且兼顾推理延迟，缓解不同硬件集群上的 HBM 显存瓶颈。
- **先扩后收的强化学习（MOPD）**：在多集群上与领域专家并行训练垂类强化学习模型，再通过多教师在策略蒸馏（Multi-Teacher On-Policy Distillation）融合成单一统一模型。
- **常开自适应思考**：M4 默认在回答前进行推理，并支持按 `effort` 档位（`low`、`medium`、`high`、`xhigh`、`max`）调节思考深度——这与我们在 [AI 工作的思考深度控制](/zh/blog/effort-control-fast-mode-ai-work) 中提到的思路一致，让复杂多步任务获得更充分的推演预算。

### 开放权重现状：自托管前先核验工件与协议

MiniMax 将 M4 定位为开放权重（open-weight）旗舰模型，但**截至 2026 年 12 月 4 日，官方 GitHub 仓库的 Release Status 仍标注为 “We will release the weights soon.”**，目前仅托管服务开放调用。正如我们在评估 [GLM-5.3 开放权重状态](/zh/blog/glm-5-3) 时强调的那样，在权重文件、校验和与完整许可证正式公布之前，不要提前按自托管方案拍板硬件预算。

## 在 Floatboat 桌面端上手 MiniMax-M4

在 Floatboat 里无需自己申请 API Key、折腾地区账单或配置代理，三步就能直接用：

1. 打开 **Floatboat** 桌面端任意对话。
2. 点击输入框下方的模型选择器，展开 **更多** 菜单。
3. 选择 **MiniMax-M4**（`0.3x`，1M 上下文）。

在 Floatboat 本地优先的 [Agent Harness](/zh/blog/what-is-an-agent-harness) 里，MiniMax-M4 可以直接读写你授权的工作区文件、查看本地截图、运行命令行并联动已配置的 [Agent 连接器](/zh/blog/ai-agent-connectors-explained)。同一段对话里你也可以随时按步骤切换模型，不必重开会话或重新铺垫上下文。

## 最适合用 MiniMax-M4 跑的四类日常工作流

### 1. 看截图改界面与视觉走查

页面排版错位、响应式折行异常，或者需要按设计稿对齐样式时，直接把截图拖进 Floatboat 对话让 **MiniMax-M4** 查看。它能结合截图直接定位本地组件与样式文件、提出并修改代码，改完后再看新截图复核，省去手工用文字反复描述页面细节的麻烦。

### 2. 整目录长文档与代码资料一次通读

依托 100 万 token 上下文，你可以直接把整批需求文档、合同条款、会议纪要或完整模块代码交给 MiniMax-M4，要求输出带原始文件路径和章节引用的对比表、遗漏项清单或行动总结，不用手工把资料切成十几段分批喂给模型，复核时也能直接回查原文。

### 3. 多轮工具协作的日常研发与数据处理

功能迭代、批量重构、日志排障和表格清洗通常需要连续跑上十来轮「读文件 → 跑脚本 → 改代码 → 复测」。把这类高频多步循环放到 **MiniMax-M4（0.3x）** 上跑，可以在可控预算内多做几轮真实测试与边界检查，把产出质量打磨到位。

### 4. 在同一工作区与其他模型分工配合

不需要把所有任务都押在单一模型上：

- **日常主力与多模态迭代用 MiniMax-M4（0.3x）**：适合超长资料整理、带截图的前端修改、结构化数据分析以及需要反复试错验证的开发任务。
- **疑难攻坚随时切高档旗舰**：遇到极复杂的跨系统底层排障或关键架构审查时，在同一会话里切到 Claude、GPT 或 Gemini 旗舰继续推进即可。
- **视频与音频制作走独立工作流**：MiniMax-M4 面向文本与视觉推理；如果交付物本身是生成视频或配音，请使用专门的媒体工作流，详见 [MiniMax H3 介绍](/zh/blog/what-is-minimax-h3)。关于 MiniMax 系列在 Floatboat 中的完整信息，可查看 [MiniMax 模型页](/zh/models/minimax)。

## 从手头一个真实任务开始试跑

评测数字只能做初筛，真正有说服力的是你自己的仓库和文档。今天就可以挑一件有明确验收标准的工作——修一处界面截图里的样式问题、跑一个带单测的多文件改动，或者把一整组长文档整理成核对表——在 Floatboat 里切到 **更多 → MiniMax-M4（0.3x）** 跑完一轮，按最终交付质量和消耗积分来决定它在你工作流里的位置。
