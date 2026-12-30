---
sidebar_position: 9
---

# Pull requests

A pull request is a branch of a dbt project proposed for merge, seen from Egret. Its number is the pull request's number on the Git host, so `#N` in a squash commit message matches it and the release. Egret starts CI on every new commit of the branch.

The project needs a [Git connection](./git-connection) first; without one every pull request call answers that the project is not connected.

A pull request can close issues through `Closes EG-9` in its description or through links made on either page; see [Plan work with issues](./plan-work-with-issues).

## Create a pull request

There are three ways, and all open the same dialog:

- **Plan → Pull requests → New pull request**. Pick the **Project** (shown when the workspace has several), the **Base branch** (filled in with the project's default branch) and the **Branch to merge**.
- In dbt Studio, on a branch other than the default one, press **New pull request** in the status bar. The branch is filled in.
- On an issue, press **Create pull request** next to its branch. The branch and `Closes EG-9` are filled in; see [Plan work with issues](./plan-work-with-issues#create-a-branch).

Then give a **Title** (filled in from the branch name), optionally a **Description (optional)**, choose whether to **Open as a draft**, and press **Create pull request**.

**Branch to merge** is a search box over the branches on GitHub. It matches the start of the name, and capital letters count. It lists at most 100 names, the default branch first; when not every branch is listed, it says so: type the start of the name. A person can ask for the list 60 times a minute.

The branch must exist on the remote. In Studio, if it does not, the dialog says so and offers **Push branch and create**; without a Studio session it tells you to push from the Git panel. A branch can have one open pull request, and the default branch cannot be the head.

Once a branch has an open pull request, the Studio status bar shows a chip with its CI state instead of the button.

## The Pull requests page

**Plan → Pull requests** lists the pull requests of all dbt projects of the workspace, newest first.

![The Pull requests page with the search box, the Open and Closed tabs, and rows with their review state, CI mark and issue keys](/img/platform/dbt-studio/changes-list-light.png)

- The tabs **Open** and **Closed** show their counts. **Closed** includes merged requests; **Merged**, shown under that tab, keeps only those.
- **Mine** keeps the requests you opened.
- A row shows the state, the title, the number, the project (when there are several), the author, the time, the review state (**Review required**, **Approved** or **Changes requested**), the CI mark of an open request, and the keys of the linked issues. The keys need `dbt:plan:read`.
- **Show more** loads the next page.
- The sidebar shows the number of open pull requests of the workspace next to **Pull requests**.
- `/` moves the cursor to the search box.

### Search

The search box is the page's `?q=`, one text of at most 500 characters with at most 20 different terms. The list opens with `is:open`. Every word without a qualifier must appear in the title; `#50` also finds pull request 50. `"two words"` is one value, and all terms must hold.

| Qualifier | Values |
| --- | --- |
| `is:` | `open`, `closed` (merged too), `merged`, `draft` |
| `review:` | `required`, `approved`, `changes-requested` |
| `author:` | `@me`, a person's name, a person's id or a GitHub login |
| `project:` | a dbt project name |
| `head:` | a branch name, written exactly |

The counts on the tabs follow the search, without its `is:` terms. Addresses saved before the search box, such as `?status=merged&mine=1` or `?branch=fix/orders`, open as the matching search.

:::note
The list decides the review state from what Egret already holds. For a request whose changed files Egret has not yet read for the newest commit, it can say **Review required** although the request's own page shows it as approved.
:::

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
| Search the branches in the **New pull request** dialog | `dbt:cr:read` and `dbt:cr:create` |
| Create a request; edit, close or reopen your own | `dbt:cr:create` |
| Edit, close or reopen someone else's | `dbt:manage` |

Every key needs `dbt:read` as well. `ws_editor` has `dbt:cr:read`, `dbt:cr:create` and `dbt:ci:run`. `ws_admin` has these and `dbt:ci:preview`. The buttons follow what the server says you may do on each request.
