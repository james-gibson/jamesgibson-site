---
title: Lab status
description: A machine-readable status of the lab's MCP surfaces — reachability, trust rung, light totals — published daily as JSON.
order: 150
updated: 2026-11-27
tags: lab, operations
---

# Lab status

The lab runs several MCP surfaces — [adhd](/work/adhd), [smoke-alarm](/work/smoke-alarm),
[lezz.go](/work/lezz-go), [tuner](/work/tuner), [isotope](/work/isotope). This page is the
public, machine-readable answer to one question: which of them answered a probe, at what trust
rung, and what is red.

The data is a static file: [`/status.json`](/status.json). It is safe to fetch, cache and diff.
It carries its own `generated_at` and a `stale_after_seconds`, so a reader can decide whether to
trust it rather than assume it is current.

```json
{
  "schema": 1,
  "generated_at": "2026-11-27T08:27:49+00:00",
  "stale_after_seconds": 3600,
  "state": "live | partial | unreachable",
  "tools": [{ "name": "adhd", "reachable": true, "rung": 2, "lights": { "red": 2 }, "red": ["…"] }],
  "protections": { "observed": 11, "drift": 0, "unobserved": 0 }
}
```

## What is in it, and what is not

The file is a whitelist, not the lab's internal snapshot with fields removed. It carries:

- per tool: whether it answered, its trust rung, its light totals, and the names of the lights
  that are red;
- the protections the board observed, with counts of drift and of probes that did not answer;
- a rollup: how many tools were reachable.

It does **not** carry MCP endpoints, peer or listener addresses, error strings, or the lab's
notes. Those stay on the loopback overlay the board itself reads.

A tool that did not answer is `"reachable": false`, never `null` — so a consumer cannot read
"nobody looked" as "it is fine". A missing probe is a gap, not a pass.

## How it is produced

[fire-marshall](https://github.com/james-gibson/fire-marshall) probes the lab every half hour —
adhd's MCP, smoke-alarm's `/status`, the registry, and its own listener. That write lands in a
private overlay; a whitelisted projection is published to this site once a day, through the same
build gate as the rest of the site.

The daily cadence is deliberate. A static site cannot be fresher than its last deploy without
adding a live backend, and a status file that shows its own age is more useful than one that
claims to be live.

## The limit worth stating

The probe runs from the lab's own host. `"unreachable"` means that host could not reach the
surface — not that the surface is down everywhere, and not that a third party would see the same
thing. Treat it as a measurement with a timestamp and an origin, not as an uptime guarantee.
