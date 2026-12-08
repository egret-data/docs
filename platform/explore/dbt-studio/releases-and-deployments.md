---
sidebar_position: 6
---

# Releases & Deployments

A **release** is one commit of a dbt project, frozen so it can be deployed. A **deployment** moves a release into an environment. An environment runs the release it was last deployed with, so a job in that environment always checks out the same commit until you deploy another one.

:::warning Draft: depends on platform PR #1048
The routes below are implemented in platform PR #1048, which is still a draft. Until it is merged and deployed they answer `501`. The screens shown on this page come with platform PR #1049.
:::

All routes are under `/api/ws/{workspace}/dbt`. Every one needs `dbt:read` plus the permission shown.

| Permission | Allows |
| --- | --- |
| `dbt:release:read` | List and open releases and deployments; read the inbox |
| `dbt:release:create` | Create a release |
| `dbt:deploy` | Request, approve, reject and cancel a deployment; roll back |
| `dbt:policy:manage` | Change an environment's [promotion policy](./promotion-policy) |

New permissions are granted to `ws_admin` only. Every action below is written to the audit log.

## Create a release

On the **Deploy** page of dbt Studio, **Create release** asks for a commit SHA.

![Create release dialog, light](/img/platform/dbt-studio/create-release-light.png)
![Create release dialog, dark](/img/platform/dbt-studio/create-release-dark.png)


`POST /projects/{id}/releases` with `{"sha": "<40-character commit sha>"}`.

- The commit must be on the project's default branch. Otherwise the answer is `422 commit_not_on_default_branch`; a sha the repository does not have is `422 commit_not_found`.
- A release is created once per commit. A second request for the same sha is `409 release_exists`.
- The release records the commit, its author, the project's dbt version at that moment and a sequence number (`number`, shown as the label `r43`).

`GET /projects/{id}/releases` lists releases, newest first; `GET /projects/{id}/releases/{release}` opens one.

:::note
`image_digest` and `manifest_artifact_id` are always empty for now: nothing builds an image or a manifest per release yet.
:::

## Deploy a release

The **Deploy** page lists every environment with the release it runs, its latest deployment and its policy, then the releases and the deployments. An environment with no release shows **Running HEAD**.

![The Deploy page, light](/img/platform/dbt-studio/deploy-page-light.png)
![The Deploy page, dark](/img/platform/dbt-studio/deploy-page-dark.png)
![The Deploy release dialog, light](/img/platform/dbt-studio/deploy-release-dialog-light.png)
![The Deploy release dialog, dark](/img/platform/dbt-studio/deploy-release-dialog-dark.png)


`POST /projects/{id}/environments/{env}/deployments` with `{"release_id": "...", "kind": "promote" | "rollback", "note": "..."}`.

A deployment moves through these states:

| Status | Meaning |
| --- | --- |
| `pending_approval` | Waiting for the approvals the policy requires |
| `approved` | Approved; waiting out `wait_minutes`, if any |
| `deploying` | Being activated |
| `active` | The environment now runs this release |
| `superseded` | A newer deployment became active in the same environment |
| `rejected`, `cancelled`, `failed` | Ended without activating |

Rules:

- **One open deployment per environment.** While one is `pending_approval`, `approved` or `deploying`, another request is `409 deploy_in_progress`.
- **Freeze windows.** A promotion requested inside a freeze window is `423 freeze_window`. A rollback ignores freeze windows.
- **Approvals.** `POST .../deployments/{dep}/approve` counts one approval per person. The person who requested the deployment and the author of the release's commits cannot approve it: `403 self_approval`.
- **Reject.** `POST .../reject` needs a `reason` and is for someone who could approve: `dbt:deploy`, and neither the requester nor the author of the release's commits (`403 self_approval` otherwise).
- **Cancel.** `POST .../cancel` ends a deployment that is waiting for approval. Only the person who requested it, or someone with `dbt:policy:manage`, can cancel it (`403` otherwise). The requester needs `dbt:deploy`, as for any deployment.
- **Wait.** If the policy has `wait_minutes`, activation happens that long after the last approval. A background pass in the server activates due deployments every few seconds, also when `dbt.job_executor = none`; a deployment is also settled when someone lists or opens deployments or opens the inbox. The audit line of such an activation names the system as the actor, never the person whose read settled it.
- **Rollback.** Needs no approval. It accepts only a release that was already active in that environment before; any other release is `400`, and the release the environment already runs is `409`.
- **Timeline.** Each deployment lists every step (requested, approved, activated, and so on) with who did it and when.

A deployment waiting for approval, and the same deployment once it is active:

![A deployment waiting for approval, light](/img/platform/dbt-studio/deployment-pending-light.png)
![A deployment waiting for approval, dark](/img/platform/dbt-studio/deployment-pending-dark.png)
![An active deployment with its approval, light](/img/platform/dbt-studio/deployment-active-light.png)
![An active deployment with its approval, dark](/img/platform/dbt-studio/deployment-active-dark.png)

`GET /projects/{id}/deployments` lists deployments. Filters: `environment`, `status` (repeat it for several), `limit` (1–100, default 25) and `cursor`.

## What runs use

When an environment has a release, a job run in it checks out the release's commit, not the environment's git ref. The run records `release_id` and `git_sha`. An environment with no release behaves as before and uses its git ref.

## Inbox

The **Home** page of dbt Studio shows the inbox as *My work*.

![Home with a deployment waiting for approval, light](/img/platform/dbt-studio/deploy-home-light.png)
![Home with a deployment waiting for approval, dark](/img/platform/dbt-studio/deploy-home-dark.png)


`GET /inbox` returns what needs the caller's attention across the workspace:

- `deployment_approval`: deployments waiting for an approval the caller is allowed to give.
- `failed_run`: failed job runs from the last 7 days.
- `change_request`: always empty for now.

## Limits

- Per-environment scoping of `dbt:deploy` does not exist: the permission applies to every environment in the workspace.
