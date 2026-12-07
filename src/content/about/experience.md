---
title: Experience
description: Where the work has been tested — the Navy, warehouse routing, lending, cannabis compliance, e-commerce, consumer platforms, consulting and the lab.
order: 40
updated: 2026-12-07
tags: CV, employment, history
---

# Experience

The full role record runs from GISi in 2012 to Gibsunas Consulting today: GISi, Apto, Flowhub,
Shutterstock, Resideo and Gibsunas. The work inside those roles is not short. What follows is the
tested history rather than a list of stacks; the stacks and exact dates belong in the
[technical CV](/about/cv-technical).

## 2012–2014 — NSGEM, U.S. Navy (CNIC, worldwide installations)

Created by Sandrine Schultz, energy program manager at Commander, Navy Installations Command — the
project I'm proudest of. Over 62,000 facility billing statements were mapped to utility-level usage
across multiple time zones, and we shipped the Data Quality Score that told the reader how much of
each number to believe. The Energy Biggest Loser competition was scored on it; the program won the
International Special Achievement Award, and the Navy credited CNIC for standing out among more
than 100,000 organizations
([navy.mil](https://www.navy.mil/Press-Office/News-Stories/display-news/Article/2265327/from-the-shore-navy-installations-take-energy-initiatives-to-the-next-level/)).

This is where [user ease became a correctness property](/about/values): the score was part of the
product, not a footnote about it.

## 2014–2015 — agrig8.in

Genomic sorting applied to warehouse pick routing, inspired in college by a travelling salesman
weighted by product density. Abandoned on purpose, because I realized I did not know enough
discrete math to do it honestly. That reason is the artifact: see
[agrig8](https://github.com/james-gibson/agrig8).

## 2014–2016 — GeoMetri (acquired by Acuity Brands)

**GeoMetri — physical measurement tools for real-life visitors.** The public project record starts
in November 2013.

- **API migration:** managed `api/v0` → `api/v1`.
- **v1 system management:** implemented new features to aid system management through the v1 API.
- **SaaS API work:** provided API design and implementation support for GeoMetri's expansion as a
  SaaS product.
- **Prototype servers:** built them. The lead wanted data in RAM because it beat DynamoDB on reads.
  It did. It also removed durability, which was the only axis that mattered.
- **Product stack:** Node.js, Angular.js, socket.io, Leaflet and AWS DynamoDB.
- **Recognition:** migrating `api/v0` to `api/v1` and implementing the new v1 features earned
  GISi's Innovation Application Award at the 2014 ESRI partner conference.
- **Project record:** [James Gibson on LinkedIn](https://www.linkedin.com/in/jameswgibsonjr/).

## 2014–2016 — Apto

Worked as a lead with small cross-functional teams of designers, developers and stakeholders to
build new features and applications; trained new developers, reviewed code and managed product
promotions onto the Force.com platform. Source-driven deployment for a Salesforce managed package,
early 2016 — committed metadata, scripted deploy, a fixture repo to test the build step. Also the
year I learned that a commission engine can be arithmetically perfect and still be wrong, because
the hard part is not computing the residue, it is assigning it.

## 2016–2017 — Flowhub

Platform Architect from October to November 2016, then Director of Engineering and Product until
August 2017. Assessed the health of a Meteor/Mongo monolith; managed a team of 12 engineers and
product owners; oversaw four iOS applications, three Electron applications, two web applications
and a centralized API tracking millions of dollars in transactions daily; led the consolidation of
disparate stacks onto JavaScript.

Proposed the fix for purchase-limit looping before the Sweet Leaf raid: hash the license details,
verify the limit against a public ledger. Enforcement without identification. Sweet Leaf lost 26
licenses and three owners went to prison; their implicit defense was not that they did not know
where the flower went, it was that nobody had told them they were liable for treating sales like
alcohol purchasing. Also consolidated about a dozen production databases into one and began the
move off managed hosting onto Kubernetes.

## 2016–2019 — infrastructure

DesignOps by 2019; the chat-native deploy and incident habits earlier than the vocabulary for
them. Watched an etcd cluster lose quorum to an expired certificate, where the monitoring lived
inside the thing it monitored and could not report its own death — the same failure shape as
[checkable claims](/ideas/checkable-claims), with a pager attached.

Then a rebuild nobody had documented because the builder quit the same day: twelve hundred to two
thousand prototype deploys, brought back one at a time, while pre-scheduled user testing slipped
and 8 a.m. emergency calls with vendors like Rancher became routine. The cost of undocumented
systems is measured in the wages of the people rebuilding them: repairs, delays and the lost
window, at a Fortune 500 company — approximately seven to eleven million.

## 2017–now — Gibsunas Consulting, LLC

Platform Architect and co-founder. Managed multiple private npm packages and their pipelines;
designed a custom metrics tool tracking component adoption across hundreds of repositories; used
natural language processing and Go to build a self-service account-recovery and user-training
chatbot; migrated ES5 codebases to TypeScript for startups and enterprise clients; designed
self-documenting APIs; built custom home automation software. The consulting work overlaps the
full-time roles that follow.

## 2019–2021 — Shutterstock

Senior software engineer on the core e-commerce site and Express API. Built a prototype AppSync
GraphQL service to estimate the cost of replacing the Express API; migrated a Lerna React monorepo
of nearly 150 private npm packages to Nx; coordinated an international team of Nrwl contractors
through the migration with minimal impact on more than 60 daily contributors; ran Nx training and
mentoring; investigated a production memory leak. The full list is in the
[technical CV](/about/cv-technical).

## 2021–2024 — Resideo

Technical owner of a critical software platform in Resideo's ecosystem of consumer and
professional products. Platform engineering: CI/CD, a team of six, self-service developer
enablement, Sentry and OpenTelemetry, and stakeholder work across identity, marketing, customer
service, Salesforce/Informatica, cloud and SaaS billing. Graph engineering: a code-first federated
GraphQL system with 40+ subgraphs, 500+ types and 2,500+ fields across four GraphOS environments.
Node engineering: 1.3 million node modules reduced to 45 thousand without stopping delivery. The
detail is in the [technical CV](/about/cv-technical).

## 2025–now — the lab

Six Go services sharing one trust protocol: advertise over mDNS, verify capability before granting
a rung, refuse to display a peer you cannot attest. The composition is the point — protocol,
monitor, dashboard, orchestrator and a docs corpus, with the argument published before the
product. The public map of those systems is [le.plot](/work/le-plot); the projects are under
[work](/work) and the reasoning under [ideas](/ideas).

## Naval Shore Geospatial Energy Module

Separate from the energy work above: led system architecture and design of the client application.
Stack: Flex, AS3, .NET 4.5, Oracle. Covered by *ArcNews*, Summer 2013.

For the leadership view, see the [executive CV](/about/cv-executive).
