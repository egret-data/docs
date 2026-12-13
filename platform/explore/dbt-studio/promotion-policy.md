---
sidebar_position: 7
---

# Promotion policy

The promotion policy of an environment says how a release gets into it: by itself or after a person asks, how many approvals it needs, whether it waits, and when it must not change. It belongs to the environment and is read and written by `PATCH /projects/{id}/environments/{env}/promotion-policy` (needs `dbt:policy:manage`). See [Releases & Deployments](./releases-and-deployments) for how deployments use it.

:::warning Draft: depends on platform PR #1048
The route is real; a server older than that PR answers `501`. The form shown below comes with platform PR #1049.
:::

## Settings

In dbt Studio, open the project, then **Environments**, and choose **Edit promotion policy** on a row. An `auto` policy adds the environment to follow.

![Promotion policy of prod (manual), light](/img/platform/dbt-studio/policy-manual-light.png)
![Promotion policy of prod (manual), dark](/img/platform/dbt-studio/policy-manual-dark.png)
![Promotion policy of staging (automatic), light](/img/platform/dbt-studio/policy-auto-light.png)
![Promotion policy of staging (automatic), dark](/img/platform/dbt-studio/policy-auto-dark.png)


| Field | Values | What it does |
| --- | --- | --- |
| `mode` | `auto`, `manual` | `auto`: a new active release in `source_env` is deployed here by itself. `manual`: a person requests each deployment. |
| `source_env` | an environment of the project, or `null` | The environment this one follows. `null` for the first environment. |
| `required_approvals` | 0 to 3 | Approvals needed before the deployment is `approved`. |
| `allow_self_approval` | `false` | Always `false`. Sending `true` is `400`. The requester and the author of the release's commits can never approve. |
| `wait_minutes` | 0 to 10 080 (7 days) | Wait after approval before activating. The deployment stays `approved` with `activates_at` set, and can be cancelled meanwhile. |
| `freeze_windows` | up to 10 | Windows in which promotions are refused (`423 freeze_window`). Rollback is allowed. |

A freeze window is `{"cron": "0 18 * * 5", "duration_minutes": 3840, "tz": "Europe/Paris"}`: a 5-field crontab for the start, a length from 1 minute to 31 days, and an IANA time zone. A schedule that never fires is refused with `400`.

## Defaults

When an environment is created:

| Environment | Policy |
| --- | --- |
| Named `prod` or `production`, or of type **production** | `manual`, 1 approval, no self-approval, no `source_env` |
| Any other | `auto`, 0 approvals |

The default `source_env` of an `auto` environment follows the order `dev` → `staging` → `prod`: a new environment named `staging` (or `stage`) follows the project's `dev` (or `development`) environment if there is one. Any other name, or no `dev` yet, leaves `source_env` empty, and an `auto` environment with no source does nothing until you set one.

Environments that existed before the feature got the same defaults by migration, including `staging` following `dev`.

## Automatic promotion

When a deployment becomes `active` in an environment, every `auto` environment that has it as `source_env` gets a deployment of the same release. This repeats down the chain. If one environment cannot take it (a freeze window, an open deployment), it is skipped and the others continue. Setting an environment to `auto` with a `source_env` also catches it up with the source's current release.

Changing a policy is written to the audit log.

To limit who may request, approve or roll back in one environment, see [Environment access](./environment-access).
