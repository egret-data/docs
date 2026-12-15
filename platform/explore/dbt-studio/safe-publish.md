---
sidebar_position: 13
---

# Safe publish (write–audit–publish)

Safe publish changes how a deployment reaches readers. Without it, a deployment builds straight into the environment's schema, so a query that runs mid-build can see half-built data. With it, the new release is **built into its own schema, audited, and only then do the views that readers query switch to it**. A failed audit leaves the current release in place.

:::note
This page describes the behaviour the UI and the API contract expect. What is not verified yet is listed under **TODO** at the end.
:::

## Turn it on

Open the project, then **Environments**. Each row has a **Safe publish** column with a switch and its state:

| State | Meaning |
| --- | --- |
| Off | Deployments build straight into the environment's schema |
| On, not adopted yet | The switch is on, but the first deployment has not moved the existing tables |
| On | The environment is adopted; every deployment is built, audited and then published |

The switch calls `PUT /environments/{env}/wap` and needs `dbt:policy:manage`. Without that permission you see the state but no switch.

On a **StarRocks** project the switch is disabled and the reason is shown under it: "Write-audit-publish (safe publish) is not available on StarRocks projects: StarRocks cannot move a table into another schema." The API still answers `422 wap_unsupported_engine` if the switch is called directly. See [StarRocks as the dbt engine](./starrocks-engine).

![Safe publish on the Environments tab, light](/img/platform/dbt-studio/safe-publish-toggle-light.png)
![Safe publish on the Environments tab, dark](/img/platform/dbt-studio/safe-publish-toggle-dark.png)
![Safe publish on the Environments tab, narrow](/img/platform/dbt-studio/safe-publish-toggle-narrow.png)

## The first deployment: adopt

The first deployment into an environment that has the switch on but is not adopted answers `409 wap_adoption_required`. **Deploy** then asks you to confirm, and says what will happen:

- For about **1 second per model**, anyone reading that model gets a "table does not exist" error while its table is swapped for a view. The swap is not atomic across models.
- The existing tables in the schema are **moved into `<schema>__r<n>`** and a view takes their place under the same name, so queries keep working.

Confirming sends the deployment again with `confirm_adopt: true`. Cancel changes nothing. It happens once: an adopted environment never asks again.

![The adopt confirmation, light](/img/platform/dbt-studio/safe-publish-adopt-light.png)
![The adopt confirmation, dark](/img/platform/dbt-studio/safe-publish-adopt-dark.png)
![The adopt confirmation, narrow](/img/platform/dbt-studio/safe-publish-adopt-narrow.png)

## Release schemas and who can read them

Each release is built into `<schema>__r<release number>`, for example `marts__r12`. Those schemas are **denied to everyone except the environment's service account and `platform_admin`**: readers use the published views, which run with the owner's rights (`SECURITY DEFINER`).

Because of that, a **mask or row filter on a release schema is refused** with `422 wap_schema_rule_forbidden` when you save a rule (`POST` or `PATCH /api/control-plane/perm/rules`). The rule dialog says: put masks and row filters on the published table instead.

The same refusal applies to the temporary CI schemas (`422 ci_schema_rule_forbidden`). Both show up when you press **Preview** in the rule dialog, so you see them before saving; **Save changes** stays off until the scope is changed. The dialog gives the reason in plain words and does not repeat the server's technical text.

![A rule on a release schema is refused in Preview, light](/img/platform/dbt-studio/safe-publish-rule-refused-wap-light.png)
![A rule on a release schema is refused in Preview, narrow](/img/platform/dbt-studio/safe-publish-rule-refused-wap-narrow.png)
![A rule on a CI schema is refused in Preview, light](/img/platform/dbt-studio/safe-publish-rule-refused-ci-light.png)
![A rule on a CI schema is refused in Preview, narrow](/img/platform/dbt-studio/safe-publish-rule-refused-ci-narrow.png)

## Cleanup (GC)

Old release schemas are removed by reference. Egret keeps the **active release and the 2 previous ones** per environment. The schemas of a failed run are removed after 24 hours.

Collection is on by default. The per-environment field `wap.gc_enabled` (default `true`, stored in `dbt.environments.wap`) turns it off for one environment. It is **not a configuration key** and cannot be set through the API.

## Steps of a deployment

The deployment page of a safe-publish environment shows the steps as a row, from the deployment's `phase` and `failed_phase`:

| Step | What happens |
| --- | --- |
| Granting | The build account is given access to the release schema; the deployment waits until the engine has loaded it |
| Writing | The models are built into `<schema>__r<n>` |
| Auditing | The build's tests run against the release schema |
| Publishing | The views in `<schema>` switch to the new release (about 1 second per model) |
| Cleanup (`gc`) | Old release schemas beyond the active one and the 2 before it are removed |

A finished step is filled, the running one is marked, the next ones are empty. A deployment of an environment without safe publish shows no steps.

![The steps of a deployment that went through, light](/img/platform/dbt-studio/safe-publish-steps-light.png)
![The steps of a deployment that went through, dark](/img/platform/dbt-studio/safe-publish-steps-dark.png)
![The steps of a deployment that went through, narrow](/img/platform/dbt-studio/safe-publish-steps-narrow.png)

### When a step fails

The failed step is red, with a sentence and the server's one-line detail (for an audit, the failing tests):

| Failed step | What you see | What it means for readers |
| --- | --- | --- |
| Granting | The engine did not load the access rules; nothing was built | Previous release stays |
| Writing | A model could not be built into the release schema | Previous release stays |
| Auditing | "Audit failed: tests did not pass, readers still see the previous release." | Previous release stays |
| Publishing | Switching the views stopped part-way | A few views may already show the new release: deploy again, or roll back |
| Cleanup | The new release is live; old schemas are collected on the next run | New release is live |

![A deployment that failed its audit, light](/img/platform/dbt-studio/safe-publish-audit-failed-light.png)
![A deployment that failed its audit, dark](/img/platform/dbt-studio/safe-publish-audit-failed-dark.png)
![A deployment that failed its audit, narrow](/img/platform/dbt-studio/safe-publish-audit-failed-narrow.png)

## Errors

| Code | Where | What you see |
| --- | --- | --- |
| `wap_macro_conflict` (422) | Turning the switch on | This project overrides `generate_schema_name`; safe publish can't be enabled. Remove the macro from the repository |
| `wap_catalog_mismatch` (422) | Turning the switch on or deploying | The environment's catalog is not attached to the engine under that name; safe publish needs the same catalog name on every engine |
| `wap_unsupported_engine` (422) | Turning the switch on or deploying | Safe publish is not available on StarRocks projects: StarRocks cannot move a table into another schema. See [StarRocks as the dbt engine](./starrocks-engine.md) |
| `grant_not_effective` | A deployment that failed in Granting | The engine has not loaded the access rules for the new release yet, so the build did not start. Try again in a minute |
| `release_data_gone` (409) | Rolling back | The data of that release was already removed (only the active release and the 2 before it are kept). Deploy it again instead |

## Permissions

| Action | Permission |
| --- | --- |
| See the state | `dbt:environment:read` |
| Turn Safe publish on or off | `dbt:policy:manage` |
| Deploy (and confirm the adoption) | `dbt:deploy` |

## TODO

- Everything here was checked against a mock of the API, not a real backend. In particular the exact wording of `timeline.error` for each failed step is the server's; the page shows a bare code as the step's sentence instead.
