---
title: "MiniMax-M4 Is Live in Floatboat: 1M Multimodal Specs, Pricing, and How to Use It"
seoTitle: "MiniMax-M4: 1M Multimodal Specs, Pricing, and Floatboat Setup"
seoDescription: "MiniMax-M4 brings 2.74T MoE (66B active), 1M context, native vision, and $0.80/$3.10 API pricing. Learn its architecture, protocol limits, and how to run it at 0.3x in Floatboat."
description: "MiniMax-M4 is now live in the Floatboat desktop model picker at 0.3x. Review its 2.74T MoE architecture, MSA2 and MFlashKV design, open-weight release status, flat 1M-context API pricing, and practical workflows."
slug: "minimax-m4"
date: "2026-12-04"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/minimax-m4/og-en.webp"
locale: "en"
draft: false
---

MiniMax-M4 is MiniMax’s flagship natively multimodal reasoning model, announced on December 3, 2026, and it is now live in the Floatboat desktop workspace under **More → MiniMax-M4** at **0.3x**. On paper, it combines a 2.74-trillion-parameter Mixture-of-Experts architecture (66B active parameters per token), a 1-million-token context window, native vision and tool use, and flat pay-as-you-go API pricing of $0.80 input / $3.10 output / $0.05 cached input per million tokens. [MiniMax-M4 GitHub repository](https://github.com/MiniMax-AI/MiniMax-M4) · [MiniMax official pricing](https://platform.minimax.io/docs/pricing/overview)

**Verified December 4, 2026 against MiniMax’s published repository, pricing tables, and live calls to `https://api.minimax.io`.**

For teams and solo operators, the practical question is not whether M4 looks impressive in a release chart—it is where a $0.80/$3.10 multimodal reasoning model actually earns a slot alongside Claude, GPT, Gemini, and GLM, and what technical caveats to watch before moving long-running agent work onto it.

## What MiniMax-M4 Actually Ships Under the Hood

According to the [MiniMax-M4 technical overview](https://github.com/MiniMax-AI/MiniMax-M4), M4 is built around compute efficiency rather than raw HBM footprint:

- **Scale and sparsity**: 2.74T total parameters with **66B active parameters per token**, paired with a native **1,000,000-token context window**.
- **Native multimodality**: Accepts text, code, and images directly inside multi-turn tool loops instead of forcing an external vision-to-text preprocessor.
- **MSA2 and MFlashKV**: Introduces MiniMax Sparse Attention 2 (MSA2) and MFlashKV so runtime KV caches can be offloaded to SSDs without collapsing latency, reducing dependence on scarce high-bandwidth memory across heterogeneous accelerators.
- **Scale-out-then-scale-in RL**: Domain-specialist models are trained via reinforcement learning across separate clusters and then merged into one unified checkpoint using multi-teacher on-policy distillation (MOPD).
- **Always-on adaptive thinking**: M4 reasons before answering and exposes effort levels (`low`, `medium`, `high`, `xhigh`, `max`). Requests cannot simply switch reasoning off; instead, you dial compute depth up or down to match the task—similar to [effort control for AI work](/blog/effort-control-fast-mode-ai-work).

### Open-weight status: check before planning self-hosting

MiniMax positions M4 as an open-weight frontier model, **but as of December 4, 2026, the official repository still states: “We will release the weights soon.”** Only the hosted API is live today. Just as we noted when reviewing [GLM-5.3’s open-weight release status](/blog/glm-5-3), do not commit to a self-hosted hardware budget until downloadable checkpoints, checksums, and the exact license file are published.

## Pricing and Cost Math: Why M4 Lands at 0.3x in Floatboat

Unlike earlier models that doubled token rates past 200K or 512K context, MiniMax-M4 uses a **flat rate across the full 1M context window** on the international API (`platform.minimax.io`):

| Metric | MiniMax-M4 | MiniMax-M3 | GLM-5.4 (reference) |
| --- | ---: | ---: | ---: |
| Context window | 1,000,000 | 1,000,000 | 1,000,000 |
| Input (per 1M tokens) | $0.80 | $0.30 (≤512K) | $1.40 |
| Output (per 1M tokens) | $3.10 | $1.20 (≤512K) | $4.40 |
| Cached input (per 1M tokens) | $0.05 | $0.06 | $0.26 |
| Floatboat picker label | **0.3x** | — | 0.6x |

The standout line for real agent sessions is **$0.05 per million cached input tokens**—a **93.75% discount** off uncached input. In multi-turn tool workflows, system instructions, tool schemas, and earlier turns dominate input volume. A 20-turn coding or document session that sends 120,000 tokens per step with 85% cache hit and 1,500 output tokens per turn works out to roughly $0.02 per turn in token costs—dramatically cheaper than frontier proprietary flagships while keeping native vision and long-horizon reasoning intact.

Remember that **reasoning tokens are billed as output tokens**. On short, routine prompts, leaving effort unnecessarily high inflates latency and output spend; on multi-file refactors or cross-document audits, the extra reasoning tokens pay for themselves by cutting failed tool retries.

## Three Protocols and Live Integration Notes

If you integrate `MiniMax-M4` directly via `https://api.minimax.io` (separate from the mainland China endpoint `api.minimaxi.com`, which uses separate keys), MiniMax’s international gateway natively exposes three wire protocols—all live-tested on December 4, 2026:

1. **OpenAI Chat Completions (`/v1/chat/completions`)**: Returns reasoning cleanly in `reasoning_content` (no `<think>` tags leaked into assistant prose, unlike legacy `MiniMax-M3`), streams tool calls cleanly, accepts base64 `image_url` inputs, and returns exact `prompt_tokens_details.cached_tokens` when `stream_options.include_usage` is sent.
2. **Anthropic Messages (`/anthropic/v1/messages`)**: MiniMax’s recommended route for preserving interleaved `thinking` blocks and signatures across tool turns, with `cache_read_input_tokens` reported natively.
3. **OpenAI Responses (`/v1/responses`)**: Supports `instructions`, `reasoning.effort`, `function_call` / `function_call_output`, `input_image`, and streaming `response.completed` usage events, and even accepts opaque cross-provider tool histories without failing.

One subtle operational detail for gateway maintainers: clients that lowercase model identifiers send `minimax-m4`, whereas MiniMax’s catalog uses `MiniMax-M4`. Gateways with case-sensitive model routing tables must map `minimax-m4 → MiniMax-M4` and ensure streaming `stream_options` are preserved so cached token counts are not lost to local token estimation.

## Using MiniMax-M4 in Floatboat Desktop Right Now

You do not need a separate MiniMax API key, regional billing account, or proxy setup to try M4 inside Floatboat:

1. Open any conversation in the Floatboat desktop app.
2. Click the model selector at the bottom of the composer and open **More**.
3. Choose **MiniMax-M4** (`0.3x`, 1M context window).

Floatboat routes requests through its managed gateway with prompt caching, streaming tool calls, and native image input active out of the box—no text-only image fallback needed. (In current client builds, the MiniMax supplier badge displays a fallback `M` icon until the next desktop build bundles the MiniMax SVG mark; functionality and billing are unaffected.)

### Where MiniMax-M4 fits best in a multi-model workspace

Because Floatboat lets you switch models mid-conversation inside the same [agent harness](/blog/what-is-an-agent-harness) and reuse your [configured connectors](/blog/ai-agent-connectors-explained), you do not have to bet every task on one vendor:

- **Strong fit for MiniMax-M4 (`0.3x`)**: Long-context repository or document synthesis (hundreds of thousands of tokens with heavy prompt caching), multimodal UI/screenshot inspection paired with file edits, structured data analysis, and iterative web/frontend prototyping where 0.3x economics let you run more verification rounds.
- **When to reach for a higher-tier flagship**: Hard architectural debugging, tricky cross-system security reviews, or edge-case coding failures where Claude Opus/Fable, GPT-6.2, or Gemini 4 still justify 0.8x–4x spend.
- **When you need video or speech**: MiniMax-M4 is a text-and-vision reasoning model; for audio-visual video generation, use separate media workflows such as [MiniMax H3](/blog/what-is-minimax-h3). For model-family availability notes, see the [MiniMax model overview](/models/minimax).

## Conclusion: How to Pilot MiniMax-M4

Treat vendor benchmark headlines as a starting hypothesis, not a guarantee. Pick one real task you already know how to verify—a multi-file bug fix with an existing test suite, a screenshot-to-layout review, or a long document extraction with known edge cases—and run it once on **MiniMax-M4 (0.3x)** in Floatboat. Measure accepted output quality, tool-call accuracy, and total credits spent across the full run. At $0.05/M cached input and 0.3x in the picker, M4 is inexpensive enough to test directly on real work today.
