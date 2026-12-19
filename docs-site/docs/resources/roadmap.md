---
title: "glyf Roadmap"
sidebar_label: "Roadmap"
description: "What is coming to glyf, what is being considered, and what has shipped, in priority order."
---

import Link from '@docusaurus/Link';

# Roadmap

What is coming, what is being considered, and what has shipped. Nothing here
has a date: `glyf` has one maintainer, and an item moves when it is ready. The
order is the priority.

<p className="roadmapJump">
  Looking for what changed in a version you already have? Every release is
  written up in the <Link href="https://github.com/glyf-data/glyf/blob/main/CHANGELOG.md">changelog</Link> and
  on the <Link href="https://github.com/glyf-data/glyf/releases">releases page</Link>.
</p>

## Planned

Vote with a 👍 on the issue. The most wanted go first.

<div className="roadmapGrid">
  <Link className="roadmapCard" href="https://github.com/glyf-data/glyf/issues">
    <strong>AI summary of a dashboard</strong>
    <span>A short summary written at build time from each chart's rows and what changed since the last build, in the dashboard's AI panel. The demo dashboards show a hand-written one today.</span>
    <em>Discuss on GitHub</em>
  </Link>
  <Link className="roadmapCard" href="https://github.com/glyf-data/glyf/issues/137">
    <strong>Pipeline alerts</strong>
    <span>Alert conditions declared in dashboard YAML, checked against the query results at build time, and sent to Slack or a webhook.</span>
    <em>Discuss on GitHub</em>
  </Link>
  <Link className="roadmapCard" href="https://github.com/glyf-data/glyf/issues/139">
    <strong>Natural-language chart edits</strong>
    <span>Describe a change in words and get a reviewed pull request: the SQL diff, a passing build, and the visual diff attached.</span>
    <em>Discuss on GitHub</em>
  </Link>
</div>

## Being considered

