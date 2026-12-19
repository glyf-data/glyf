---
title: "glyf CLI Reference"
sidebar_label: "CLI Reference"
description: "Every glyf command and option: init, doctor, list, validate, impact, render, dashboard, export, build, serve, diff and mcp."
---

# CLI Reference

The CLI entry point is:

```bash
glyf
```

When working from this repository, use:

```bash
uv run glyf
```

Print the installed version with `glyf --version` (or `-V`). Installation
options are covered in the [installation guide](../get-started/installation.md).

## High-level commands

| Command | Purpose |
| --- | --- |
| `glyf init` | Scaffold glyf config, starter chart, and dashboard files. |
| `glyf doctor` | Check whether a project is ready for glyf workflows. |
| `glyf build` | Run the full glyf artifact pipeline and export a static site. |
| `glyf serve` | Serve the exported static dashboard site locally. |
| `glyf diff` | Compare this build's charts with an earlier build and report what changed. |
| `glyf impact` | List the charts and dashboards downstream of a model, a source or a column. |
| `glyf mcp` | Serve the project to an AI agent over MCP. |

## Low-level commands

| Command | Purpose |
| --- | --- |
| `glyf list` | List discovered ggsql project files. |
| `glyf validate` | Validate discovered files and manifest refs. |
| `glyf render` | Generate compiled SQL and chart artifacts. |
| `glyf dashboard` | Generate static dashboard HTML from rendered chart artifacts. |
| `glyf export` | Copy generated outputs into a publish-ready static site folder. |

## Per-audience options

