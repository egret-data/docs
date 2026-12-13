---
sidebar_position: 11
---

# Plan

The plan of a change request tells a reviewer what the change touches before it is merged: which models are added, modified or removed, which of those can break readers, what is downstream and which exposures are affected.

:::warning Draft: depends on platform PR #1051
The screens come with the UI. The plan is produced by the CI **Impact** check.
:::

![Plan of a change request, light](/img/platform/dbt-studio/cr-plan-light.png)
![Plan of a change request, dark](/img/platform/dbt-studio/cr-plan-dark.png)
![Plan of a change request, narrow screen](/img/platform/dbt-studio/cr-plan-narrow.png)

Open the change request and choose **Plan**.

## What it shows

- **Counts**: added, modified, removed, models to rebuild, breaking changes, changes that could not be classified, downstream models, exposures affected.
- **Compared with release**: the baseline release.
- **Models**: each changed model with its change, whether it is breaking, why, and how many models depend on it.
- **Downstream models** and **Exposures**: what sits after the changed models, and the model through which it is reached.

- **Data diff**: when [data diff](./ci-checks#data-diff-preview) ran, one line such as **Data diff: 2 models changed, 1 with removed rows**. Nothing is shown while data diff is off.

![The Plan with the Data diff line](/img/platform/dbt-studio/cr-plan-data-diff.png)

## Breaking or not

The classification uses the manifest only: removed or retyped columns, a contract, the grain, the unique key, the materialization and public models. A model that does not declare its columns is shown as **Unknown**, not guessed.

## Not ready yet

Until CI has passed on the latest commit the page says "The plan is ready after CI passes" and tells you to wait for the checks to finish.

## Cost

A cost estimate is not produced yet, so the section is not shown. The last production duration of each model is a proxy.

## Permissions

`dbt:cr:read`.
