---
sidebar_position: 6
---

# Releases & Deployments

A **release** is one commit of a dbt project, frozen so it can be deployed. A **deployment** moves a release into an environment. An environment runs the release it was last deployed with, so a job in that environment always checks out the same commit until you deploy another one.

All routes are under `/api/ws/{workspace}/dbt`. Every one needs `dbt:read` plus the permission shown.

| Permission | Allows |
| --- | --- |
| `dbt:release:read` | List and open releases and deployments; read the inbox |
| `dbt:release:create` | Create a release |
| `dbt:deploy` | Request, approve, reject and cancel a deployment; roll back |
| `dbt:policy:manage` | Change an environment's [promotion policy](./promotion-policy) |

A request without the permission is `403`, and the message names it, for example `You need dbt:deploy to approve deployments`.

New permissions are granted to `ws_admin` only. Every action below is written to the audit log.

## Create a release

On the **Deploy** page of dbt Studio, **Create release** asks for a commit SHA.

![Create release dialog, light](/img/platform/dbt-studio/create-release-light.png)
![Create release dialog, dark](/img/platform/dbt-studio/create-release-dark.png)


`POST /projects/{id}/releases` with `{"sha": "<40-character commit sha>"}`.

- The commit must be on the project's default branch. Otherwise the answer is `422 commit_not_on_default_branch`; the same error is returned when the repository does not have the sha. The message names the commit and the branch: `Commit abc1234 is not on the default branch main`.
- A release is created once per commit. A second request for the same sha is `409 release_exists`.
- The release records the commit, its author, the project's dbt version at that moment and a sequence number (`number`, shown as the label `r43`).

`GET /projects/{id}/releases` lists releases, newest first; `GET /projects/{id}/releases/{release}` opens one.

:::note
`image_digest` is always empty: nothing builds an image per release. `manifest_artifact_id` is set once the release's manifest has been compiled: right after the release is created if the project has a [CI environment](./ci-checks#ci-settings), otherwise by the first CI run that needs it. Until then it is empty.
:::

## Deploy a release

The **Deploy** page lists every environment with the release it runs, its latest deployment and its policy, then the releases and the deployments. An environment with no release shows **Running HEAD**, with a note that no release is pinned and runs use the latest commit of the branch.

![The Deploy page, light](/img/platform/dbt-studio/deploy-page-light.png)
![The Deploy page, dark](/img/platform/dbt-studio/deploy-page-dark.png)
![The Deploy release dialog, light](/img/platform/dbt-studio/deploy-release-dialog-light.png)
![The Deploy release dialog, dark](/img/platform/dbt-studio/deploy-release-dialog-dark.png)


`POST /projects/{id}/environments/{env}/deployments` with `{"release_id": "...", "kind": "promote" | "rollback", "note": "..."}`. A rerun uses its own route, `POST /projects/{id}/environments/{env}/redeploy`, and `kind: redeploy` is refused on the deployments route.

A deployment moves through these states:

| Status | Meaning |
| --- | --- |
| `pending_approval` | Waiting for the approvals the policy requires |
| `approved` | Approved; waiting out `wait_minutes`, if any. `activates_at` says when it activates |
| `deploying` | Being activated |
| `active` | The environment now runs this release |
| `superseded` | A newer deployment became active in the same environment |
| `rejected`, `cancelled`, `failed` | Ended without activating |

Rules:

