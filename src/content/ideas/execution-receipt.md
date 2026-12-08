---
title: The execution receipt
description: Eighteen PRs across thirteen repositories in 2h 08m for $1.31 of recorded agent time — what the estimate got wrong, and what the gates actually caught.
order: 25
updated: 2026-12-08
tags: process, verification, cost, planning, receipt
---

# The execution receipt

A plan was written before the session started. This page is the receipt for executing it: **18
merged PRs across 13 repositories**, **2h 08m 14s**, and **$1.310494** of recorded agent time.

This is a recorded session charge, not an invoice. It excludes GitHub Actions, Pages, human time and
any external infrastructure.

## Estimate vs actual

An earlier estimate was wrong by an order of magnitude, in both directions at once:

| | Estimate | Actual | Error |
|---|---:|---:|---:|
| Wall time | 14–25 h | **2h 08m 14s** | 7–12× too high |
| Cost | $5 floor / $25 ceiling | **$1.310494** | 4–19× too high |
| Implied hourly | $0.23/h | **$0.61/h** | 2.6× too low |

The estimate priced work that had already been done — reading the pages, deciding the fixes, checking
the results. Ten turns of diagnosis happened before execution started. The execution was mechanical
because the list was unambiguous.

**The mistake was treating “diagnosis complete” as “work not started.”**

The rate error is simpler. `$0.23/h` came from a cache-heavy session. This one was output-heavy —
178,618 output plus 160,053 reasoning tokens — and output costs more than cache reads. **Cost per hour
is not a constant.**

## What the receipt cannot support

Two claims were retracted after the numbers were checked:

- **The “108× cache read” story.** This fully scoped session ran at **305×** (380,502,784 /
  1,246,959). The ratio tracks context growth across turns, not planning discipline. It is not
  evidence about planning.
- **“Unpriced findings are a vibe.”** The process audit is priced now; the implication that the
  work had not been done was unfair.

## What survives arithmetic

- **18** merged PRs: P1–P10, one audit fix, and P11–P16 with P13 split into two.
- **13** repositories: local-time, le.gume, isotope-pinbaal, le.zz, le.gume-energy, le.railhead,
  42i, le.map, lemon-extract, le.plot, zaphood, le.critic and jamesgibson-site.
- **1,446 distinct tests**, run four and eight times respectively, with **56 skipped** and
  **5,880 executions**.
- **0** admin or force-merge bypasses.
- **126** verification-bearing shell commands.
- **5** negative-control self-tests.
- **40** `git diff --check` runs.
- **3** build-gate failures found and fixed, plus one CI audit gate that was fixed separately rather
  than bypassed.

Per merged PR: **$0.0728** and about **7 minutes** of wall time, with no gate opened by hand.

That is the useful part: once the checking is automated, the marginal cost of careful work is near
zero. The expensive part is deciding what to check.

## The number not to lead with

**5,880 test executions** is arithmetically true and rhetorically misleading: 1,422 tests run four
times plus 24 run eight times. Say instead:

> **1,446 distinct tests, four and eight runs respectively, 56 skipped, 5,880 executions.**

Same fact, no multiplication dressed as volume.

## The best artifact

The extractability guard is the one to lead with. Every defect found across the estate was the same
layer — values computed in the browser, headings concatenated by extraction. The guard converts that
layer from human-checked to build-checked. That is the difference between fixing six pages and fixing
the class.

## What is still open

The execution receipt is not the same thing as a finished portfolio.

- `that-train-dashboard` is not in the `le.gume` seeds index; `le.plot` still carries it as a seed.
  Say “same content contract”, or add it to the intended index.
- `lab-safety` is only claimed at the tested half; the framing lives in external CV/link text, not in
  the one-page CV guard.
- The deterministic-ID page was not written. The claim was dropped rather than overclaimed; the page
  can come later.

No application was submitted.
