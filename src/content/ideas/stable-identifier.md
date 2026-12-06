---
title: The stable identifier
description: A dated record that the load-bearing assumption behind proof analysis — stable declarative ids — is one I documented in 2025 and 2026, before a December 2026 paper stated it.
order: 15
updated: 2026-12-05
tags: ids, provenance, arxiv
---

# The stable identifier

In September 2025 I started [local-time](/work/local-time) around a single idea: **stable
declarative ids**. The repository's description says so in as many words — "epochs, keyframes and
cross-universe references, with stable declarative ids." The contract, written out in
[local-time#151](https://github.com/james-gibson/local-time/issues/151), is that an id carries
**addressability, not existence or charge**. Deleting a thing does not invalidate its name. A
reference means something only while the id stays put.

The idea is older than the repository. At NSGEM in 2012, designing an *in the list / not in the
list* filter over every property the Navy holds, the real question was where the identity hierarchy
ends — `IWorld`, `IRegion`, or `ISolarSystem`. A model that large has to pick a top, and the pick
has to be honest: there is a Space Force now, so a moon facility is not far-fetched. The joke was
always in the billing — the military charging for light on the moon. The question underneath was
narrower: was the id good enough for *this* schema version and *this* specific contract? It was. An
id is never good in the abstract — only good for a declared context. In 2016 I met it twice. A
commission engine can be
arithmetically perfect and still be wrong — the hard part is not computing the residue, it is
**assigning** it; thirds of a cent do not divide, and [someone has to own the
remainder](/about/values). At Flowhub I proposed the fix for purchase-limit looping before the
Sweet Leaf raid: [hash the license details and verify the limit against a public
ledger](/about/experience) — enforcement without identification. Same problem both times: stable
ownership of a record, and the id that names the owner. local-time is where I finally gave the
abstraction a name.

The contract is visible in code. [challenger.ts](https://github.com/james-gibson/local-time/blob/main/src/config/universes/nasa/challenger.ts)
records STS-51L under one id — `nasa:challenger:1986` — with `aliases` (`Challenger`, `STS-51L`,
`Space Shuttle Challenger disaster`) that all resolve to it, a `realityAnchor` pointing at the real
event by id, and `connections` to parent and child universes by id. One comment beside the keyframe
tags states the reason in a sentence:

> a renamed tag would silently empty the result rather than fail loudly.

The id is what makes silent failure impossible. A lookup that survives a rename is the bug, not a
convenience.

[42i](/work/isotope) is built against that. Measuring how far a claim has departed from nominal
presupposes a declared origin and a stable identifier to measure against. You cannot trace a claim
backward, deduplicate it, or say whether it moved, unless the thing it is about has a name that
does not move.

None of this was a notebook entry. The lab's core — [lezz.go](/work/lezz-go) (the host),
[smoke-alarm](/work/smoke-alarm) (the alarm), [isotope](/work/isotope) (the 42i trust lattice),
[lab-safety](/work/lab-safety) (the printed record) — dates to April 2026 and talks to itself over
mDNS, with [skillz](https://github.com/james-gibson/skillz) as the CLI that installs and runs it.
[le.gume](https://james-gibson.github.io/le.gume/), the site that publishes the checkable-claims
model itself, dates to 12 November 2026 — before the proof release and the paper. The stable id is
not a position I argued for; it is the thing that keeps those systems honest.

I wrote this down while it was still an argument, not a paper. Dated records:

- [isotope#9](https://github.com/james-gibson/isotope/issues/9) (16 Oct 2026) — dedupe by node
  identity, not by report, so `F = ⌊(N−1)/3⌋` is counted over distinct nodes.
- [isotope#12](https://github.com/james-gibson/isotope/issues/12) (18 Oct 2026) — state the
  agreements the model presupposes (shared zero, direction, rotation) rather than restate its
  axioms.
- [local-time#151](https://github.com/james-gibson/local-time/issues/151) (18 Oct 2026) — the id as
  a recording contract, not a prediction.
- [42i-prep plan-store](https://github.com/james-gibson/local-time/blob/f0dc4c152e3e44e674e805edb168c130efbffcbf/.opencode/skills/42i-prep/references/plan-store.md)
  (14 Oct 2026) — a step is done when its gate holds, not when it feels done.

On 1 December 2026, [arXiv:2612.00887](https://arxiv.org/abs/2612.00887) — a Stanford analysis of
the Alpöge–Claude Lean proof of the Riemann hypothesis — set out a reusable method for auditing a
large formal proof (§9). It does not mention me or any of this work, and I am not claiming it
should. What I am recording is that the method's foundation is the same load-bearing assumption,
stated in its own terms:

- **fix an edition and trace the targets** — a claim is only traceable against a fixed, named
  edition;
- **join answers by stable declaration ID** — the paper's phrase for the same requirement;
- **deduplicate editions of the same example** — the same move as isotope#9;
- **name residual hypotheses, and publish enough for a second reader to disagree precisely.**

Those are not mine in any ownership sense. They are the kind of discipline that two people who
care about checkable claims arrive at independently. The part I can date is that I was already on
it — same premise, same moves (a stable id, dedupe by identity, a checkable gate for "done") — in
September 2025 and October 2026, before the proof was released on 20 November 2026 and before the
paper.

The same question runs through my own work at every scale. [le.go](https://james-gibson.github.io/le.go/)
treats a citation as the event — a spoken remix grant anchored to its own clock, so its meaning does
not drift with the medium that plays it. The alarm cluster's scale tests are scale-invariance tests:
does the id keep holding as the membership grows? The stable-id question is not only a programming
question, an internet question, or a science question. It is a problem everywhere.

[The thesis](/ideas/checkable-claims) is the long version: an answer has to carry enough of its own
provenance that a third party can tell when the premise moved. A stable id is the first half. This
page is where that premise is dated.