- **One open deployment per environment.** While one is `pending_approval`, `approved` or `deploying`, a promotion behind it is `409 deploy_in_progress`. If the open one is `approved` and waiting out `wait_minutes`, the message says when it activates and that it must be cancelled first. A rollback is refused with the same code only while one is `deploying`; see **Rollback**.
- **Freeze windows.** A promotion requested inside a freeze window is `423 freeze_window`. A rollback ignores freeze windows.
- **Approvals.** `POST .../deployments/{dep}/approve` counts one approval per person. The person who requested the deployment and the author of the release's commits cannot approve it: `403 self_approval`. For a commit author the message is `You authored a commit in this release, so you cannot approve it`.
- **Reject.** `POST .../reject` needs a `reason`; without one the answer is `400 validation`, `A reason is required to reject`. Rejecting is for someone who could approve: `dbt:deploy`, and neither the requester nor the author of the release's commits (`403 self_approval` otherwise).
- **Cancel.** `POST .../cancel` ends a deployment that is `pending_approval` or `approved` (also while it waits out `wait_minutes`); a `deploying` one cannot be cancelled. Only the person who requested it, or someone with `dbt:policy:manage`, can cancel it (`403` otherwise). The requester needs `dbt:deploy`, as for any deployment.
- **Wait.** If the policy has `wait_minutes`, activation happens that long after the last approval. A background pass in the server activates due deployments every few seconds, also when `dbt.job_executor = none`; a deployment is also settled when someone lists or opens deployments or opens the inbox. The audit line of such an activation names the system as the actor, never the person whose read settled it.
- **Rerun the current release.** In a safe-publish environment the environment row on the Deploy page has **Run again** (label **Run the current release again**), which confirms and calls `POST /projects/{id}/environments/{env}/redeploy` with an optional `note`. It creates a `redeploy` deployment for the environment's current release (`kind: redeploy`, shown **Rerun of rN**), with the same permission, gate, approvals, freeze window and one-open-deployment rule as a promotion. It builds every model into a fresh `<schema>__r<n>_<k>` schema, audits it, and only then switches the views; see [Safe publish](./safe-publish#run-the-current-release-again). Direct job runs and pipeline model builds are refused there with `409 wap_build_refused`.
- **Rollback.** Needs no approval. It accepts only a release that was already active in that environment before; any other release is `400`, and the release the environment already runs is `409`. A rollback cancels the environment's `pending_approval` and `approved` deployments with the reason `Cancelled by rollback to rN` (the person rolling back is the actor) and goes ahead. Only a `deploying` deployment blocks it: `409 deploy_in_progress`. With [safe publish](./safe-publish), a rollback shows the older tables of that release again, without the rows added since.
- **Timeline.** Each deployment lists every step (requested, approved, activated, and so on) with who did it and when. Besides requested, approved and activated, it has `superseded` (when a newer deployment replaced it), `cancelled` and `rejected` (each with the actor and the reason).
- **Reading a deployment.** The list and the detail carry `requested_by` (`id`, `display_name`), `activates_at` (only while `approved`, else `null`), `viewer_can` (`approve`, `reject`, `cancel`: what the caller may do now) and, for each approval, the approver's `display_name`.

### The release page

A release has one page, `/pipelines/{workspace}/deploy/{project}/releases/{release}`. Its header shows the label, the first line of the commit message, the commit, and who created the release and when. Under it there is one card for each environment of the project; two cards sit side by side on a wide screen.

- A card shows that environment's newest deployment of this release, with its status, its actions and everything about it: the release it moves, the issues, the approvals and the timeline.
- An environment that has not had the release shows **Not deployed** and what it runs now, with **Deploy…** for those who may deploy there.
- A link to one deployment (`/pipelines/{workspace}/deploy/{project}/deployments/{dep}`, also the one in the inbox) opens the release page at that deployment. When it is not the newest one of its environment, the card says so and links to the newest.

A deployment waiting for approval, and the same deployment once it is active:

![A deployment waiting for approval, light](/img/platform/dbt-studio/deployment-pending-light.png)
![A deployment waiting for approval, dark](/img/platform/dbt-studio/deployment-pending-dark.png)
![An active deployment with its approval, light](/img/platform/dbt-studio/deployment-active-light.png)
![An active deployment with its approval, dark](/img/platform/dbt-studio/deployment-active-dark.png)

`GET /projects/{id}/deployments` lists deployments. Filters: `environment`, `status` (repeat it for several), `limit` (1–100, default 25) and `cursor`.

## Issues in this deployment

