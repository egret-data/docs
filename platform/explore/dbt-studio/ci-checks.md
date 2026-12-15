---
sidebar_position: 10
---

# CI checks

When a change request is opened and on every new commit, Egret runs five checks on the head commit. CI reports. By default it does not block a merge; a check blocks only when an admin lists it in `required_checks` (or the project lists it in `checks.required`).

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

The baseline is the release active in the CI settings' defer environment (by default production). Its manifest is compiled for that environment's catalog and schema, so the models **Slim build** does not rebuild are read from the tables the release really built. (Earlier versions compiled it for the CI schema of the first request, and a build that read an unchanged model failed with `Schema 'ci_…_0' does not exist`; such a kept manifest is detected and compiled again.) With no release there, **Slim build** is skipped, with the reason shown, unless the settings ask for a full build.

A check is queued, running, passed, failed, skipped, errored or cancelled. **Failed** means dbt or a test is red; **errored** means CI could not run (pod, git, grant). Open a check to read its log.

## Custom checks

A project can add its own checks in `egret.yml` on the base branch:

```yaml
checks:
  required: [parse, lint, tests, pii-lint]
  custom:
    - name: pii-lint
      run: python scripts/check_pii.py
      timeout_s: 300
      needs_engine: false   # default; true hands the check an engine token
```

- `name` is lowercase letters, digits, `_` and `-` (up to 40 characters, starting with a letter or digit) and cannot be one of the built-in names (`parse`, `lint`, `impact`, `slim-build`, `tests`, `data-diff`). `run` is a shell command, up to 1000 characters. `timeout_s` is required, from 1 to 900. At most 10 custom checks.
- `checks.required` may list a custom check. It then blocks the merge like a built-in one until it passes. A custom check that was skipped is **not** a pass.
- The command runs in the CI job, in the checkout of the request's head commit, **after** the built-in checks and only when they all passed or were skipped for a benign reason (for example no baseline). Otherwise the custom checks show **Skipped**. It starts from an **empty environment**: nothing of the Egret server's environment (secret keys, database URLs) is passed on. The command sees a fixed `PATH` (`/usr/local/bin:/usr/bin:/bin`), `HOME` and `TMPDIR` inside the run's own directory, `LANG=C.UTF-8`, `EGRET_CI=1`, `EGRET_PROJECT_DIR` (the checkout), the variables of the CI environment (they cannot replace `PATH`, `HOME` or `TMPDIR`; names that are lower case, reserved such as `LD_PRELOAD`, or secret-like are dropped). The command must exist in the dbt image. Requests from forks still do not run.
- **`needs_engine`** (optional, default `false`). By default a custom check gets **no engine token**: nothing is minted and `DBT_ENV_SECRET_EGRET_ENGINE_TOKEN` is not set, because the script lives in the change request's own checkout and its author can read whatever it is given. A check that must query the engine sets `needs_engine: true` in `egret.yml` (the file on the target branch, so owners review it). It then gets `DBT_ENV_SECRET_EGRET_ENGINE_TOKEN`, the CI run-as service account's token, minted for that check alone and valid for its `timeout_s` or the time the run has left, whichever is shorter. The run keeps the value it was queued with, like the command. In the log, the token is masked in its plain form and also reversed, as base64 (standard and URL-safe), hex, percent-encoded, and each dot-separated part of it; a script can still leak it in a form not listed, so give `needs_engine` only to checks you trust. Changing `needs_engine` is a change to `egret.yml` like any other.
- **Executor support.** Custom checks run on the process executor only (development and tests). On the Kubernetes executor they are **not supported**: the check fails at once with `custom_checks_unsupported_on_executor` and nothing runs in the job pod, so it blocks a merge that requires it and never passes unrun. Reason: the job pod runs dbt behind a gate that keeps the engine token away from dbt's user id; a shell chosen by the project would need its own sandbox (separate user id, no token, no network egress) first. That is a later change. **Process executor limit:** the command runs as the same user id as the Egret server, so a script can read `/proc/<pid of the Egret server>/environ` and see the server's environment. "Starts from an empty environment" describes only what Egret passes in, not an isolation boundary. Use it for development only, with a project you trust; production runs the Kubernetes executor, which does not run custom checks, so it has no such exposure.
- The policy is read from the base branch, so a request cannot add or change a custom check for itself. A run keeps the checks (and commands) it was queued with, even if `egret.yml` changes while it runs.
- Custom checks appear in the checks list after the five built-in ones, with their own log, and in the gate as the requirement `checks:<name>`.
- A broken `egret.yml` is never half-applied: the last valid policy stays in force and the project's policy owners see it in their inbox as `policy_invalid`.

