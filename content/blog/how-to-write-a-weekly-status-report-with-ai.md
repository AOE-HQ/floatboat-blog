---
title: "How to Write a Weekly Project Status Report with AI When the Notes Disagree"
seoTitle: "AI Weekly Status Report: A Worked Example and Reusable Prompt"
seoDescription: "Turn tickets, test results and meeting notes into a weekly project report. Catch a launch at risk, separate plans from approvals and write a decision request."
description: "A ticket says done, the test log shows two failures and a meeting note suggests Monday. Follow one project from five conflicting records to a short status update that tells the product lead exactly what needs a decision."
slug: "how-to-write-a-weekly-status-report-with-ai"
date: "2026-12-17"
author: "Kostja"
category: "Skills"
contentType: "guide"
cover: "/blog/images/how-to-write-a-weekly-status-report-with-ai/og-en.webp"
locale: "en"
draft: false
---

The ticket says “done.” The product lead wants to know whether ten pilot customers can export their data. Those two statements can coexist with a third one: **at 2 p.m. the release log showed zero pilot accounts enabled**.

To write a weekly status report with AI, give the assistant last week’s promise and the records that could prove it happened. Ask it to check each claim before drafting the summary. Then put the decision you need at the top, where someone reading between meetings can act on it.

Here’s a fictional Friday afternoon on the Atlas team. You can copy the five records below, run the prompt in a fresh conversation, and compare the result with the finished report. The exercise has a useful failure test. If your assistant announces a Monday launch, it has turned a suggestion into a commitment.

## Start with the question someone will ask on Monday

Last Friday, Atlas planned to enable self-service CSV exports for ten pilot accounts by December 11. Lin, the product lead, has a customer call coming up. The question Lin needs answered is simple. Can those customers use the export today, and what should the team tell them if they can’t?

Write that question at the top of your working notes. It tells the assistant what counts as evidence. A merged change proves something about the software. A test run tells you what the team checked. Only a record of access can tell Lin how many customers actually received the feature. Each source earns a place in the report by answering a different part of the question.