`build` and `render` accept three options for building one artifact per
audience. See [where to run builds](../guides/where-to-run-builds.md#building-one-artifact-per-audience).

| Option | Description |
| --- | --- |
| `--target`, `-t` | dbt profile target to run the queries as. It names the warehouse identity, so its role decides what the artifacts can contain. Requires `execution.backend: dbt`; with any other backend the command fails rather than ignoring it. |
| `--select`, `-s` | Build only the dashboards matching a selector (`tag:NAME`, `name:NAME`, or a bare dashboard name) and the charts they use. Repeat for a union. A selector matching nothing is an error. |
| `--output-dir` | Write artifacts here instead of `output_path`, with `compiled/`, `charts/`, `dashboards/` and `site/` beneath it. Overrides the individual path keys in `glyf.yml`. |
| `--log-json` | Append this build's provenance record to a [JSON Lines](https://jsonlines.org) file, one object per build, failures included. See [what a build records about itself](./configuration.md#what-a-build-records-about-itself). |

## Shared options

Most commands support:

| Option | Description |
| --- | --- |
| `--project-dir`, `--project`, `-p` | Path to a dbt project. Defaults to the current directory. |
| `--config` | Path to `glyf.yml`. Defaults to `PROJECT/glyf.yml` if present. |

## Recommended workflow

For a new dbt project, scaffold starter files first:

```bash
glyf init --project-dir path/to/dbt_project
```

Then run dbt and build the exported site:

```bash
uv run glyf doctor --project-dir examples/simple_dbt
uv run glyf build --project-dir examples/simple_dbt --zip
uv run glyf serve --project-dir examples/simple_dbt
```

`glyf` is artifact-driven, not dbt-runtime-driven. Run dbt first so the
manifest and relations exist before you call `glyf`.

## Low-level control

Use the lower-level commands when you want to debug or script specific pipeline
steps:

```bash
uv run glyf validate --project-dir examples/simple_dbt
uv run glyf render --project-dir examples/simple_dbt
uv run glyf dashboard --project-dir examples/simple_dbt
uv run glyf export --project-dir examples/simple_dbt --clean --zip
```

## Example Output

<div className="cliReferenceExamples">

Run dbt first so `target/manifest.json` and project relations exist:

```bash title="Prepare dbt artifacts"
uv run dbt build --project-dir examples/simple_dbt --profiles-dir examples/simple_dbt
```

### `init`

Use `init` inside a dbt project to create the standard glyf config, starter `.ggsql` file, and dashboard YAML.

```bash title="Command"
glyf init
```

Example prompts:

```text title="Prompts"
Starter chart name [monthly_revenue]:
Starter dashboard name [executive]:
dbt model ref for the starter chart [fct_revenue]:
Starter chart title [Monthly Revenue]:
Starter chart type [line]:
```

Example output:

```text title="Output"
Initialized glyf in .
✓ wrote glyf.yml
✓ ensured visualisations/
✓ wrote visualisations/monthly_revenue.ggsql
✓ ensured dashboards/
✓ wrote dashboards/executive.yml

Next steps:
  dbt build
  glyf doctor
  glyf build
  glyf serve
```

### `doctor`

Use `doctor` to check whether the dbt project has the required config, manifest, chart files, dashboard files, and output directories, and whether the execution backend can actually be reached.

This is the check to run first against a new warehouse. For `backend: dbt` it resolves the profile and target the project would connect with, reports whether that warehouse's driver extra is installed, and then proves the connection with a `select 1`. Credentials, network routes and auth flows are exercised here rather than part-way through a build.

```bash title="Command"
uv run glyf doctor --project-dir examples/simple_dbt
```

Example output:

```text title="Output"
Project: examples/simple_dbt
[OK] uv: uv executable found
[OK] config: loaded glyf.yml
[OK] dbt_project.yml: found dbt_project.yml
[OK] manifest.json: found target/manifest.json
[OK] visualisations: found 5 .ggsql file(s)
[OK] dashboards: found 2 dashboard YAML file(s)
[OK] visualisation files: 5 .ggsql file(s) discovered
[OK] dashboard files: 2 dashboard YAML file(s) discovered
[OK] execution backend: using backend 'duckdb'
[OK] execution probe: select 1 succeeded
[OK] output directory: found target/glyf
[OK] compiled directory: found target/glyf/compiled
[OK] charts directory: found target/glyf/charts
[OK] data directory: found target/glyf/data
[OK] normalized data directory: found target/glyf/data/normalized
[OK] vega data directory: found target/glyf/data/vega
[OK] dashboards output directory: found target/glyf/dashboards
[OK] site directory: found target/glyf/site
```

Against a real warehouse the execution checks name what they resolved, so a
failure says which profile and target were tried:

```text title="Output"
[OK] execution backend: using backend 'dbt'
[OK] dbt profile: profile 'analytics' target 'prod' (type: snowflake)
[OK] warehouse driver: 'adbc_driver_snowflake' driver installed
[OK] execution probe: select 1 succeeded
```

### `list`

Use `list` to see the `.ggsql` files, dashboard YAML files, and dbt models discovered from the manifest.

```bash title="Command"
uv run glyf list --project-dir examples/simple_dbt
```

Example output:

```text title="Output"
Project: examples/simple_dbt

GGSQL files (5)
  - visualisations/revenue.ggsql
  - visualisations/revenue_area.ggsql
  - visualisations/revenue_by_region_bar.ggsql
  - visualisations/revenue_scatter.ggsql
  - visualisations/revenue_share_pie.ggsql

Dashboard YAML files (1)
  - dashboards/executive.yml

Manifest: target/manifest.json
Models (1)
  - fct_orders -> "simple_dbt"."main"."fct_orders"
```

### `validate`

Use `validate` before rendering to catch parser errors, unresolved dbt refs or sources, and dashboard references to missing chart names.

```bash title="Command"
uv run glyf validate --project-dir examples/simple_dbt
```

Example output:

```text title="Output"
Validation passed
✓ validated project structure
✓ loaded manifest
✓ validated GGSQL files (5)
✓ validated dashboard specs (1)
✓ validated dashboard chart refs
```

Those checks read files and never touch the warehouse, so they cannot tell
whether a query runs or whether the column a chart binds is one the query
returns. `--execute` asks: it runs each chart's SQL with `LIMIT 0` on the
configured backend and checks the returned columns against the chart's
`VISUALISE` mappings. No rows are fetched, so it is safe on a runner outside
the warehouse's boundary. It is the check `glyf build --validate` makes,
without the rest of the build.

```bash title="Command"
uv run glyf validate --project-dir examples/simple_dbt --execute
```

```text title="Output"
Validation passed
✓ validated project structure
✓ loaded manifest
✓ validated GGSQL files (5)
✓ validated dashboard specs (1)
✓ validated dashboard chart refs
✓ ran each chart's SQL against duckdb and checked its columns (5 charts, no rows fetched)
```

A failure names the chart and carries the warehouse's own message:

```text title="Output"
Validation failed
  - visualisations/revenue.ggsql query result missing chart column 'revenue'
```

`--target` picks the dbt profile target to run the queries as, with
`execution.backend: dbt`.

### `impact`

Use `impact` to see what a change to a dbt model would touch before building
anything: the charts that read it, and the dashboards those charts are on.
It takes a model (`fct_orders`), a source (`raw.orders`) or a column of
either (`fct_orders.revenue`, `raw.orders.amount`).

```bash title="Command"
uv run glyf impact fct_orders.revenue --project-dir examples/simple_dbt
```

```text title="Output"
fct_orders.revenue is read by 3 charts on 2 dashboards (1 may read it)
  visualisations/revenue.ggsql     revenue AS y        finance, ops
  visualisations/margin.ggsql      in the SQL          finance
  visualisations/everything.ggsql  SELECT *, may read  finance
```

A model or source answer is exact: it comes from the chart's `ref()` and
`source()` calls, resolved against the manifest. A column answer says how sure
it is on every line. A chart whose SQL names the column reads it, and the line
shows the role it is drawn as, or `in the SQL` when it is only filtered or
computed on. A chart that selects `*` may read it, and so may one whose SQL
did not parse. A column renamed inside a CTE reaches the chart under another
name and is not followed; that is the limit of the answer.

`--json` prints the same report for a script: the target, one entry per chart
with its `certainty` (`reads` or `may read`), `detail` and `dashboards`, and
the dashboards overall. Pair it with [`glyf diff`](../guides/visual-diff.md)
in a pull request: `impact` says which charts a model change reaches, `diff`
says what moved in them.

### `mcp`

Use `mcp` to serve the project to an AI agent over the Model Context
Protocol on stdio. The agent host starts it. It needs the `mcp` extra
(`glyf-core[mcp]`) and exposes six tools: `list_charts`, `list_dashboards`,
`get_chart`, `impact`, `validate` and `diff`. It never runs a build or fetches
rows. See [the MCP server](../integrations/mcp.md).

```bash title="Command"
glyf mcp --project-dir .
```

### `render`

Use `render` to compile chart SQL, execute queries, and write chart artifacts.

```bash title="Command"
uv run glyf render --project-dir examples/simple_dbt
```

Example output:

```text title="Output"
✓ discovered charts (5)
✓ compiled SQL
✓ executed SQL
✓ rendered PNG/SVG
✓ wrote metadata
```

### `build`

Use `build` for the normal artifact pipeline after dbt has already run.

```bash title="Command"
uv run glyf build --project-dir examples/simple_dbt --zip
```

Example output:

```text title="Output"
✓ validated project
✓ rendered chart artifacts
✓ generated dashboard HTML
✓ exported static site
```

Use `--verbose` to show the detailed low-level output from `validate`,
`render`, `dashboard`, and `export`:

```bash title="Command"
uv run glyf build --project-dir examples/simple_dbt --zip --verbose
```

Verbose output:

```text title="Output"
Running validate
Validation passed
✓ validated project structure
✓ loaded manifest
✓ validated GGSQL files (5)
✓ validated dashboard specs (1)
✓ validated dashboard chart refs
Running render
✓ discovered charts (5)
✓ compiled SQL
✓ executed SQL
✓ rendered PNG/SVG
✓ wrote metadata
Running dashboard
✓ discovered dashboard configs
✓ loaded chart artifacts
✓ generated dashboard HTML
✓ generated index page
✓ wrote bundle manifest
Running export
✓ copied dashboard HTML
✓ copied chart artifacts
✓ copied compiled SQL
✓ wrote site assets
✓ wrote public bundle manifest
✓ exported site to target/glyf/site
✓ wrote zip archive target/glyf/glyf-site.zip
```

### `dashboard`

Use `dashboard` after `render` to generate dashboard HTML pages from the rendered artifacts and dashboard YAML.

```bash title="Command"
uv run glyf dashboard --project-dir examples/simple_dbt
```

Example output:

```text title="Output"
✓ discovered dashboard configs
✓ loaded chart artifacts
✓ generated dashboard HTML
✓ generated index page
✓ wrote bundle manifest
```

`dashboard` also writes `target/glyf/bundle.json`, a local artifact manifest
that describes dashboards, chart metadata, generated paths, and internal
artifact locations for tools that consume build output, such as Glyf Studio.
Its fields are documented in the [bundle manifest reference](./bundle.md).

### `export`

Use `export` to copy the generated dashboard, chart artifacts, compiled SQL, and static assets into the publish-ready site directory.

```bash title="Command"
uv run glyf export --project-dir examples/simple_dbt --clean --zip
```

Example output:

```text title="Output"
✓ copied dashboard HTML
✓ copied chart artifacts
✓ copied compiled SQL
✓ wrote site assets
✓ wrote public bundle manifest
✓ exported site to target/glyf/site
✓ wrote zip archive target/glyf/glyf-site.zip
```

`export` writes `target/glyf/site/bundle.json`, the manifest for the exported
static site. It omits the paths of the internal normalized data and Vega specs,
so the exported site does not advertise artifacts it does not publish. The
dashboards themselves still carry the chart rows unless the site is built with
`export.row_data: exclude`. See the
[bundle manifest reference](./bundle.md) and [what a published site
exposes](../guides/data-exposure.md).

</div>

## `init` options

| Option | Description |
| --- | --- |
| `--clean` | Replace starter chart/dashboard files selected by the prompts. Keeps existing `glyf.yml`. |
| `--chart-name` | Filename stem for the starter `.ggsql` file. |
| `--dashboard-name` | Filename stem for the starter dashboard YAML file. |
| `--model-name` | dbt model name used in the starter `ref()`. |
| `--chart-title` | Title label for the starter chart. |
| `--chart-type` | Starter chart type: `line`, `bar`, `scatter`, `area`, or `pie`. |

## `export` options

| Option | Description |
| --- | --- |
| `--clean` | Delete the previous site export before copying. |
| `--zip` | Create `target/glyf/glyf-site.zip`. |

## `build` options

| Option | Description |
| --- | --- |
| `--clean`, `--no-clean` | Clean the previous site export before copying. Enabled by default. |
| `--zip` | Create `target/glyf/glyf-site.zip`. |
| `--verbose`, `-v` | Show detailed output from `validate`, `render`, `dashboard`, and `export`. |

## `serve` options

| Option | Description |
| --- | --- |
| `--host` | Host interface to bind. Defaults to `127.0.0.1`. |
| `--port` | Port to bind. Defaults to `8000`. Use `0` to choose an available port. |

Serve the exported site locally:

```bash
uv run glyf build --project-dir examples/simple_dbt
uv run glyf serve --project-dir examples/simple_dbt
uv run glyf serve --project-dir examples/simple_dbt --host 127.0.0.1 --port 8080
```

## `diff` options

| Option | Description |
| --- | --- |
| `--baseline` | **Required.** The build to compare against: a `target/glyf` directory, an exported site, or a project that contains one. |
| `--threshold` | Percentage of a chart's pixels that may differ before it counts as changed. Defaults to `0`. |
| `--tolerance` | How far a colour channel may move, out of 255, before a pixel counts as changed. Defaults to `0`. |
| `--fail-on-change` | Exit 1 when any chart changed, was added or was removed. |

```bash
uv run glyf diff --baseline /tmp/baseline --project-dir examples/finance_metrics
```

The report is written to `target/glyf/diff/`. See [Visual Diff](../guides/visual-diff.md).
