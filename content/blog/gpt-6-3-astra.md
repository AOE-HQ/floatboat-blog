---
title: "GPT-6.3 Astra Is on Floatboat: A Stronger Flagship at the Same Price"
seoTitle: "GPT-6.3 Astra on Floatboat: Benchmarks, Pricing, Our Tests, and How to Use It"
seoDescription: "GPT-6.3 Astra is now on Floatboat: #2 on Artificial Analysis at a fraction of the cost, with more hallucinations. How to use it, plus our test against GPT-6.2 Astra."
description: "OpenAI's GPT-6.3 Astra, released December 11, is now in the Floatboat desktop app. Same API price as GPT-6.2 Astra, stronger terminal coding and frontend design, and #2 on a third-party intelligence index. Learn how to use it, then see the benchmarks, our comparison test, and what to watch for."
slug: "gpt-6-3-astra"
date: "2026-12-11"
author: "Floatboat Team"
category: "Model & Benchmarks"
cover: "/blog/images/gpt-6-3-astra/og-en.webp"
locale: "en"
draft: false
---

OpenAI released **GPT-6.3 Astra** on December 11, and you can now pick it in the Floatboat desktop app's model selector. It is OpenAI's current flagship; the [official model list](https://developers.openai.com/api/docs/models) says that if you're not sure where to start, start with GPT-6.3 Astra.

The price did not change: the API rates are identical to last month's GPT-6.2 Astra. OpenAI's pitch is stronger coding in the terminal, better websites and interfaces, and a lower cost per task than other flagship models. On the third-party [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) Intelligence Index it ranks second. The same evaluation also found that it makes things up more often than GPT-6.2 Astra on knowledge questions.

| | Verdict |
| --- | --- |
| Good for | Multi-step coding and terminal work, building websites and interfaces, long documents, complex work you want done right the first time |
| What improved | Terminal coding and frontend design; OpenAI says API serving is 25% faster |
| Watch out for | More confident wrong answers on knowledge questions; more likely to keep going without asking |
| In Floatboat | Choose GPT-6.3 Astra in the model selector; available to Pro members and above |

## How to Use It in Floatboat

### Get Started in Three Steps

1. **Open the Floatboat desktop app and start a new conversation.**
2. **Click the model selector below the input box and choose GPT-6.3 Astra.** It is available to Pro members and above.
3. **Hand it the task and the materials it needs.** Drag files or folders into the conversation or give it a local path; screenshots, design mockups, and other images can go straight in too.

The agent in your conversation can read and write files in your workspace, run commands, and search the web, while GPT-6.3 Astra does the thinking and decides what to do next. You can also switch models mid-conversation, for example letting Astra settle the plan and then moving to a cheaper model for repetitive work.

### Tasks Worth Giving It

| What you want | Try saying |
| --- | --- |
| Fix a bug in a project | `test_export` fails in this project. Find out why and fix it, then rerun the full test suite |
| Build a page or interface | Build a one-page website from this mockup that looks good on both phone and desktop, then show me a screenshot |
| Read long documents | Go through the contracts in this folder, list each one's payment terms and breach clauses, and flag where they contradict each other |
| Analyze data | Read this CSV, find the three regions with the biggest sales drop, chart them, and explain likely causes |
| Finish something end to end | Research these three competitors' pricing, put it in a comparison table, and write a one-page summary for my manager |

### Three Things to Put in Your Request

- **Say what "done" looks like.** For example, "all tests pass" or "output a Markdown file." A flagship model shines on long tasks, and the clearer the finish line, the more it can do on its own.
- **Set boundaries.** OpenAI's system card says this version is more likely to keep going without asking (more on that below). For important files and actions, add a line like "show me a plan before you change anything."
- **Ask for sources on facts.** It hallucinates more on knowledge questions than the previous version. When numbers, dates, or citations matter, ask for links and check them yourself.

## What Changed in This Version

Compared with GPT-6.2 Astra, released November 17, these are the main changes OpenAI lists in its [announcement](https://openai.com/index/introducing-gpt-6-3-astra/) and [model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra):

- **Same price.** $8 per million input tokens, $0.40 cached, and $40 output, cheaper than September's GPT-6 Astra ($10 / $1 / $50).
- **Faster.** OpenAI says both standard and fast API modes are now served 25% faster. That is serving speed, not the model thinking less.
- **Better frontend and visual design.** OpenAI's [announcement](https://openai.com/index/introducing-gpt-6-3-astra/) says human raters comparing websites built by 6.3 and 6.2 Astra preferred 6.3's in nearly four out of five comparisons.
- **Specs mostly unchanged.** A 1.05M-token context window, up to 128K output tokens, and a May 18, 2026 knowledge cutoff, all the same as GPT-6.2 Astra.

OpenAI also added a few new capabilities in ChatGPT, Codex, and the API with this generation:

- **Listening.** Audio goes into the model directly, so it can pick up tone and background sound instead of working from a transcript.
- **Watching video.** New video understanding lets the model revisit short segments of a video.
- **Persistent mode.** In Codex and the API, the model gets far more time than the highest reasoning level; OpenAI says a single problem can run for hours, sometimes more than a day.

GPT-6.2 Astra fell flat with many early testers. At this launch, Sam Altman acknowledged that people disliked parts of 6.2 ([Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)).

## What the First Benchmarks Say

**OpenAI's own results** (compared against Claude Opus 5.5, Claude Fable 5.2, and Gemini 4 Neon):

| Benchmark | GPT-6.3 Astra | Best competitor |
| --- | --- | --- |
| Terminal-Bench 4.1 (terminal coding) | 67.3% | 65.8% (Claude Opus 5.5 and Claude Fable 5.2, tied) |
| Vals Code Migration | 89.6% | 85.8% (Claude Fable 5.2) |
| Terminal-Bench-Science | 78.9% | 74.6% (Claude Fable 5.2) |
| Harvey Legal Agent | 17.5% | 7.2% (Claude Fable 5.2) |
| FrontierCode-AA 2.0 | 48.4% | 48.8% (Claude Fable 5.2) |

OpenAI leans hardest on cost: on Terminal-Bench it spends about $4.40 per task, versus about $14.30 for Claude Opus 5.5 and about $50 for Claude Fable 5.2.

**Independent testing from [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence):**

- An Intelligence Index score of 64, second only to Claude Fable 5.2 (65), ahead of Gemini 4 Neon (62), and 2 points above GPT-6.2 Astra.
- At max reasoning, about $6.10 per Intelligence Index task versus about $26.50 for Claude Fable 5.2, roughly a quarter of the cost. 6.3 Astra also uses about one-sixth as many output tokens as Fable.
- A 64% hallucination rate on knowledge questions (how often it answers when it should admit it doesn't know), up 5 points from GPT-6.2 Astra.
- Persistent mode scored 63, between the two highest reasoning levels, at 3x the cost of max. It improved on the FrontierCode-AA coding benchmark but scored lower than max on Terminal-Bench-Science.

In short: on most leaderboards it trades wins with Claude Fable 5.2 at a much lower cost, and its weak spot is reliability on knowledge questions.

## Our Test: Three Tasks Against GPT-6.2 Astra

We gave GPT-6.3 Astra and GPT-6.2 Astra the same three tasks, both at medium reasoning, run in parallel:

1. **Code:** Write a Python function that turns durations like "1h30m" or "2d4h" into seconds, with pytest tests. Besides the tests each model wrote, we prepared 21 of our own (valid input, letter case, spaces, repeated units, wrong order, negatives, decimals, and so on).
2. **Reasoning:** Schedule six people across six days under nine constraints, and say whether the answer is unique. We brute-forced it beforehand: there is exactly one solution.
3. **Long-document summary:** Given the full text of our post [MAGI-2 Is on Floatboat](/blog/magi-2), summarize it in five points, list every specific number in it, and name the weaknesses it describes, without adding outside information. (The source post is in English; all three prompts were in Chinese, so the answers were too.)

| Task | GPT-6.3 Astra | GPT-6.2 Astra |
| --- | --- | --- |
| Code | Passed all 21 of our tests; wrote 62 tests of its own; 15.8 s | Passed all 21; wrote 29 tests of its own; 9.7 s |
| Reasoning | Correct, with a proof of uniqueness and a constraint-by-constraint check table; 14.5 s | Correct, with a proof of uniqueness in four steps; 6.6 s |
| Summary | Every number traceable to the source, nothing invented; about 6,600 characters; 75.5 s | Every number traceable to the source, nothing invented; about 3,100 characters; 31.7 s |

Both models got all three tasks right. The difference was length: 6.3 Astra produced 1.7 to 2.9 times as much output on every task, with more thorough tests, an extra verification table, and a summary that listed nearly every number on its own line. Their output speed was similar (measured end to end, 56 to 61 tokens per second for 6.3 and 46 to 67 for 6.2), so 6.3 actually took longer per task, and we did not see the "25% faster" in this run.

We ran each task once, and results depend on load at the time, so this says little about overall speed. One practical takeaway: **if you want a shorter answer, say so**, for example "just the conclusion and key steps" or "no more than 10 tests."

## What to Watch Out For

A few points in OpenAI's [system card](https://deploymentsafety.openai.com/gpt-6-3-astra) matter for everyday use:

- **More likely to proceed without asking.** Compared with 6.2, it is more likely to keep going past warnings and to do things beyond what was asked, though OpenAI describes these regressions as mostly low-severity. In Floatboat it can edit files and run commands, so for important work, ask for a plan first.
- **Very strong cyber capability, with stricter limits.** OpenAI rates its cybersecurity capability at the top "Critical" level and applies stricter default restrictions to those requests, so legitimate security work may occasionally be refused.
- **Harder to jailbreak, fewer unnecessary refusals overall.** Both improved over 6.2 overall.

## When to Switch Models

- **Small everyday tasks:** Editing copy, answering a simple question, or batch-processing similar files is fine with a cheaper model like GPT-6.2 Sol.
- **Work where factual accuracy is critical:** For citation-heavy writing, ask for sources and also cross-check with another model.
- **When you need a fresh angle:** If it gets stuck on a hard problem, try Claude Opus 5.5. The two families have different strengths, and switching often gets you unstuck.

For background on the Astra line, see our earlier post on [GPT-6 Astra's specs and use cases](/blog/gpt-6-astra).

## Bottom Line

GPT-6.3 Astra is a "stronger at the same price" update: better terminal coding and frontend design than the previous version, a lower cost per task than other flagships, and ranked second on a third-party intelligence index. The trade-offs are longer answers and more confident mistakes on knowledge questions. In Floatboat, choose GPT-6.3 Astra in the model selector, define the finish line, set your boundaries, and let it carry a complex task from start to finish.

*Benchmark data comes from each source's public pages as of December 11, 2026. Our test was run the same day, once per task.*
