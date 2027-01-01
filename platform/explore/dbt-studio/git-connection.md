---
sidebar_position: 8
---

# Git connection

A pull request is a pull request on your Git host, so Egret needs to talk to the host. The **Git connection** of a project holds the token Egret uses to open and read pull requests and post CI results, and the webhook the host calls when something changes. Only GitHub is supported.

## Connect a project

You need the `dbt:manage` permission. Open the project, then the **Git connection** tab.

![Git connection of a project, light](/img/platform/dbt-studio/git-connection-light.png)
![Git connection of a project, dark](/img/platform/dbt-studio/git-connection-dark.png)
![Git connection of a project, narrow screen](/img/platform/dbt-studio/git-connection-narrow.png)

1. Under **Token**, choose the workspace secret that holds the token in **Secret that holds the token**, then press **Connect** (**Save** once connected). **Save** stays off while the secret in use is selected; a line under it says so. Pick another secret to change the token.
2. Egret checks the token against the repository. A token that is wrong or lacks rights is refused with a message that says so; a host it cannot reach is reported separately.
3. Under **Webhook**, copy the URL (it starts with `automation.browser_url`, see [Configuration](#configuration); the host must be able to reach that address), then create a webhook in the repository's settings on the host with content type JSON and the events **Pull requests** and **Pushes**.
4. Press **Create webhook secret**, copy the secret that appears and paste it into the host's webhook. The secret is shown **once**; after you press **I have copied it** it cannot be read again.

The token is a workspace secret of the basic-auth kind, with the token as its password. A fine-grained GitHub token needs Contents, Pull requests and Commit statuses (read and write) and Metadata (read). Egret stores only the secret's id: the token never appears in the API, the logs or the audit log.

## Another repository

A project keeps its repository once it has a pull request in Egret, whether that pull request is open, closed or merged. Saving a **Repository URL** that names another repository answers `409 project_repository_in_use`: *This project already has pull requests. Create a new dbt project for another repository.* Nothing else in the same save is written. The **API URL** of its Git host keeps its host and port for the same reason, also after the connection was removed through the API and made again (the tab has no button to disconnect).

Another way of writing the same repository is accepted: HTTPS or SSH, with or without `.git`, and different upper and lower case. A project without pull requests can move, so you can correct a wrong address right after you create the project.

If you rename a repository on GitHub, or transfer it to another owner, set the new address as the **Repository URL**. Egret accepts it when GitHub reports the same repository under exactly that name; an older name that GitHub only forwards is refused. Until you change it, webhooks that name the new repository are ignored, and changes on GitHub arrive with the regular sync instead of at once.

Egret needs to have read the repository's id from GitHub first. It does so when you connect the Git host, and within about 5 minutes after an upgrade for projects connected before. When a rename is refused, the code stays `409 project_repository_in_use` and the message says why: the project has no Git host connection, the id is not read yet, the token cannot read the new name, GitHub did not answer, or the name is an old one that GitHub only forwards.

## A repository made again under the same name

If the repository is deleted and made again, or another repository takes its name, GitHub reports a different repository id. Egret asks for that id in every regular sync (every 5 minutes) and again before it writes anything, and writes nothing to the other repository:

- creating, changing, closing, reopening and merging pull requests, creating a branch from an issue, **Push** in Studio and **reloading the policy** answer `409`;
- webhooks are answered `ignored` and the regular sync leaves the pull requests as they are;
- commit statuses are kept and not sent. They are sent if the original repository comes back; a status still waiting 7 days after it was queued is dropped.

When GitHub does not answer that question, the write is refused too (`502`; `422 git_host_unauthorized` when it refuses the token), and nothing changes about the connection. A commit status is then retried like any other failed one.

The **Git connection** tab shows a warning at the top with the reason, and a refused action shows the same sentence. In the API it is the connection's `problem` field (`GET .../git-host`, `dbt:manage`), and the audit log gets one `dbt_git_host:repository_changed` entry. The problem clears by itself when the original repository answers under the name again.

![Warning on the Git connection tab when the repository under the stored name is a different one](/img/platform/dbt-studio/git-connection-problem.png)

Connecting again does not help a project that has pull requests, because they belong to the old repository: create a new dbt project. A project without pull requests recovers when you connect again: press **Connect again** to keep the token secret, or choose another one and press **Save**.

Egret learns which repository it is through the Git host connection. Without one, **Push** in Studio is not checked.

## Status

| Row | Meaning |
| --- | --- |
| **Repository** | `owner/name`, taken from the project's repository URL. |
| **Token** | Whether the last check worked, and when it ran. |
| **CI results** | Whether Egret manages to post commit statuses (`egret/ci` and one per check) on the host. A failure to post never turns CI red. |
| **Last webhook** | When the host last called Egret and what Egret answered. |

## Rotate the webhook secret

Press **Rotate webhook secret**. Egret makes a new secret and shows it once. The old secret keeps working for 10 minutes, so you can update the host without missing a delivery.

## Webhook behaviour

- The call is checked with the HMAC-SHA256 signature in `X-Hub-Signature-256`, computed over the raw body. Every authentication failure gets the same `404`: a wrong signature, an unknown project, a project without a webhook, and a missing delivery header.
- The body is at most 1 MiB; a larger one is refused with `413`.
- Each project accepts at most 300 deliveries per minute. Beyond that the route answers `429` before any signature check, and GitHub retries the delivery later. Requests with a wrong signature have a separate rate limit, so noise from a bad caller cannot use up the budget of real deliveries.
- A delivery id seen before is answered `200` with outcome `duplicate` and not processed again.
- Pull requests from forks are ignored: Egret does not run code from outside the repository on your engine.
- Webhooks can be lost. Every 5 minutes Egret compares open pull requests with the host and fixes what differs, so a switched-off webhook only delays updates.

## Configuration

| Key | Environment variable | Default | What it does |
| --- | --- | --- | --- |
| `dbt.webhooks_enabled` | `EGRET_DBT__WEBHOOKS_ENABLED` | `true` | Kill switch. `false` makes `/api/hooks/dbt/...` answer `404` to every request; pull requests then catch up at the 5-minute reconcile. |
| `automation.browser_url` | `EGRET_AUTOMATION__BROWSER_URL` | `automation.public_url` | The address people and the Git host reach Egret on. It is the start of the webhook URL and of the links in commit statuses. Set it to the public address; `automation.public_url` is the renderer's in-cluster address and is only a fallback. |
| `dbt.preview_enabled` | `EGRET_DBT__PREVIEW_ENABLED` | `false` | Turns [Preview](./preview) on. While `false` the preview route answers `404` and the **Preview** tab is hidden. |
| `dbt.ci_stale_days` | `EGRET_DBT__CI_STALE_DAYS` | `14` | Days without activity after which an open pull request loses its [CI schema](./ci-checks). Allowed range 1 to 365; a project can set its own value in its CI settings. |

## Permissions

| Action | Permission |
| --- | --- |
| See the connection, connect, disconnect, create or rotate the secret | `dbt:manage` |

## Further reading

- [Pull requests](./change-requests)
- [CI checks](./ci-checks)
