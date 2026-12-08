---
sidebar_position: 12
---

# Preview

Preview shows the first rows of a model as the change request builds it, so a reviewer can look at the result before merging. It is **off unless you are granted** `dbt:ci:preview`: by default only `ws_admin` has it, and the **Preview** tab is hidden for everyone else.

:::warning Draft: depends on platform PR #1051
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
| Time | 30 seconds |

Each preview is written to the audit log without the data: `dbt_cr:preview` when rows were returned and `dbt_cr:preview_denied` when the preview was refused.

## Why a preview can be refused

Tables in the CI schema carry no masks or row filters, so Egret reads them with the CI service account. To avoid exposing data you could not see otherwise, a preview is refused when you cannot read the model in the published schema, or when it has masked columns or row filters that apply to you. The message states the reason.

| Situation | What you see |
| --- | --- |
| Checks have not finished | The checks have not finished yet; wait for CI to pass on the latest commit |
| The model was not built | Choose a model listed as changed in the plan |
| Masked columns or row filters | The model cannot be previewed because a mask or row filter could apply; the server adds the reason |

## Permissions

| Action | Permission |
| --- | --- |
| Preview | `dbt:ci:preview` (and `dbt:read`) |
