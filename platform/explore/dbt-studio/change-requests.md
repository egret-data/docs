---
sidebar_position: 9
---

# Pull requests

A pull request is a branch of a dbt project proposed for merge, seen from Egret. Its number is the pull request's number on the Git host, so `#N` in a squash commit message matches it and the release. Egret starts CI on every new commit of the branch.

The project needs a [Git connection](./git-connection) first; without one every pull request call answers that the project is not connected.

A pull request can close issues through `Closes EG-9` in its description or through links made on either page; see [Plan work with issues](./plan-work-with-issues).

## Create a pull request

In dbt Studio, on a branch other than the default one, press **New pull request** in the status bar. Give a title, optionally a description, a base branch (default: the project's default branch) and whether it is a draft.

The branch must exist on the remote. If it does not, the dialog says so and offers **Push branch and create**. Without a Studio session it tells you to push from the Git panel. A branch can have one open pull request, and the default branch cannot be the head.

Once a branch has an open pull request, the status bar shows a chip with its CI state instead of the button.

## The Pull requests page

**Plan → Pull requests** lists the requests of a project.

![Pull requests page, light](/img/platform/dbt-studio/changes-list-light.png)
![Pull requests page, dark](/img/platform/dbt-studio/changes-list-dark.png)
![Pull requests page, narrow screen](/img/platform/dbt-studio/changes-list-narrow.png)

- The tabs **Open**, **Merged** and **Closed** show their counts, taken from the server.
- **Mine** keeps the requests you opened. **Branch** filters by head branch. Both stay in the page address, so a link keeps them.
- The sidebar shows the number of open requests next to **Pull requests**.
- On a screen narrower than 900 px the **Author** and **Updated** columns fold into a line under each title, so the list fits without sideways scrolling.

## The pull request page

Open a row. The header has the title, status, branches, **View on GitHub** (the pull request on the host) and, when you may, **Close** or **Reopen**. A merged request cannot be reopened.

- **Overview** shows the CI schema and a **timeline**: opened, edited, new commit pushed, CI queued, started, passed, failed, errored, cancelled or superseded, merged, closed, reopened. If the host says the request cannot be merged, a warning says so.
- **Files** lists the changed files with their owners and shows the diff of one file; see [Files and diff](./merge-gate#files-and-diff).
- The **Design** card links the design this change implements: [Designs](./designs#the-design-card-on-a-pull-request).
- **Impact** compares the head manifest with the baseline release (the manifest diff).
- **Reviews** shows the reviews and lets you give one: [Reviews](./reviews).
- **Checks** and **Plan** have their own pages: [CI checks](./ci-checks), [Plan](./plan).
- **Preview** appears only when you may use it: [Preview](./preview).

Titles, descriptions, draft state, close and reopen are sent to the host; state, new commits, merge and close on the host are brought back by webhook or the 5-minute reconcile. **Sync** (shown when the request is out of date) refreshes it now. Reviews have their own page: [Reviews](./reviews).

## Home inbox

The dbt Home inbox lists, for your own requests: **CI failed**, **CI could not run**, **Merged by someone else** and **Closed by someone else**. It also says when a review asked for changes or approved, when the host blocks the merge, and when an owner rule asks you to review; see [Inbox](./releases-and-deployments#inbox).

## Errors

Every error is shown as a sentence, for example that the branch is not on the remote yet, that the host could not be reached, or that the request does not exist. The host's own text is shown only after secrets are removed from it.

## Permissions

| Action | Permission |
| --- | --- |
| See requests, CI runs and the plan | `dbt:cr:read` |
| Create a request; edit, close or reopen your own | `dbt:cr:create` |
| Edit, close or reopen someone else's | `dbt:manage` |

Every key needs `dbt:read` as well. `ws_editor` has `dbt:cr:read`, `dbt:cr:create` and `dbt:ci:run`. `ws_admin` has these and `dbt:ci:preview`. The buttons follow what the server says you may do on each request.
