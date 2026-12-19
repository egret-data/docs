---
sidebar_position: 12
---

# Preview

Preview shows the first rows of a model as the change request builds it, so a reviewer can look at the result before merging. It is **off unless you are granted** `dbt:ci:preview`: by default only `ws_admin` has it, and the **Preview** tab is hidden for everyone else.

:::note
Preview is **off by default**: the operator turns it on with `dbt.preview_enabled = true` (`EGRET_DBT__PREVIEW_ENABLED`). While it is off the route answers `404` and the **Preview** tab disappears, with no error shown.
:::

## Show rows

Open the change request, choose **Preview**, select a model and press **Show first rows**. Egret reads the model from the [`ci_…` schema](./ci-checks) of the latest passed CI run. Limits:

![The Preview form with the Rows field, light](/img/platform/dbt-studio/preview-rows-light.png)
![The Preview form with the Rows field, dark](/img/platform/dbt-studio/preview-rows-dark.png)
![The Preview form with the Rows field, narrow](/img/platform/dbt-studio/preview-rows-narrow.png)

| Limit | Value |
| --- | --- |
| Rows | 1 to 100 (default 20); a number outside the range is refused and the form asks for a value between 1 and 100 |
| Columns | 50; more are cut and the result is marked truncated |
| Cell | 2000 characters; a longer value is cut |
| Time | 30 seconds; a preview that runs longer is stopped and answers `504 preview_timeout` ("The preview took longer than 30 seconds. Try fewer rows.") |

Each preview is written to the audit log without the data: `dbt_cr:preview` when rows were returned and `dbt_cr:preview_denied` when the preview was refused.

:::note Large integers
On a **StarRocks** project, preview results return `BIGINT` and `BIGINT UNSIGNED` values beyond ±2^53 (9007199254740992) as decimal strings, while values within ±2^53 stay JSON numbers, so a browser or script that reads numbers as doubles never rounds them. Decimals, `LARGEINT` and dates are already text. On a **Trino** project, large `BIGINT` values still come back as JSON numbers, so the browser rounds values above 2^53; compare those in SQL instead.
:::

## Masked columns

When a mask rule applies to a column, the column is not refused: its values show as empty (`null`) and the header carries a **masked** label with a tooltip saying that a data policy hides it. A note above the table lists the masked columns. See [Merge gate](./merge-gate#preview-and-masks) for which rules still refuse the whole preview.

## Why a preview can be refused

Tables in the CI schema carry no masks or row filters, so Egret reads them with the CI service account. To avoid exposing data you could not see otherwise, **you must have Read on the published table of the model, even when you already have `dbt:ci:preview`**. Without it the preview is refused with `403 preview_forbidden`. Masks and row filters are not the reason; see the known issue in [CI checks](./ci-checks).

| Situation | What you see |
| --- | --- |
| Checks have not finished | The checks have not finished yet; wait for CI to pass on the latest commit |
| The model was not built | Choose a model listed as changed in the plan |
| No Read on the published table | You don't have read access to this model's published table |
| The engine failed (`409 preview_failed`) | The engine could not run the preview |
| The preview ran too long (`504 preview_timeout`) | The preview took longer than 30 seconds. Try fewer rows |

Every message except the permission one has a **Try again** button that runs the same preview again.

![Preview error with Try again, narrow screen](/img/platform/dbt-studio/preview-error-narrow.png)

## Which scheme the engine is reached on

This section is for **Trino** projects. Preview reads the engine with the database's own `http_scheme` option (`http` or `https`). A database that sets none is reached over **`https`** on purpose: the read carries a service-account token, so Egret does not fall back to plain `http`. To preview against an engine that only serves `http`, set `http_scheme` to `http` on the database.

On a **StarRocks** project preview uses the StarRocks connection's host and MySQL port with a short-lived JWT of the CI run-as account over TLS. A connection that says `verify: false` is refused unless the operator sets `EGRET_DBT_STARROCKS_ALLOW_INSECURE_TLS=1` on a demo stack. The same row, column, cell and 30-second limits apply. See [StarRocks as the dbt engine](./starrocks-engine).

## Permissions

| Action | Permission |
| --- | --- |
| Preview | `dbt:ci:preview`, `dbt:read` and Read on the model's published table |
