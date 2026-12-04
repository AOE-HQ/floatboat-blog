---
title: "MiniMax-M4 Is Live in Floatboat: 1M Multimodal Specs and Practical Workflows"
seoTitle: "MiniMax-M4: 1M Multimodal Specs and Floatboat Workflows"
seoDescription: "MiniMax-M4 brings a 2.74T MoE (66B active) architecture, 1M context, native vision, and adaptive reasoning. See what it ships and how to run it at 0.3x in Floatboat Desktop."
description: "MiniMax-M4 is now live in the Floatboat desktop model picker at 0.3x. Review its 2.74T MoE architecture, MSA2 and MFlashKV design, open-weight status, and practical multimodal workflows in Floatboat."
slug: "minimax-m4"
date: "2026-12-04"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/minimax-m4/og-en.webp"
locale: "en"
draft: false
---

MiniMax-M4 is MiniMax’s flagship natively multimodal reasoning model, announced on December 3, 2026, and it is now live in the Floatboat desktop workspace under **More → MiniMax-M4** at **0.3x**. Built on a 2.74-trillion-parameter Mixture-of-Experts architecture (66B active parameters per token), it pairs a 1-million-token context window with native image understanding, adaptive reasoning, and tool use. [MiniMax-M4 GitHub repository](https://github.com/MiniMax-AI/MiniMax-M4) · [MiniMax official pricing](https://platform.minimax.io/docs/pricing/overview)

**Verified December 4, 2026 against MiniMax’s published repository and official platform documentation.**

For solo operators and small teams, the practical question is straightforward: what changed under the hood in M4, and which everyday tasks inside Floatboat actually benefit from switching to it?

## What MiniMax-M4 Actually Ships Under the Hood

According to the [MiniMax-M4 technical overview](https://github.com/MiniMax-AI/MiniMax-M4), M4 is engineered around compute and memory efficiency rather than raw HBM footprint:

- **Scale and sparsity**: 2.74T total parameters with **66B active parameters per token**, paired with a native **1,000,000-token context window**.
- **Native multimodality**: Accepts text, code, and images directly inside multi-turn conversations instead of relying on an external vision-to-text step.
- **MSA2 and MFlashKV**: Introduces MiniMax Sparse Attention 2 (MSA2) and MFlashKV so runtime KV caches can be offloaded directly to SSDs without sacrificing latency, easing high-bandwidth memory limits across heterogeneous accelerators.
- **Scale-out-then-scale-in RL**: Domain-specialist models are trained with reinforcement learning across separate clusters and then consolidated into one unified model via multi-teacher on-policy distillation (MOPD).
- **Always-on adaptive thinking**: M4 reasons before answering and scales compute depth by effort level (`low`, `medium`, `high`, `xhigh`, `max`)—aligning with [effort control for AI work](/blog/effort-control-fast-mode-ai-work) so harder multi-step problems receive deeper deliberation.

### Open-weight status: check before planning self-hosting

MiniMax positions M4 as an open-weight frontier model, **but as of December 4, 2026, the official repository still states: “We will release the weights soon.”** Only the hosted service is live today. Just as we noted when reviewing [GLM-5.3’s open-weight release status](/blog/glm-5-3), wait for downloadable checkpoints, checksums, and the exact license terms before committing to self-hosted hardware.

## How to Use MiniMax-M4 in Floatboat Desktop

You can run MiniMax-M4 in Floatboat immediately—no separate API key, regional billing setup, or proxy configuration required:

1. Open any conversation in the **Floatboat** desktop app.
2. Click the model selector below the composer and open **More**.
3. Choose **MiniMax-M4** (`0.3x`, 1M context window).

Because Floatboat runs locally on your machine inside a single [agent harness](/blog/what-is-an-agent-harness), MiniMax-M4 can read your workspace files, inspect local screenshots, execute commands, and work through your authorized [agent connectors](/blog/ai-agent-connectors-explained) in the same thread—and you can switch models mid-conversation whenever a step calls for a different balance of speed, cost, or depth.

## Four Everyday Workflows That Fit MiniMax-M4

### 1. Screenshot-driven UI fixes and design checks

When a page layout breaks or a component drifts from a mockup, drop the screenshot directly into a Floatboat thread with **MiniMax-M4**. Ask it to inspect the visual mismatch, open the relevant stylesheet or component files in your repository, apply a targeted fix, and review a fresh screenshot after the rebuild. Native vision keeps the visual context intact across edits without manually describing every pixel.

### 2. Full-folder and long-document synthesis in one pass

With a 1-million-token context window, you can point MiniMax-M4 at an entire folder of specifications, contracts, customer notes, or release changelogs instead of slicing files by hand. Ask for a structured comparison table, missing-clause audit, or action checklist anchored to exact file paths and section headings so you can spot-check every claim against the source.

### 3. Multi-step coding and data analysis iterations

Routine feature builds, refactoring passes, log analysis, and spreadsheet cleanup often take five to fifteen turns of reading files, running scripts, fixing edge cases, and re-running tests. Running those loops on **MiniMax-M4 (0.3x)** lets you iterate thoroughly and verify outputs with real test runs before deciding whether any remaining edge case needs a heavier model.

### 4. Pairing M4 with specialized models in the same workspace

You do not have to standardize every task on a single model:

- **Start on MiniMax-M4 (`0.3x`)** for long-context reading, screenshot-to-code reviews, structured data work, and iterative prototyping.
- **Escalate mid-thread** to a higher-tier flagship (Claude, GPT, or Gemini) when you hit a stubborn architectural bug or high-stakes review.
- **Use dedicated media workflows** when the deliverable itself is video or audio—MiniMax-M4 is a text-and-vision reasoning model, whereas clip generation belongs on media pipelines such as [MiniMax H3](/blog/what-is-minimax-h3). For a summary of the MiniMax family in Floatboat, see the [MiniMax model page](/models/minimax).

## Getting Started: Run One Real Task First

Benchmarks are only a rough filter; your own files and verification checks tell the real story. Pick one concrete task sitting in your queue today—a screenshot layout bug, a multi-file refactor with an existing test suite, or a long folder of notes that needs an accurate summary—switch to **More → MiniMax-M4 (0.3x)** in Floatboat, and judge the result by accepted output quality and total credits spent.
