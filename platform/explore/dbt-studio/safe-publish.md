---
sidebar_position: 13
---

# Safe publish (write–audit–publish)

Safe publish changes how a deployment reaches readers. Without it, a deployment builds straight into the environment's schema, so a query that runs mid-build can see half-built data. With it, the new release is **built into its own schema, audited, and only then do the views that readers query switch to it**. A failed audit leaves the current release in place.

:::warning Draft: depends on platform PRs #1051 and the safe-publish UI PR
Backend parts that are not wired yet are marked **TODO** below. This page describes the behaviour the UI and the API contract expect.
:::

## Turn it on

Open the project, then **Environments**. Each row has a **Safe publish** column with a switch and its state:

| State | Meaning |
| --- | --- |
| Off | Deployments build straight into the environment's schema |
| On, not adopted yet | The switch is on, but the first deployment has not moved the existing tables |
| On | The environment is adopted; every deployment is built, audited and then published |

The switch calls `PUT /environments/{env}/wap` and needs `dbt:policy:manage`. Without that permission you see the state but no switch.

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

## Cleanup (GC)

Old release schemas are removed by reference. Egret keeps the **active release and the 2 previous ones** per environment. The schemas of a failed run are removed after 24 hours.

Collection is on by default. The per-environment field `wap.gc_enabled` (default `true`, stored in `dbt.environments.wap`) turns it off for one environment. It is **not a configuration key** and cannot be set through the API.

## Permissions

| Action | Permission |
| --- | --- |
| See the state | `dbt:environment:read` |
| Turn Safe publish on or off | `dbt:policy:manage` |
| Deploy (and confirm the adoption) | `dbt:deploy` |

## TODO

- **Deployment phases** (`granting → writing → auditing → publishing → gc`) are not shown yet: the deployment object has no `phase` field. Add them to the deployment page when the API returns it.
- Everything here was checked against a mock of the API, not a real backend.
