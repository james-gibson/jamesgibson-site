---
title: Approach
description: Three operating standards — contracts, enablement and ownership — and the failure each one prevents.
order: 20
updated: 2026-11-28
tags: standards, leadership
---

# Approach

These are the conditions I need to do the work, written as rules that can be broken. Each one
names the failure it prevents.

## Architecture: interfaces are contracts, not suggestions

If the documentation, the spec and the runtime behaviour can silently disagree, the system is not
finished. A boundary is real when a change on one side breaks the build on the other — an
addressed presupposition, not a convention everyone is expected to remember.
[The lint rule](/ideas/lint-rule) is what happens when the seam is left to convention.

## Self-service developer enablement: zero magic, explicit failure

Heavy scaffolding hides the build until it breaks. I prefer a workflow a new engineer can read end
to end: plain git, a build that verifies itself, and failure modes that are explicit and
reproducible. Enablement is measured by how quickly someone else can change the system without
asking me.

## Technical leadership: no handoff theatre

Product direction, customer reality and system trade-offs belong in the same room. One owner
carries an ambiguous 0-to-1 problem to a production invariant; splitting those decisions across a
handoff is how a correct design becomes an unusable one. Conway's law describes the boundary; it
is not permission to stop designing it.

## What this site is not

It is not a claim of certification and it does not describe a product to buy. It is a readable
summary of the work, with the source where it exists. The projects under [work](/work) are public;
you can check the claims there against the repositories.
