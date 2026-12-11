---
title: Corporate Sustainability Intelligence
summary: A benchmark of 117 global companies’ sustainability disclosures, where every value is traced to a page in the source report.
tags: [Sustainability, Tools]
kind: case-study
order: 1
featured: true
builtWith: [Next.js, TypeScript, SQLite]
github: https://github.com/prathapP17/Company-Sustainability-Benchmark
availability: Runs locally, with no public demo yet.
cover: ../../assets/projects/csi-dashboard.png
coverAlt: Dashboard of Corporate Sustainability Intelligence showing 117 companies, 2,815 disclosed values with sources, and a map of company headquarters.
glance:
  - { label: Role, value: Product owner and researcher, AI-assisted build }
  - { label: Companies, value: '117' }
  - { label: Disclosed values, value: '2,815' }
  - { label: Hand-checked values, value: '184' }
  - { label: Precision, value: 44.4% → 90.8% }
  - { label: Recall, value: 36.4% → 58.7% }
---

## The problem

Companies’ sustainability reports are long, inconsistent and hard to compare. Numbers get quoted without the context that makes them comparable.

## What it does

It benchmarks the sustainability disclosures of 117 large companies in five peer groups: technology hardware and semiconductors, software and IT services, autos and industrials, consumer staples, and energy and chemicals. For 106 of them, all eight core metrics are researched for the latest reported year. Every value cites its source report and page. Users can compare companies, view peer benchmarks, track targets, read a transparency checklist and export data with its sources.

## The key rule: no unverified numbers

Values extracted from uploaded reports pass an evidence gate. A value can only be approved if its wording and number can be found again in the stored page text. Otherwise it is blocked.

The curated data follows the same rule. A checking script confirms that every reported number, and its quoted wording, appears on the cited page of the source report. Where a company’s report could not be downloaded, the gap is recorded rather than filled.

![Comparison table showing Scope 1 and Scope 2 emissions for several companies side by side, each value linked to its source page, with rows flagged where values are not directly comparable.](../../assets/projects/csi-compare.png)

## Result

On a hand-checked set of 184 values, tightening extraction raised precision from 44.4% to 90.8% and recall from 36.4% to 58.7%.

## My role

- Defined the problem and requirements.
- Researched the domain and data sources.
- Personally verified the curated company values.
- Set the no-fabrication and evidence rules.
- Reviewed and accepted each build phase.

The code was written mostly by AI coding agents (Claude Code) working to my specifications.
