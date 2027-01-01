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

**Branch to merge** is a search box over the branches on GitHub. It matches the start of the name, and capital letters count. It lists at most 100 names. The default branch is the one a pull request merges into, so it is not among the choices. When not every branch is listed, it says so: type the start of the name. A person can ask for the list 60 times a minute.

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

Open a row. The header has the title with its number, **View on GitHub** (the pull request on the host) and, when you may, **Close** or **Reopen**; a merged request cannot be reopened. Under it stand the state (**Open**, **Draft**, **Merged** or **Closed**) and who wants to merge which branch into which. The number of commits joins that sentence once the **Commits** tab has loaded. A line under the header says where the merge stands; choosing it takes you to the merge box.

A merged request whose change runs in an environment says so under the header: **Live in production**, **In staging** or **Reverted by #55**, where `#55` opens the pull request that reverted it. It needs `dbt:environment:read`; see [See where a change is running](./plan-work-with-issues#see-where-a-change-is-running) for what the words mean and when there are none.

![The header of a merged pull request that is live in production](/img/platform/dbt-studio/cr-delivery-production.png)

![The header of a merged pull request that was reverted by #55](/img/platform/dbt-studio/cr-delivery-reverted.png)

The page has these tabs:

- **Conversation**: the description first, then what happened to the request in time order (opened, edited, new commit pushed, CI queued, started, passed, failed, errored, cancelled or superseded, merged, closed, reopened) with its [reviews](./reviews) and comments, then the merge box, then the comment box with **Close pull request** beside **Comment**. **Show older entries** loads the earlier part. The merge box says where reviews, checks and conflicts stand, lists the other rules that are not met and folds the met ones; it is the [merge gate](./merge-gate) and the merge control. If you may not review the request, it says so.
- **Commits** lists the commits of the branch with author and time, at most 250; the page says when there are more on the host.
- **Checks** has its own page: [CI checks](./ci-checks).
- **Files changed** lists the changed files with their owners and shows the diff of one file; see [Files and diff](./merge-gate#files-and-diff). **Review changes** opens the review form there. If new commits are pushed while you read, the page keeps the commit you were looking at and says **New commits were pushed. Reload to review them.** A review is for the commit you saw, so it is refused until you reload.
- **Impact** compares the head manifest with the baseline release (the manifest diff).
- **Plan** has its own page: [Plan](./plan).
- **Preview** appears only when you may use it: [Preview](./preview).

On the **Conversation** tab, a column beside the conversation has [**Reviewers**](#ask-for-a-review) (who was asked, who reviewed and who is waited on), **Development** (the issues of this request), the linked [design](./designs#the-design-card-on-a-pull-request) and **Details** (the head commit, the CI schema and, when the host reports conflicts, what to do about them). The other tabs use the full width.

![The Conversation tab of a pull request](/img/platform/dbt-studio/cr-conversation-light.png)

![The Files changed tab of a pull request](/img/platform/dbt-studio/cr-files-changed-light.png)

### Ask for a review

In **Reviewers**, the gear (**Ask for a review**) opens a menu with a search field by name. It searches when you pause typing, at most 60 times a minute; beyond that the menu says so. Tick up to 10 people; untick a person to take the request back. You can ask on an open request, drafts included, if you have `dbt:cr:create`; without it there is no gear. **Request a review** in the merge box opens the same menu.

![The reviewers menu of a pull request](/img/platform/dbt-studio/cr-ask-reviewers.png)

- Only people of the workspace who may open the request and hold `dbt:review` can be asked. The author cannot.
- Each person shows as waiting, approved, changes requested or commented. Only a review of the newest commit counts here, so after a push an asked person shows as waiting again.
- People named by an owner rule of the policy stay in the list and cannot be removed.
- Asking does not change the [merge gate](./merge-gate).
- The request appears in the person's [Home inbox](#home-inbox). It leaves the inbox when they review the newest commit, when the request is taken back, or when the pull request is merged or closed. A review that only comments clears this item too; an item that comes from an owner rule stays until you approve or request changes.
- The timeline records who was asked and whose request was taken back.
- The request stays in Egret: nothing is sent to the host. A person who has not opened the pull request after about a minute also gets a [mail](./plan-work-with-issues#mail).

![A pull request waiting for review in the Home inbox](/img/platform/dbt-studio/cr-review-inbox.png)

### Ready for review, title and description

A draft has **Ready for review** in the merge box.

![The merge box of a draft](/img/platform/dbt-studio/cr-draft-ready.png)

**Edit** beside the title, and on the description, changes the text in place. Both are sent to the host. If the text on the host changed while you were editing, nothing is saved and the page says so (`change_request_text_stale`), so that you can edit the current text.

![Editing the title of a pull request](/img/platform/dbt-studio/cr-edit-title.png)

Both actions are for the author with `dbt:cr:create`, or a person with `dbt:manage`.

On a narrow screen the side column stands under the conversation.

![A pull request on a narrow screen](/img/platform/dbt-studio/cr-narrow.png)

### Comments

Write under the timeline, in Markdown (a comment cannot be empty), with the same length and rate limits as a comment on an [issue](./plan-work-with-issues). You can edit your own comment; you can delete your own, and a person with `dbt:manage` can delete anyone's. A deleted comment stays in the timeline as deleted. Comments are also possible after the request is merged.

Type `@` to [mention a person](./plan-work-with-issues#mention-a-person) who can open the pull request. Comments stay in Egret: they are not sent to the host, and comments written on the host are not shown. A comment is not a review and never counts for the merge gate. An issue key or a closing word in a comment links nothing.

Titles, descriptions, draft state, close and reopen are sent to the host; state, new commits, merge and close on the host are brought back by webhook or the 5-minute reconcile. **Sync** (shown when the request is out of date) refreshes it now. Reviews have their own page: [Reviews](./reviews).

## Home inbox

The dbt Home inbox lists, for your own requests: **CI failed**, **CI could not run**, **Merged by someone else** and **Closed by someone else**. It also says when a review asked for changes or approved, when the host blocks the merge, and when someone [asks you to review](#ask-for-a-review) or an owner rule does, and when a comment [mentions you](./plan-work-with-issues#mention-a-person); see [Inbox](./releases-and-deployments#inbox).

## Errors

Every error is shown as a sentence, for example that the branch is not on the remote yet, that the host could not be reached, or that the request does not exist. The host's own text is shown only after secrets are removed from it.

## Permissions

| Action | Permission |
| --- | --- |
| See requests, commits, comments, CI runs and the plan | `dbt:cr:read` |
| Comment; edit or delete your own comment | `dbt:cr:read` and `dbt:cr:create` |
| Ask for a review or take the request back | `dbt:cr:read` and `dbt:cr:create` |
| Delete someone else's comment | `dbt:cr:read`, `dbt:cr:create` and `dbt:manage` |
| Search the branches in the **New pull request** dialog | `dbt:cr:read` and `dbt:cr:create` |
| Create a request; edit, close or reopen your own | `dbt:cr:create` |
| Edit, close or reopen someone else's | `dbt:manage` |

Every key needs `dbt:read` as well. `ws_editor` has `dbt:cr:read`, `dbt:cr:create` and `dbt:ci:run`. `ws_admin` has these and `dbt:ci:preview`. The buttons follow what the server says you may do on each request.