Not committed to. Say so in [Discussions](https://github.com/glyf-data/glyf/discussions)
if one of these would change how you work.

<ul className="roadmapList">
  <li><strong>Watch mode.</strong> Rebuild charts and dashboards when a <code>.ggsql</code> file, a dashboard or <code>glyf.yml</code> changes.</li>
  <li><strong>Dashboard templates.</strong> Ready-made layouts to start from.</li>
  <li><strong>dbt docs on dashboards.</strong> Model, column and source descriptions from the manifest, shown beside the charts they describe.</li>
  <li><strong>Richer layout.</strong> Grid and chart sizing beyond column tracks.</li>
  <li><strong>Publish helpers</strong> for common static hosts.</li>
</ul>

<p className="roadmapAsk">
  <strong>Missing something?</strong> Describe the chart or the workflow you need.{' '}
  <Link href="https://github.com/glyf-data/glyf/issues/new?template=feature_request.yml">Open a feature request</Link>
</p>

## Shipped

<ol className="roadmapTimeline">
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.20.0">0.20.0</Link>
      <time dateTime="2026-10-19">19 October 2026</time>
    </div>
    <strong>Combo, funnel, treemap, waterfall and small multiples</strong>
    <p>Four new chart types: <code>DRAW combo</code> puts bars and a line on two axes, <code>DRAW funnel</code> shows conversion step by step, <code>DRAW treemap</code> sizes tiles by value, and <code>DRAW waterfall</code> walks a running total to its end. A <code>facet</code> role splits a chart into small multiples, and maps gain a <code>label</code> role and zoom. <Link to="/docs/charts">Browse the charts</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.19.0">0.19.0</Link>
      <time dateTime="2026-10-19">19 October 2026</time>
    </div>
    <strong>Maps and sankey charts</strong>
    <p><code>DRAW map</code> fills countries by a value or places points at a latitude and longitude, with the world's countries built in and your own TopoJSON when you need states or territories. <code>DRAW sankey</code> draws flows between stages. Every chart type now has its own page: <Link to="/docs/charts">browse the charts</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.18.0">0.18.0</Link>
      <time dateTime="2026-09-25">25 September 2026</time>
    </div>
    <strong>Charts you can embed in your own product</strong>
    <p><code>export.embed</code> publishes each chart's Vega spec so an application can draw it live with glyf-js, with its own theme and filters, and <code>bundle.json</code> now has a published JSON Schema. See it in <Link href="https://clanker.glyfdata.com">the Clanker demo</Link>, or <Link to="/docs/integrations/embedded-analytics">read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.17.0">0.17.0</Link>
      <time dateTime="2026-09-24">24 September 2026</time>
    </div>
    <strong>Charts that hold still, and diffs that say when the scale moved</strong>
    <p>glyf settles the ties an <code>ORDER BY</code> leaves, so a chart and a <code>LIMIT</code> come back the same every build. <code>glyf diff</code> names a rescaled axis before the marks that moved. <Link to="/docs/guides/visualisation-syntax#ties">Read about ties</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.16.0">0.16.0</Link>
      <time dateTime="2026-09-24">24 September 2026</time>
    </div>
    <strong>Filters as buttons, and alerts that say the data raised them</strong>
    <p>A filter can be a row of radio buttons or toggles that compare several values at once. An alert raised at build time is marked auto-triggered and names its rule, and dashboard pages now escape every piece of text they show. <Link to="/docs/guides/dashboard-yaml#filters">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.15.0">0.15.0</Link>
      <time dateTime="2026-09-24">24 September 2026</time>
    </div>
    <strong>Chart tools, and cards that show a fall as clearly as a rise</strong>
    <p>Every chart can be downloaded as a PNG or opened full screen, and a zooming chart starts with its zoom locked. Metric tiles show a coloured change, an alert can lead with its number as a status card, and a dashboard names its owner. <Link to="/docs/guides/dashboard-yaml#chart-tools">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.14.0">0.14.0</Link>
      <time dateTime="2026-09-24">24 September 2026</time>
    </div>
    <strong>Lineage full screen, and cards that say when a filter misses</strong>
    <p>Lineage opens as a full-screen view with every column coloured. A card a filter cannot touch is stamped "Not filtered", and one the filter empties "No data". The stylesheet link carries a content hash, so a cached stylesheet never meets a newer page. <Link to="/docs/guides/dashboard-yaml#filters">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.13.0">0.13.0</Link>
      <time dateTime="2026-09-23">23 September 2026</time>
    </div>
    <strong>Filters that filter, a theme switch, and lineage as a window</strong>
    <p>A dashboard filter is now a select: choosing a value redraws every chart whose rows carry the column, in the browser, from the rows the page already holds, and dims the charts it cannot touch, saying why. Every page has a light-and-dark switch remembered in the reader's browser; tags and the visibility pill carry a little colour; Lineage opens as a window over the dashboard. <Link to="/docs/guides/dashboard-yaml#filters">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.12.0">0.12.0</Link>
      <time dateTime="2026-09-23">23 September 2026</time>
    </div>
    <strong>Lineage on the dashboard</strong>
    <p>A <strong>Lineage</strong> button beside Source swaps the chart grid for a graph of the raw sources, the dbt models and the dashboard's charts. Click a model and the charts it feeds light up; click a chart and its path back to raw data does; drag to pan and scroll to zoom. Built from the chart artifacts alone, so an exported site carries it, and withheld under <code>export.row_data: exclude</code> like the compiled SQL. <Link to="/docs/guides/dbt-integration#lineage-on-the-dashboard">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.11.0">0.11.0</Link>
      <time dateTime="2026-09-23">23 September 2026</time>
    </div>
    <strong>Impact, a validate that asks the warehouse, and an MCP server</strong>
    <p><code>glyf impact fct_finance.margin</code> lists the charts and dashboards a model, a source or a column change reaches, saying on each line how sure it is; next to <code>glyf diff</code> it is the review a pull request wants. <code>glyf validate --execute</code> runs each chart's SQL with <code>LIMIT 0</code> and checks its columns, so a renamed column fails in CI rather than at build. And <code>glyf mcp</code> serves all of it to an AI agent over the Model Context Protocol: list, read, impact, validate and diff, never a build and never a row. <Link to="/docs/integrations/mcp">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.10.0">0.10.0</Link>
      <time dateTime="2026-09-23">23 September 2026</time>
    </div>
    <strong>Table chart, KPI tile, and a diff that says what moved</strong>
    <p><code>DRAW table</code> shows a query's rows as they are, sortable on the dashboard, and <code>DRAW kpi</code> shows one number with the change against a comparison value; neither is drawn, so <code>glyf diff</code> compares their rows and shows before and after side by side. For a bar, line or area chart the diff now says what happened the way the chart draws it, <code>bars: 12 gone (Partners)</code>, and draws this build's marks over the baseline's in grey. Underneath, glyf validates the chart block itself for every chart type and reads chart SQL with a parser that reports syntax errors with a position. <Link to="/docs/charts/table">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.9.0">0.9.0</Link>
      <time dateTime="2026-09-22">22 September 2026</time>
    </div>
    <strong>Visual diff</strong>
    <p><code>glyf diff</code> compares the charts of two builds and reports which changed, how much of each picture moved, and why: the query, the rows, the version, or the chart itself. It runs in a pull request, so a reviewer sees what a change does to the dashboards and not only the line of SQL that did it. <Link to="/docs/guides/visual-diff">Read the guide</Link>.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.8.0">0.8.0</Link>
      <time dateTime="2026-09-20">20 September 2026</time>
    </div>
    <strong>The same picture every build</strong>
    <p>A chart whose query left the row order undefined could draw differently on every build. glyf now orders those rows itself, and never touches a query that orders its own. Chart files are byte-identical between builds, which is what makes a visual diff exact.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.7.0">0.7.0</Link>
      <time dateTime="2026-09-20">20 September 2026</time>
    </div>
    <strong>Histogram, boxplot and heatmap</strong>
    <p>Three more chart types, and two example projects rebuilt on realistic data to show them. Fixed: row values left in SVG labels under <code>row_data: minimal</code>, and a starter chart from <code>glyf init</code> that failed validation.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.6.0">0.6.0</Link>
      <time dateTime="2026-09-03">3 September 2026</time>
    </div>
    <strong>Charts too large to draw</strong>
    <p>A chart with too many marks now fails with an error naming it, where it used to kill the build. A large line or area chart can be reduced to the marks its pixels can show, without changing the picture.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.5.0">0.5.0</Link>
      <time dateTime="2026-09-03">3 September 2026</time>
    </div>
    <strong>Your warehouse, and what a build publishes</strong>
    <p>Charts run on Snowflake, BigQuery, Trino and DuckDB through your dbt profile. Control over what a published site contains: row data modes, PII classification with deny or redact, a scan for unclassified personal data, and one build per audience. Every build records what it did.</p>
  </li>
  <li>
    <div className="roadmapTimeline__head">
      <Link className="roadmapVersion" href="https://github.com/glyf-data/glyf/releases/tag/v0.4.0">0.4.0</Link>
      <time dateTime="2026-08-29">29 August 2026</time>
    </div>
    <strong>Half the install</strong>
    <p>Two heavy dependencies removed, taking a clean install from 531 MB to 269 MB. Dashboard toolbar actions.</p>
  </li>
</ol>

<p className="roadmapJump">
  Earlier versions, and the full notes for these, are in the{' '}
  <Link href="https://github.com/glyf-data/glyf/blob/main/CHANGELOG.md">changelog</Link>.
</p>
