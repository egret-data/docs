---
sidebar_position: 10
---

# CI checks

When a change request is opened and on every new commit, Egret runs five checks on the head commit. CI only reports: it does not block a merge.

:::warning Draft: depends on platform PR #1051
The screens come with the UI. The CI runner itself is built in a separate backend step; see the platform PR for what is available.
:::

![Checks of a change request, light](/img/platform/dbt-studio/ci-checks-light.png)
![Checks of a change request, dark](/img/platform/dbt-studio/ci-checks-dark.png)
![Checks of a change request, narrow screen](/img/platform/dbt-studio/ci-checks-narrow.png)

## The five checks

| Check | What it does | Needs the engine |
| --- | --- | --- |
| **Parse** | `dbt parse` on the head commit. Its manifest is the basis of the plan. | No |
| **Lint** | sqlfluff when the repository has a `.sqlfluff`; otherwise skipped. | No |
| **Impact** | Compares the head manifest with the baseline and builds the [plan](./plan). Information only: it never turns CI red. | No |
| **Slim build** | `dbt build --select state:modified+ --defer`, into the CI schema. Models that did not change are read from the published schema. | Yes |
| **Tests** | The test results of the same build. | Yes |

The baseline is the release active in the CI settings' defer environment (by default production). With no release there, **Slim build** is skipped, with the reason shown, unless the settings ask for a full build.

A check is queued, running, passed, failed, skipped, errored or cancelled. **Failed** means dbt or a test is red; **errored** means CI could not run (pod, git, grant). Open a check to read its log.

## Re-run and Cancel

**Re-run checks** starts CI again on the current head; **Cancel** stops a run that is queued or running. A new commit cancels the previous run. Both need `dbt:ci:run`. Re-running while a run is active on the same commit is refused.

## The `ci_…` schema

CI writes into a schema named `ci_<first 8 characters of the project id>_<number>`, one per change request. The CI service account gets access to exactly that schema, never a wildcard.

Tables in it do not carry the masks or row filters of the published schema, so the schema `ci_<project8>_<n>` is **denied to everyone** except the CI run-as service account and the `platform_admin` role. The deny is written for exactly that schema name, never a wildcard. You see the data only through [Preview](./preview), which checks your own rights first.

The overview shows its state: none, active, dropped, drop failed. The schema is dropped, and its access removed, when the request is merged or closed, or after `dbt.ci_stale_days` (default 14) without activity (the request stays, CI shows as stale, and a new commit builds it again). A merged or closed request loses its schema within one sweeper cycle, about 30 seconds; a failed drop is retried. A sweeper removes leftovers only when the name matches the pattern and Egret has a record of creating it.

### Masks and row filters on a CI schema

A mask or row filter cannot target a CI schema (`ci_*`, wildcards included): saving such a rule is refused with `422 ci_schema_rule_forbidden`, and the rule editor says: "CI schemas are temporary and blocked for everyone; put masks and row filters on the published table instead."

Rules saved **before** this refusal existed can still point at a CI schema or a write-audit-publish schema (`<schema>__r<n>`). They do nothing useful, because those schemas are denied to everyone. To find them, an admin with `policy:read` calls `GET /api/control-plane/perm/rules/reserved-schemas`. It lists each such rule with its catalog, schema, table, column and the reason (`ci_schema` or `wap_schema`). Delete each one with the normal rule delete; nothing is removed automatically. Every scan is recorded in the governance audit feed as `perm_rule:scan_reserved`.

### Audit events

Fencing a CI schema is written to the audit log: `dbt_ci:deny` when the deny is put in place, `dbt_ci:grant` when the run-as account is allowed, and `dbt_ci:revoke` when both are removed because the schema was dropped. Each names the exact schema.

## Results on the Git host

Egret posts commit statuses `egret/parse`, `egret/lint`, `egret/slim-build`, `egret/tests` and `egret/ci`, linking back to the request.

## CI settings

The CI environment (default: `dev`), the defer environment, what to do without a baseline, build variables, the number of concurrent runs per project (default 2) and the idle days (default `dbt.ci_stale_days`, 14) are the project's CI settings. Changing them needs `dbt:policy:manage`. Incremental models in an empty CI schema run as a first build, which can be slow for large tables: pass a variable that limits the data.

## Permissions

| Action | Permission |
| --- | --- |
| See runs, checks and logs | `dbt:cr:read` |
| Re-run, cancel | `dbt:ci:run` |
| Change CI settings | `dbt:policy:manage` |

## Further reading

- [Change requests](./change-requests)
- [Plan](./plan)

## Known issue: catalog masks and row filters also apply to the CI schema

A mask or row filter set at **catalog** level also applies to the tables in the CI schema, so the data a CI run reads can differ from production. The `impact` check warns when this is the case for a changed model. Treat a difference between a CI result and production as possibly caused by such a rule before you suspect the change.