An ordinary [project status template](https://asana.com/templates/status-report) gives you places for accomplishments, blockers and next steps. Before filling them in, add two details that a blank template rarely settles for you. Identify the person who can make the next decision and the latest time their answer will still be useful. A recommendation that arrives after someone has already promised a date to a customer has little practical value.

For Atlas, the reporting period is December 7–11, 2026. Freeze the evidence at 3 p.m. Beijing time on Friday. Lin needs to decide by 4 p.m. whether to notify the pilot customers of a delay and give them a new update after Monday’s retest. The engineer expects to deliver a candidate fix by 5 p.m. That leaves an hour between the decision deadline and the deadline for delivering a candidate fix.

## Give the assistant five records it can tell apart

Make a working copy of the relevant excerpts. Keep each date, the person or system responsible for the statement, and a short identifier. The labels below are local to this exercise. In a real report you might use a ticket number, a test run ID or the name of a dated file so a reviewer can find the underlying evidence.

| ID | Source | What it actually says |
|---|---|---|
| S1 | Dec 7, engineering ticket | CSV export change merged. Ticket closed. |
| S2 | Dec 9, QA run | Ten of twelve checks passed. Two timezone boundary cases omitted rows. |
| S3 | Dec 10, meeting notes | Someone proposed opening access on Dec 14. No approval recorded. |
| S4 | Dec 11, 2 p.m., release log | Zero of the ten pilot accounts have access. |
| S5 | Dec 11, team commitments before cutoff | Chen will provide a candidate fix by 5 p.m. Friday. Mei will rerun the two failed checks at 10 a.m. Monday, Dec 14. |

If you keep this in a [Markdown table](/blog/markdown-table-how-to), a teammate can correct a row without rewriting the report. Keep last week’s target above the table. Otherwise the assistant can describe everything that happened and still miss the fact that a deadline is at risk.

Read S2 and S4 together. Ten checks passed, and ten accounts were due to receive access. An assistant that compresses those into “ten customers passed testing” has invented a relationship between two unrelated counts. Include the unit every time you type a number. For the same reason, resist the temptation to convert ten passing checks into a percentage complete. Missing rows at a timezone boundary could make every exported file suspect, even if most cases passed.

The time on S4 matters as much as the count. You can say the release log showed zero accounts at 2 p.m. You cannot tell from that entry alone what happened at 2:45. If the decision depends on the exact state at the cutoff, ask the release owner for a fresh reading. In the meantime, preserve the timestamp instead of rounding it up to the time of the report.

In [Floatboat’s Agent Workspace](/agent-workspace), you can put the excerpts in an authorized project folder and ask the agent to write a separate draft there. Give it a file such as `atlas-dec-11.md` and a distinct output name such as `atlas-dec-11-review.md`. Keep customer names, private messages and unrelated exports out of the folder. You can also paste the same reduced notes into a chat. The exercise needs no connection to a ticketing system or mailbox.

## Ask for a claim check before you ask for prose

A polished paragraph makes small changes in certainty hard to spot. Give the assistant a first pass in which its entire job is to say what you can defend. Stop there and inspect its answers before asking it to write for Lin.

Copy the table and the previous target into the same request as this prompt. Replace the bracketed details when you use it for your own team.

```text
Prepare a weekly project update for [Lin, product lead] about [Atlas CSV export].
Use only the records below. Do not contact anyone or edit source files.
Period: [Dec 7–11, 2026]. Cutoff: [Dec 11, 15:00 Beijing time].
Previous target: [enable ten pilot accounts by Dec 11].
Decision needed: [by 16:00, should we send a delay notice and update
customers after Monday's retest?]

First return a review table. For each claim, give the source ID, time,
unit, and what it establishes. Distinguish completed work, observed
customer access, proposals, commitments and missing evidence.
Flag any conflict that would change the decision. Stop for my review.

After I confirm the facts, write a decision request followed by
Progress, Plans and Problems. Keep the report under 120 words.
Preserve owners and times. Do not invent an approval, a new release
date or a cause. Put unresolved verification questions outside the report.

Records:
[paste dated notes here]
```

The stop is deliberate. If the first answer looks like an email ready to send, ask again for the review table alone. You want a chance to remove an unsupported sentence before it becomes the premise for the rest of the draft.

### Check which record can settle each claim

Start with the most expensive sentence to get wrong. In this example it’s the launch date. S3 establishes that someone proposed Monday. S5 gives Monday a specific time and a named owner. Read together, they sound persuasive. But Mei owns a retest. The notes say nothing about who can authorize a release or whether a passing result would be sufficient. A credible draft should attach 10 a.m. to Mei’s work and leave the release date open.

A useful correction to the assistant would be, “Keep Monday in Plans only for the retest. Move customer access to Progress with the release log timestamp. Ask me if you need an approved opening date.” That gives the model a precise change to make. Asking it to “be more accurate” leaves it to guess which statement bothered you.

Now imagine S4 is missing. A cautious assistant might say that nobody received access because two tests failed. That would still be a guess. A team could have opened access to a limited group before seeing the results. Replace the count with “Pilot access unconfirmed” and ask the release owner for the account count and observation time. You can finish the engineering update while waiting, but Lin should see that the customer question remains unanswered.

If two release logs disagree, verify whether they describe the same environment and the same set of accounts. A staging flag can show ten enabled while the production flag shows zero. If both records refer to production, ask whether one captured a rollback. Keep both timestamps until someone can explain the sequence. Automatically taking the newest file can fail when an older export was uploaded later.

## Turn the findings into a report Lin can use

Anthropic’s [3P example](https://github.com/anthropics/skills/blob/main/skills/internal-comms/examples/3p-updates.md) organizes a short team update around progress, plans and problems. For Atlas, put one decision request ahead of those three sections. This is an adaptation for Lin. If you use the Skill’s strict template, keep its emoji, team name and dates on the first line and put the decision request in a separate cover message. It lets Lin answer the question without having to reconstruct a recommendation from the engineering notes.

Here is a possible draft after reviewing the five records. All times are Beijing time.

> **Atlas CSV export · December 7–11, 2026**
>
> **Decision by 4 p.m. Friday:** Lin, should we notify the ten pilot customers of a delay today and update them after Monday’s retest?
>
> **Progress:** The code merged. Friday’s 2 p.m. release log showed 0 of 10 pilot accounts enabled against today’s target of 10.
>
> **Plans:** Chen will provide a candidate fix by 5 p.m. Friday. Mei will rerun the two failed checks at 10 a.m. Monday, December 14.
>
> **Problems:** Two of twelve checks dropped rows at timezone boundaries. We have no approved release date.

Look at what disappeared. The suggestion in Thursday’s notes no longer competes with the actual Monday appointment. The report keeps the customer impact and gives Lin a choice while there’s still time to make it. An internal reviewer can find S3 in the working copy if anyone asks where Monday’s rumored launch came from.

The decision request also avoids promising that the fix will work. Lin can authorize a delay notice before Chen delivers anything. If Lin says yes, the team still needs to write and approve the customer message, choose a sender and verify the recipient list. Treat that as a separate [follow-up task](/blog/ai-follow-up-automation). A summary of an internal discussion is a poor substitute for a message addressed to a customer.

### Change the report when the reader changes

Mei needs a different excerpt from the same evidence. Give her the two failing case IDs if you have them, the build to retest and the expected rows on either side of the timezone boundary. Our five records omit those details. The next useful output for her would be a request for the test log and candidate build identifier. Expanding the executive paragraph into a longer paragraph won’t supply either one.

For a customer, strip out internal names and the discussion of an unapproved date. Once someone authorizes a message, a draft might read, “Your CSV export is still unavailable. We found a case where exported rows can be missing. We’ll update you after the next test on Monday.” Before sending even that short note, check that someone has accepted responsibility for the Monday update. A promise to communicate can create a deadline of its own.

For a standing review meeting, carry the unanswered question into the [meeting brief](/blog/ai-meeting-preparation) alongside the latest release record. Ask participants to decide who can authorize access after a passing retest. That question survives even if the technical defect disappears over the weekend.

## Test the workflow before making it a Friday routine

Run the report a second time in a clean conversation with S4 removed. Then restore S4 and change the proposed opening date in S3 to Tuesday. The first change should remove the access count. The second should leave the confirmed Monday retest untouched. These are quick ways to find out whether the assistant is following the records or simply repeating a convincing story from the previous draft.

Try one more change that often trips up recurring work. Leave the input folder empty except for last week’s report. The assistant should identify the missing evidence and stop. If it congratulates the team on finishing last week’s plans, revise the instructions to require dated observations for every completed item. A persistent conversation can make stale assumptions especially hard to notice. Keeping decisions in a dated file also helps when [a new session lacks the old context](/blog/why-ai-forgets-between-sessions).

Once the checks work, save the prompt, the input layout and an example of an acceptable report separately from the live notes. In Floatboat, a reusable Combo Skill can capture the preparation steps. Keep the current reporting period, names, evidence and decision deadline in each week’s input. Reusing the date from a successful test is an easy way to send a perfectly formatted report for the wrong Friday.

If you prefer working with Claude Code, the [Internal Comms Skill guide](/skills-marketplace/anthropics/internal-comms) explains how to choose the right communication format and supply material to the host. You can still use the claim check above before requesting a 3P draft. Installing a writing skill does not grant access to your team’s private conversations. A pasted set of approved excerpts is enough to start.

For a recurring workflow, schedule the preparation early enough to ask a person for a missing record. Keep distribution manual until you know who reviews the draft and what happens when the input is incomplete. When [turning repeated work into an agent task](/blog/how-to-build-ai-agents-for-repeated-work), the most useful test may be a week in which the agent correctly declines to produce a confident report.

### Close the loop on the previous decision

On Monday, open Friday’s report beside the retest result. If both cases passed, record the build and the time. Then look for a separate release decision and a fresh count of enabled accounts. A green test run can close the defect question while the customer access question remains open.

Carry forward the smallest unresolved question. If the release record shows six enabled accounts, next Friday’s comparison starts with six of the original ten. Ask what happened to the other four before accepting a revised target. If the pilot scope changed, keep the date and owner of that decision so the next report can explain why the denominator moved.

You can apply this check to your own notes right now. Underline the sentence that would cause someone to make a promise outside the team. Find the record that supports its verb, number and date. If you can’t find it, turn the sentence into a question for the person who can answer it. That question may be the most valuable line in the entire update.
