---
sidebar_position: 12
---

# Preview

Preview shows the first rows of a model as the change request builds it, so a reviewer can look at the result before merging. It is **off unless you are granted** `dbt:ci:preview`: by default only `ws_admin` has it, and the **Preview** tab is hidden for everyone else.

:::warning Draft: depends on platform PR #1051
The route answers `501` until the backend is deployed.
:::

## Show rows

Open the change request, choose **Preview**, select a model and press **Show first rows**. Egret reads the model from the [`ci_…` schema](./ci-checks) of the latest passed CI run. You get up to 100 rows (default 20) and at most 50 columns, with a 30-second limit; large binary values are not returned. Each preview is written to the audit log without the data.

## Why a preview can be refused

Tables in the CI schema carry no masks or row filters, so Egret reads them with the CI service account. To avoid exposing data you could not see otherwise, a preview is refused when you cannot read the model in the published schema, or when it has masked columns or row filters that apply to you. The message states the reason.

| Situation | What you see |
| --- | --- |
| Checks have not finished | CI must pass on the latest commit first |
| The model was not built | Choose a model listed as changed in the plan |
| Masked columns or row filters | The reason from the server |

## Permissions

| Action | Permission |
| --- | --- |
| Preview | `dbt:ci:preview` (and `dbt:read`) |