## Data diff (preview)

Data diff compares the rows a change request builds with the rows production has, model by model, and shows **counts only**. It stores and returns no row values. It is **off by default**; a project turns it on in `egret.yml`. When it is on, CI adds a **Data diff** check after the five above. By default it does not block the merge, unless an admin lists `data-diff` in `required_checks` (or the project lists it in `checks.required`). Its status is **Passed**, **Skipped** or **Errored**, never **Failed**: a difference is information, not a failure.

```yaml
checks:
  data_diff:
    enabled: true        # default false
    max_models: 20       # models compared per run, 1 to 200
    max_rows: 50000000   # rows per table; above it a model with no filter is skipped
    timeout_s: 600       # seconds for the whole check, 1 to 3600
  required: [parse, tests, data-diff]   # optional: block the merge until the diff ran
```

A model can tune its own diff in `meta.egret.diff` (in the model's YAML or `config`):

```yaml
models:
  - name: orders
    config:
      meta:
        egret:
          diff:
            primary_key: [order_id]        # default: the model's unique_key
            filter: "order_date >= current_date - interval '3' day"
            exclude_columns: [updated_at]
```

- The check runs after **Tests**, only when the build changed at least one model and there is a baseline. Otherwise it shows **Skipped** and says why (data diff is off, no baseline, the build changed no model, an earlier check did not pass). **Errored** means it could not run (for example no engine).
- Views, new models and models with no table in production are skipped, because there is no table (a view) or no earlier version of it to compare. The screen says which: `skip_reason` is `view`, `new_model` or `no_baseline_table`.
- When every column you can compare is masked for you (or a row filter hides them all), the values cannot be compared. The model is then **skipped for you** with `skip_reason` `masked`, never shown as unchanged or as 0 changed, and the totals (`compared`, `changed`, `skipped`) count it as skipped. A change that still shows without values (other row counts, an added or removed column, a key that came or went) stays `changed`. Someone with read access to the columns sees the real result. A model with no key still gets its row counts and its added and removed columns, but no key counts, and every column shows **not compared** instead of a changed-row count.
- **StarRocks column types.** On a StarRocks project, data diff leaves out columns whose type is **`BITMAP`**, **`HLL`** or **`PERCENTILE`** (aggregate states the engine cannot compare with `<=>`). Such a column stays in the model's column list with no changed-row count, and the screen shows **not compared** instead of a count, so it is never shown as unchanged. `ARRAY`, `MAP`, `STRUCT` and `JSON` are compared. A key column of a skipped type skips the model (`skip_reason: error`). Trino leaves out its complex types as before; see [StarRocks as the dbt engine](./starrocks-engine#data-diff-on-starrocks).
- **Time limit.** Each engine read of the data diff gets what is left of the check's time limit (`checks.data_diff.timeout_s`, 1 to 3600 seconds) and the engine is told the same `query_timeout`. On StarRocks that read is at most **3600 seconds**.
- `filter` is one boolean SQL expression applied to both sides. It may use only columns of the model itself, literals, comparisons, `AND`/`OR`/`NOT`, `LIKE`, `BETWEEN`, `IS NULL`, `interval` arithmetic and a few scalar functions (`coalesce`, `lower`, `upper`, `abs`, `length`, `date_trunc`, `date_add`, `year`, `month`, `day`). A subquery, another table, a quoted name, `;` or a comment makes the model skipped with an error. The filter runs as the CI run-as account, which reads unmasked data, and the counts go to reviewers. So if the filter reads a column that a mask hides from you, you get no counts at all for that model.
- The counts are stored once, per run. **Who sees what is decided when you read them**, by your own rights on the model's published table: a column that a mask hides from you answers `null` (the UI shows **masked**), and if the model's key is masked the key counts are hidden too. A model with a row filter for you shows its row counts and schema changes only. With no read on the table you get no counts at all.

## Data diff API

`GET /api/ws/{workspace}/dbt/projects/{project_id}/change-requests/{n}/data-diff?run=<ci_run_id>` returns the stored diff of the latest CI run on the head commit, or of `run`, which must belong to this change request. It needs `dbt:cr:read`. A project or change request of another workspace answers `404`.

| Answer | Meaning |
| --- | --- |
| `200` | The counts, cut down as above. With no stored counts (the check was skipped or errored) `models` is empty and `status` says why. |
| `404 data_diff_not_found` | No run on this head has the check. |
| `409 data_diff_running` | The check is still queued or running. |

The [plan](./plan) carries `data_diff_summary` (`ci_run_id`, `status`, `compared`, `changed`, `skipped`) once the check has passed or errored. The totals in `data_diff_summary` and the `data-diff` line of a CI run (for example `0 compared, 0 changed, 1 skipped`) are counted for you after masks, so they always match the Data diff detail you see.

### Reading the result

Under the checks list, on the **Checks** tab, the **Data diff** section shows one line such as **3 compared, 2 changed, 1 skipped against r1**, then one block per model:

- **Rows**: before → after, with the difference, for example `1,000 → 1,042 rows (+42 rows)`.
- **Keys**: how many keys were added, removed, changed and unchanged, and how many appear twice after the change. The key is the model's `unique_key`, or `meta.egret.diff.primary_key`.
- **Columns added**, **Columns removed** and type changes, and for each column how many rows changed and what share that is.
- A column that a mask hides from you shows **masked** instead of a number.
- A model with a row filter for you shows its row counts only, with a sentence saying why: key and column counts would reveal rows you cannot see. With no read on the table you get a sentence and no counts.

A model that was not compared says why: it is new, it is a view, every column is masked for you, it has no table in production yet, the table is too large, the comparison took too long, or it failed. If the check could not run, the section shows the check's own message.

For a model skipped because its values are masked, the screen says "Values are masked for you, so they can't be compared."

![A data diff model skipped because every value is masked for the viewer](/img/platform/dbt-studio/data-diff-masked.png)

![A StarRocks data diff with an aggregate column shown as not compared, light](/img/platform/dbt-studio/starrocks-data-diff-light.png)
![A StarRocks data diff with an aggregate column shown as not compared, dark](/img/platform/dbt-studio/starrocks-data-diff-dark.png)

When data diff is **off** (the default), the section is one line that says how to turn it on (`checks.data_diff.enabled: true` in `egret.yml`). By default it does not block a merge, unless an admin lists `data-diff` in `required_checks`.

![The Data diff section when it is off](/img/platform/dbt-studio/cr-data-diff-off.png)

![The Data diff check expanded, light](/img/platform/dbt-studio/cr-data-diff-light.png)
![The Data diff check expanded, narrow screen, dark](/img/platform/dbt-studio/cr-data-diff-narrow-dark.png)

## Re-run and Cancel

**Re-run checks** starts CI again on the current head; **Cancel** stops a run that is queued or running. A new commit cancels the previous run. Both need `dbt:ci:run`. Re-running while a run is active on the same commit is refused.

## The `ci_…` schema

CI writes into a schema named `ci_<first 8 characters of the project id>_<number>`, one per change request. The CI service account gets access to exactly that schema, never a wildcard.

Tables in it do not carry the masks or row filters of the published schema, so the schema `ci_<project8>_<n>` is **denied to everyone** except the CI run-as service account and the `platform_admin` role. The deny is written for exactly that schema name, never a wildcard. You see the data only through [Preview](./preview), which checks your own rights first.

The overview shows its state: none, active, dropped, drop failed. The schema is dropped, and its access removed, when the request is merged or closed, or after `dbt.ci_stale_days` (default 14) without activity (the request stays, CI shows as stale, and a new commit builds it again). A merged or closed request loses its schema within one sweeper cycle, about 30 seconds; a failed drop is retried. A sweeper removes leftovers only when the name matches the pattern and Egret has a record of creating it.

### Masks and row filters on a CI schema

A mask or row filter cannot target a CI schema (`ci_*`, wildcards included): saving such a rule is refused with `422 ci_schema_rule_forbidden`, and the rule editor says: "CI schemas are temporary and blocked for everyone; put masks and row filters on the published table instead."

Rules saved **before** this refusal existed can still point at a CI schema or a write-audit-publish schema (`<schema>__r<n>`). They do nothing useful, because those schemas are denied to everyone. To find them, an admin with `policy:read` calls `GET /api/control-plane/perm/rules/reserved-schemas`. It lists each such rule with its catalog, schema, table, column and the reason (`ci_schema` or `wap_schema`). Delete each one with the normal rule delete; nothing is removed automatically. Every scan is recorded in the governance audit feed as `perm_rule:scan_reserved`.

### When CI cannot run: error codes

When CI cannot run, the check (and the run's error) starts with a **code**, then what happened and a fix: `<code>: <what happened>. Fix: <what to do>`. The code is stable; the text after it is written for people.

Before the build starts, CI fences its schema (the deny and the run-as grant above) and waits until the engine holds the policy. If that fails the build does not start, the **Slim build** check says **Could not run**, and the text starts with one of these codes:

| Code | Cause | Fix |
| --- | --- | --- |
| `ci_catalog_not_attached` | The CI environment's target catalog (on the demo stack, `memory`) is not attached to the engine CI uses | Attach the catalog to that engine, or set the CI environment's target catalog to one that is attached; then **Re-run checks** |
| `ci_run_as_missing` | The CI environment's service account does not exist on the engine | Open the CI environment and save it again so Egret provisions the account; then rerun |
| `ci_engine_not_fenceable` | The engine cannot enforce a deny on the CI schema: its access control is not Ranger, it has no access-control profile, it is an external engine, or the catalog is shared with an engine that is not Ranger | Run CI on a Ranger-enforced engine, or detach the catalog from engines that are not |
| `ci_engine_wrong_workspace` | The engine belongs to another workspace | Point the project at a database of this workspace |
| `grant_not_effective` | The policy was written but the engine has not loaded it in time (no Ranger plugin of the service has polled) | Check that the Ranger plugin is running and can reach Egret; then rerun |
| `ci_schema_not_fenced` | Any other failure of the fence, with the reason in brackets | Rerun; if it repeats, ask an administrator to check the engine's access-control service and the Egret logs |

Other places where CI used to give only a bare sentence now carry a code too:

| Code | Where | Fix |
| --- | --- | --- |
| `ci_environment_missing` | The project has no environment to run CI in | Create an environment and pick it as the CI environment in the project's CI settings |
| `ci_session_start_failed` | The CI session could not be started | Check that the dbt Studio launcher is running and has capacity; then rerun |
| `ci_baseline_unavailable` | The baseline release's state could not be put into the CI session | Check that the defer environment still has its release; then rerun |
| `ci_timed_out` | The run, or a step, did not finish within the CI limit of **30 minutes** | Split the change or narrow what it rebuilds; then rerun |
| `ci_engine_unreadable` | The **Data diff** check has no engine to read from | Turn the data diff off (`checks.data_diff.enabled: false` in `egret.yml`) and ask an administrator to check that the server can query the engine |
| `ci_manifest_unreadable` | The head or baseline manifest could not be parsed (**Data diff**) | Rerun; if it repeats, redeploy the baseline |

Refs: egret-data/platform#1147 (F-04).

A build that starts and fails names what failed: the check's summary is the first failed node and the first line of why, read from dbt's own output, for example `Failure in model stg_orders (models/stg_orders.sql): TrinoUserError(type=USER_ERROR, name=COLUMN_NOT_FOUND, message="line 3:5: Column 'no_such_col' cannot be resolved")`. dbt prints the same node twice (`Failure in model …`, then `Database Error in model …`); the second heading is skipped and the line under it is the reason. A failed test reads like `Failure in test unique_customers_id (models/schema.yml): Got 2 results, configured to fail if != 0`. The text is plain: colour codes and the time of day that dbt prints before each line are removed. It is cut at 300 characters. This holds for every check that runs dbt (**Parse**, **Slim build**, **Tests**). When the output names no node (a compile error of the project), the summary is `dbt exited with status <n>` followed by the first line of dbt's output that says `Error`. The full build log is not shown on this screen (tracked in egret-data/platform#1147).

### Audit events

Fencing a CI schema is written to the audit log: `dbt_ci:deny` when the deny is put in place, `dbt_ci:grant` when the run-as account is allowed, and `dbt_ci:revoke` when both are removed because the schema was dropped. Each names the exact schema.

## Results on the Git host

Egret posts a commit status per check, `egret/ci/<check>` (for example `egret/ci/parse` and `egret/ci/tests`), linking back to the request page in Egret. A custom check posts `egret/ci/<name>` too.

## CI settings

Open the project, then the **CI** tab (visible with `dbt:cr:read`). The tab holds the project's CI settings:

| Setting | Meaning |
| --- | --- |
| **CI environment** | The environment CI runs in: its engine, catalog and run-as principal decide what the checks can reach. It must belong to the project and have a run-as principal. |
| **Defer environment** | The environment whose active release supplies the models that did not change. Leave it on **Production (default)** unless you have a reason. |
| **When the defer environment has no release** | `skip` (default): skip the Slim build and say why. `full`: build everything, which can be slow and costly on a large project. |
| **Build variables** | Passed to dbt as `--vars` on every CI run. Incremental models in an empty CI schema run as a first build, which can be slow for large tables: pass a variable that limits the data. |
| **Concurrent runs** | CI runs at the same time per project, 1 to 10 (default 2). Others wait in the queue. |
| **Idle days** | A change request idle this long loses its CI schema, 1 to 365 (default `dbt.ci_stale_days`, 14). |

![The CI tab of a project, light](/img/platform/dbt-studio/ci-settings-light.png)
![The CI tab of a project, dark](/img/platform/dbt-studio/ci-settings-dark.png)
![The CI tab of a project, narrow screen](/img/platform/dbt-studio/ci-settings-narrow.png)

A new project has **no CI environment** until someone chooses one. The tab says so. Until then CI does not run: a new commit starts nothing, and **Re-run checks** answers `409 ci_not_configured`. The Checks tab and the merge status of the change request then explain it and show an **Open CI settings** button that goes straight to the CI tab.

![Re-run checks on a project without a CI environment](/img/platform/dbt-studio/ci-not-configured.png)

Changing the settings needs `dbt:policy:manage`. With `dbt:cr:read` alone you see the saved values, the controls are disabled and the tab says which permission is missing. The button reads **View CI settings** and the notice names who to ask. Saving keeps what you typed if the server refuses it (for example an environment of another project) and shows the reason under the form.

The same settings are available from the API: `GET` and `PUT /api/ws/{workspace}/dbt/projects/{id}/ci-settings`. `PUT` takes every field.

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