The card of a deployment on the [release page](#the-release-page) lists the [issues](./plan-work-with-issues) whose change it moves, under **Issues in this deployment**. Egret compares the release being deployed with the release the environment ran before, and reads the pull requests that each one contains. An issue is listed through the pull requests linked to it. One delivered pull request is enough: an issue with one merged pull request and another that is still open is listed as delivered.

![The issues a deployment delivered and took back, light](/img/platform/dbt-studio/deployment-issues-light.png)
![The issues a deployment delivered and took back, dark](/img/platform/dbt-studio/deployment-issues-dark.png)

The headings follow the status of the deployment:

| Deployment | Added by the new release | Removed by it |
| --- | --- | --- |
| `active`, `superseded` | **Delivered** | **Taken back** |
| `pending_approval`, `approved`, `deploying` | **Will deliver** | **Will take back** |
| `failed`, `rejected`, `cancelled` | **Would have delivered** | **Would have taken back** |

- A [revert](./plan-work-with-issues) that the new release contains takes the reverted change back. A rollback shows the opposite direction of the deployment it undoes.
- An issue that is both added and removed, for example when a change is reverted and made again by another pull request, is listed once, as added.
- A first deployment delivers everything its release contains.
- **Run again** deploys the release the environment already has, so it delivers no new change, and the page says so.
- When neither list has an issue, the page says **This deployment neither delivers nor takes back an issue.** That is also the case when a change and its revert are both new in the release.
- The lists are shown only when Egret has read both releases and no merge heard since can have changed what they contain. Until then, for example just after a release is created or a merge is heard, the page says that Egret is reading what the releases contain. It asks again every 15 seconds for ten minutes and then once a minute, while the tab is visible.
- If Egret cannot read a release, the page says so. A repository that cannot be reached is tried again several times first, so this is reported after about 2.7 hours. After that, opening the page a day or more after the last attempt asks for one more read. A release whose commit is gone from the repository, or whose history is too long to read, is not tried again.
- Each list shows at most 100 issues, those with the lowest numbers. The page does not say how many there are in all.
- Without `dbt:plan:read`, the page has no such section and no count.

`GET /projects/{id}/deployments/{dep}/issues` returns the same, and needs `dbt:plan:read` and `dbt:release:read`. `state` is `ready`, `pending` or `unavailable`; `brings` and `takes_back` are filled only when it is `ready`. `same_release` marks a rerun, and `truncated` says that a list was cut at 100.

## What runs use

When an environment has a release, a job run in it checks out the release's commit, not the environment's git ref. The run records `release_id` and `git_sha`. An environment with no release behaves as before and uses its git ref.

## Inbox

The **Home** page of dbt Studio shows the inbox as *My work*.

![Home with a deployment waiting for approval, light](/img/platform/dbt-studio/deploy-home-light.png)
![Home with a deployment waiting for approval, dark](/img/platform/dbt-studio/deploy-home-dark.png)


`GET /inbox` returns what needs the caller's attention across the workspace:

- `deployment_approval`: deployments waiting for an approval the caller is allowed to give. Needs `dbt:deploy` as well.
- `failed_run`: runs that ended `error` or timed out in the last 7 days, of jobs the caller created.
- `change_request`: one item per pull request that needs the caller, with `status`:
  - `changes_requested`, `approved`: the author's open request has an active review of that kind (changes requested wins).
  - `merge_blocked_by_host`: the Git host refused the merge, for example because of branch protection. It wins over the two above.
  - `needs_review`: the caller was [asked to review](./change-requests#ask-for-a-review) and can still do so, or an owner rule in `egret.yml` names the caller (`user:<id>`) for a file the request changes; a comment review of the current head clears the request but not the owner rule, which needs an approval or a change request. While Egret has not confirmed the changed files of the current head, an item says **may need your review**; opening the request reads them. Role and group owners are not listed yet.
  - `override_used`, `policy_invalid`: only for holders of `dbt:policy:manage`: a request merged in the last 7 days past an unmet gate, and a project whose `egret.yml` has errors. Without `dbt:cr:read` the first shows the number of the request and not its title.

  Each item links to the request page (`policy_invalid` to the project).
- `plan_notice`: your unread [mentions and assignments](./plan-work-with-issues#mention-a-person), one item per issue or pull request, `status` `mentioned` or `assigned`. Issues need `dbt:plan:read`, pull requests `dbt:cr:read`.
- `freshness_late`: a source or model whose freshness is late. `status` is `warn` or `error`; the screen shows **Late (warn)** or **Late (error)**. The item links to the node's **Freshness** tab in the [Catalog](./catalog).

![The Home page: a late source is a card in My work](/img/platform/dbt-studio/home-freshness-late.png)

Deployments and failed runs need `dbt:release:read` (deployment approvals also `dbt:deploy`); pull requests need `dbt:cr:read`; late freshness needs `dbt:run:read`; mentions and assignments need `dbt:plan:read` (issues) or `dbt:cr:read` (pull requests).

## Limits

- Per-environment scoping of `dbt:deploy` does not exist: the permission applies to every environment in the workspace.
