---
sidebar_position: 11
---

# Plan work with issues

Issues track the work of a workspace next to the dbt projects: bugs, features and tasks with a title, a description, a status, labels and a milestone. They live in the workspace rather than in one dbt project, and a pull request can close them.

The **Plan** group sits first in the Pipelines sidebar:

| Entry | Address | Page |
| --- | --- | --- |
| **Issues** | `/pipelines/{workspace}/issues` | The list; an issue is `/pipelines/{workspace}/issues/EG-9` |
| **Pull requests** | `/pipelines/{workspace}/changes` | The [pull request](./change-requests) pages, with the same addresses as before |
| **Projects** | `/pipelines/{workspace}/board` | The board |
| **Milestones** | `/pipelines/{workspace}/milestones` | The list of milestones |

![The Issues list with the Plan menu on the left](/img/platform/dbt-studio/plan-list-light.png)

**Issues**, **Projects** and **Milestones** appear only for someone who holds `dbt:plan:read` (and `dbt:read`) and when the planning API answers. While the server answers `501`, `404` or `503` for planning, only **Pull requests** is left in the group, if the reader holds `dbt:cr:read`. **Pull requests** shows the number of open pull requests of the workspace. **Changes** is no longer an entry under **Build**; its old address still opens **Pull requests**.

## Shortcuts

On the Plan pages, `c` opens **New issue** and `/` moves the cursor to the search box; on **Pull requests**, `/` does the same. A single key does nothing while a field, a menu or a dialog has the cursor, with Ctrl, Cmd or Alt, during an input method composition or while a key repeats. The shortcuts can be switched off in the user menu (top right) under **Keyboard shortcuts on Plan pages**; the choice is kept in this browser. `Ctrl/Cmd + Enter` sends a comment or saves the description.

## Issues and sub-issues

An issue has a title, a key `EG-<number>`, a Markdown description, a type (**Bug**, **Feature** or **Task**), a status, up to 10 assignees, up to 20 labels and an optional milestone. Its status is **Todo**, **In progress**, **In review** or **Done**. **Closed** means **Done**: closing with **Close issue** closes it as completed, and **Close with a reason** records `completed`, `not planned` or `duplicate`. Setting any other status on a closed issue reopens it; **Reopen issue** sets it back to **Todo**.

![An issue with a Markdown description, sub-issues, comments and the side column](/img/platform/dbt-studio/plan-issue-light.png)
![The same issue in dark mode](/img/platform/dbt-studio/plan-issue-dark.png)

- An issue can have one parent and up to 100 sub-issues, at most 8 levels deep. The list and the issue page show a ring such as **1 / 3** for the closed sub-issues. A sub-issue keeps its own type, labels, milestone, assignees and status.
- Closing a parent does nothing to its sub-issues, and closing the last sub-issue does not close the parent. A closed parent can still take new sub-issues. **Add existing issue** moves an issue under the parent; **Create sub-issue** opens a new Task under it.
- The description is Markdown: headings, lists, task lists, tables, code blocks, links, images as links and footnotes. Blocks are spaced as on GitHub (about 16 px between blocks, none before the first or after the last), and a task list has no bullet beside its box. Raw HTML is not rendered. Images are shown as links, so opening an issue makes no request to another site. Links open with `noopener noreferrer nofollow`. Large Markdown (for example a table over 1,000 cells or a long run of `*`, `_` or `~`) is shown as plain text.
- `EG-9` in a description or comment becomes a link to that issue. `#9` stays text: it is GitHub's number 9, not Egret's key. `EG-9` in the title of a pull request or a comment does not link anything; a link needs a closing keyword, below.
- The timeline records changes to the issue (label, assignee, type, milestone, status, parent, closing and reopening) and links to pull requests. Comments are Markdown too. Authors can edit their own comments; the author or someone with `dbt:manage` can delete a comment.
- If two people edit the same description, the second save answers that the text changed and shows both texts: **Keep mine** saves the second text, **Use theirs** keeps the saved one, or the text can be edited and saved again. Nothing is overwritten silently. Moving a card never loses text.
- The **…** menu on an issue deletes it. Delete is soft: its sub-issues become top issues, its links, branches and milestone are removed, and its number is never reused. There is no restore screen.

## Mention a person

Type `@` in an issue description, an issue comment or a [pull request comment](./change-requests#comments), and pick a name. A part of the name narrows the list; arrows move in it and `Enter` picks. The box shows `@name`; the saved Markdown holds `@[<user id>]`, which is also how a client of the API writes a mention.

![The list of people under the comment box after typing @](/img/platform/dbt-studio/plan-mention-picker.png)

![A sent comment with the mentioned name highlighted](/img/platform/dbt-studio/plan-mention-comment.png)

- In an issue you can mention people who can read plans. In a pull request comment you can mention people who can open that pull request. Guests, deactivated users, service accounts and people of other workspaces cannot be mentioned: the save is refused and nothing is written.
- One text can mention at most 20 different people.
- A mark inside code, a quoted block, an HTML comment, an HTML block, between `<code>` or `<pre>` tags, a link address or definition, image alt text or a footnote definition is not a mention. Text between other inline tags, such as `<del>`, can mention.
- A mark that is part of a web address written as it is, such as `www.example.com/@[<user id>]` with no space before the mark, is not a mention.
- Somebody who has left the workspace is shown as **Former member**.
- A pull request's title and description take no mentions.

### Who is told, and how

The person you mention gets an item in their [Home inbox](./releases-and-deployments#inbox). So does a person you assign to an issue. Nobody is told about their own mention or assignment. Editing a text tells only the people it adds, and removing a mention and writing it again does not tell the person a second time.

![Two items in the Home inbox: an issue with a mention and an issue assigned to you](/img/platform/dbt-studio/plan-mention-inbox.png)

The inbox shows one item per issue or pull request, **Mentioned** or **Assigned** (**Assigned** when both), until you open that page. Removing the mention, deleting the comment or issue, or taking the person off the issue removes the item. An item is shown only while you can read the issue or pull request.

### Mail

If the notice is still unread after about a minute, Egret also sends a mail to people who were mentioned, assigned or [asked to review](./change-requests#ask-for-a-review). It uses the workspace's [SMTP settings](../../workspace-settings/notifications); without them no mail is sent. The mail names the sender, the issue key or pull request number, the workspace and a link. It holds **no title and no text**.

- A person gets at most one mail per issue or pull request in 10 minutes. Notices that fall into those 10 minutes are not mailed later.
- No mail is sent to somebody who can no longer open the page, or for a review request that was taken back, already answered, or on a closed pull request.
- A failed send is tried three times in all. The inbox item stays.
- A mail that is already on its way can still arrive after you remove the mention. If the server stops in the middle of sending, the mail can arrive twice.
- There is no setting to turn these mails off for one person.

## Create a branch

**Development** on an issue offers **Create a branch** while the issue has no linked pull request. An issue can have several branches. Egret creates each one on GitHub from the tip of the project's default branch.

![Development on an issue with a new branch, a copy button and Create pull request](/img/platform/dbt-studio/plan-create-branch-light.png)

- **Branch name** is filled in from the issue: its number and title in lower-case ASCII, such as `9-book-refunds-on-the-day-of-the-order`, at most 60 characters. Vietnamese letters lose their marks (`đ` becomes `d`). You can change it to any name Git accepts, at most 200 characters, other than the default branch. Spaces, control characters and invisible characters (such as a zero-width space) are refused. An emptied field takes the suggested name.
- **dbt project** appears only when several dbt projects of the workspace have a GitHub connection. With none there is no button, and **Development** says why.
- A name that already exists on GitHub is refused; choose another one.
- If GitHub refuses (the token may not write, a branch rule, the rate limit), no branch is created and the dialog says why. If GitHub does not answer, the dialog asks you to look at GitHub before trying again. If the Egret server stopped in the middle of an earlier attempt and GitHub has no branch of that name, Egret still answers that the name exists for five minutes.
- When the attempt ended with GitHub not answering, the branch may exist on GitHub although the issue does not show it, and a pull request from it does not link by itself. Write `Closes EG-9` in the pull request description, or link the two from the **Development** menu.

Afterwards **Development** shows the branch with:

- a button that copies `git fetch && git switch <branch>`, to run in your own clone from a POSIX shell (such as bash or zsh);
- **Create pull request**, for someone with `dbt:cr:create`: the pull request dialog with this branch and `Closes EG-9` already filled in. GitHub opens no pull request for a branch without commits: push a commit to the branch first;
- an **x** (**Remove from this issue**), for someone who may create branches.

The first pull request Egret sees from this branch is linked to the issue, also when its description has no keyword. The branch entry then gives way to the pull request. **Remove from this issue** removes only Egret's record: the branch stays on GitHub, and a pull request opened from it later is no longer linked by the branch. A branch deleted on GitHub stays listed on the issue until you remove it this way. Creating a branch does not change the issue's status, assignees or milestone.

## Search

The search box is the page's `?q=` and the API's `q`, one text of at most 500 characters. The list opens with `is:open`. Without a qualifier every word must appear in the title or be the key (`EG-9`, any case); `"two words"` is one value, and all terms must hold.

| Qualifier | Values |
| --- | --- |
| `is:` | `open`, `closed` |
| `label:` | a label name; repeated, the issue has all of them; `label:a,b` means any of them |
| `assignee:`, `author:` | `@me`, a person's name or a person's id; never an email |
| `milestone:` | a milestone title |
| `type:` | `bug`, `feature`, `task` |
| `status:` | `todo`, `in-progress`, `in-review`, `done` |
| `reason:` | `completed`, `"not planned"`, `duplicate` |
| `parent:` | an issue key, such as `EG-1` |
| `no:` | `label`, `assignee`, `milestone`, `type`, `parent` |
| `sort:` | `created-desc` (default), `created-asc`, `updated-desc`, `updated-asc` |

A name, label, title or key that does not exist finds nothing. A value outside a fixed list (`is:banana`) is refused with a message under the box while the last list stays on screen. An unknown qualifier (`foo:bar`) is an ordinary word, because titles contain colons. A single-value qualifier given twice keeps the last one. The **Author**, **Labels**, **Milestones**, **Assignees** and **Types** menus write the same text, and **Assigned to me** toggles `assignee:@me`.

## Board (Projects)

There is one board per workspace at `/pipelines/{workspace}/board`. Its name is the workspace's name until somebody changes it; editors rename it in place. Every issue is on the board, in one of four columns: **Todo**, **In progress**, **In review** and **Done**. Columns show the 50 issues changed most recently, with **Show all N** to the list filtered by that column's status.

![The board with four columns, counts and cards](/img/platform/dbt-studio/plan-board-light.png)

- Move a card by dragging it, or with **Move to** on the card, using mouse, keyboard or touch. Moving a card to **Done** closes it as completed; moving it out of **Done** reopens it. A failed move puts the card back and says why.
- **Add item** at the foot of a column creates an issue in that column's status.
- The board refreshes every 30 seconds while it is visible and when the window gets the focus. There is no live connection.

## Milestones

A milestone groups issues and can have a due date. The list has **Open** and **Closed** tabs with their counts and **New milestone**. Each row shows the title, **Due by January 31** or **Past due by 3 days**, its description, a bar and **40% complete · 3 open · 2 closed**. Progress counts closed issues of any reason divided by every issue in the milestone. Milestones without a due date come last.

![The Milestones list with progress and due dates](/img/platform/dbt-studio/plan-milestones-light.png)

The title opens the Issues list with `milestone:"2027-01"` in the search box. The row menu has **Edit**, **Close** or **Reopen**, and **Delete**. Deleting a milestone leaves its issues without one. A closed milestone is no longer offered in an issue's milestone picker and keeps its issues.

## Labels

Labels belong to the workspace (at most 200), with one of eight colours: gray, red, orange, yellow, green, teal, blue, purple. Up to 20 labels fit on an issue. Picking a name that does not exist yet creates the label; **Edit labels** in a Labels menu opens the small dialog to rename, recolour or delete a label. Deleting a label removes it from every issue.

## `Closes EG-9`, and why `#9` is different

A pull request description can name an issue. The keywords are `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` and `resolved`, in any case, optionally followed by a colon and then the key:

```
Closes EG-9
```

This links the pull request to `EG-9`; merging it into the default branch closes the issue. `Closes EG-9, EG-10` links only `EG-9` because each key needs its own keyword. The keywords are read only while the pull request's base is the default branch, and the description is read again whenever it or the base changes until the pull request is merged. **Only text people can see counts.** Keywords inside inline code or a code block, an HTML comment, a footnote definition or image alt text do not link an issue. Text on the same line after a one-line HTML comment is visible and counts. Raw HTML is shown as text on the Egret page, so a keyword written inside an HTML tag is read here although GitHub hides the tag. An unclosed code block or comment runs to the end. Commit messages are not read.

**`EG-9` is Egret's key and `#9` is GitHub's number 9.** `#9` in a title, description or comment is never read as an issue of the workspace, and Egret never writes `Closes #N`: linking and closing always use `EG-<number>`. A repository connected in two workspaces is the one exception: `Closes EG-9` closes `EG-9` in each of them.

A link can also be made from both pages: **Development** on an issue picks a pull request, or **Development** on a pull request picks an issue. Both sides show the link and write an event in both timelines. A link made by a description keyword is shown as linked by the description and can be removed only by editing that description. Up to 10 issues link to one pull request and 10 pull requests to one issue; text beyond the first ten links is ignored.

## See where a change is running

**Development** on an issue shows each linked pull request's title and, under it, its number. For a merged pull request the line also says where its change is, such as `#45 · Live in production`. With several dbt projects the project follows the number, such as `#45 · shop · In staging`. The [pull request page](./change-requests#the-pull-request-page) shows the same words under its header, and the pull request icon of a sub-issue row carries them in its name. On the Issues list one icon stands for all linked pull requests of an issue: its name says the stage only when they all share it, and is the number of pull requests when their states differ.

| Text | Meaning |
| --- | --- |
| **Live in production** | The release that a production environment of the dbt project runs contains the change |
| **In staging** | Not in production; the release that a staging environment runs contains it |
| **Reverted by #55** | It runs in neither, and merged pull request `#55` reverts it |

A merged pull request with none of these has no text, and neither has one of a dbt project without environments. Production comes first: a change that runs in both reads **Live in production**.

![Development on an issue with three merged pull requests: live in production, in staging and reverted](/img/platform/dbt-studio/plan-delivery-development-light.png)
![The same Development block in dark mode](/img/platform/dbt-studio/plan-delivery-development-dark.png)

In **Sub-issues**, a row shows the number of the linked pull request. Hover the icon, or read it with a screen reader, to get the stage.

![Sub-issues of an issue, each row with the number of its merged pull request](/img/platform/dbt-studio/plan-delivery-sub-issues-light.png)
![The same sub-issues in dark mode](/img/platform/dbt-studio/plan-delivery-sub-issues-dark.png)

The text follows the release an environment runs. A deployment moves it when the environment takes the new release, and a [rollback](./releases-and-deployments) moves it back.

:::warning[Without safe publish, the tables change later]
**Live in production** says which release the environment runs, not that the tables are rebuilt. With [safe publish](./safe-publish), the data is published when the release becomes current. Without it, a deployment only sets the release, and the tables change with the next job run.
:::

A revert is a pull request whose description has a line that starts with `Reverts #45` or `Reverts owner/repo#45`, which is what GitHub's **Revert** button writes, for the same repository. The words do not count in the middle of a sentence (`never reverts`, `Partially reverts`), in a quote, struck text, a link label or code. The revert pull request must target the default branch when it is read: one merged into another branch that reaches the default branch later is not linked. It counts once it is merged and in the release. While the running release holds the change but not yet its revert, the change still reads as running there. A revert of a revert brings the change back.

To know what a release contains, Egret reads the commit history of the repository with the project's Git credential, only the commits and no files. Until it has read a release, no text is shown rather than a guess. A merge can make what was read old: a release made within ten minutes before the merge, or after it, is read again some five minutes after Egret hears of the merge. Until then a change that the merged pull request reverts shows no text for that release, never **Live in production** from the old reading. If the repository cannot be read, Egret tries again after 1, 5, 30 and 120 minutes, and then once a day while an environment runs the release, or once when the page of a deployment of that release is opened after that wait; the change shows no text for as long as that lasts.

A release whose commit is gone from the repository, or whose history is too long, is never read: what depends on it shows no text. An unread production release does not hide **In staging** when staging is known to run the change. **Reverted by** needs every environment to be read, because it says that no environment has the change.

:::note[What has no text, or an old one]
- A pull request merged before its repository was connected to Egret.
- A `git revert` pushed without a pull request is not seen.
- Reverts of pull requests that were open or merged before this version was installed are read once from the stored descriptions, shortly after the server starts.
- A squash merge into a branch other than the default one is found only if that same commit later reaches the default branch.
- After a dbt project moves to another repository, older releases keep what was read before; one that was never read gets no text.
- A history of more than 200,000 commits, or a clone over 1 GiB, is not read. A clone that takes more than 120 seconds counts as a failed try and is tried again.
:::

## What does and does not close an issue

**Merging a pull request into the default branch** closes each linked issue that is still open, as **completed**, also when the issue has open sub-issues. The other linked pull requests stay linked. Merging into another branch does nothing. An issue that was already closed keeps its own reason.

The merge that closes an issue is one Egret sees happen: the merge route in Egret, or a signed webhook message that a pull request was merged. A pull request that Egret finds already merged in any other way (its description is edited, a review comes in, the repository is connected later) links nothing and closes nothing, whatever its text says. If the merge message arrives later, it closes the issue once.

Other actions do not close an issue:

- Merging a pull request that was linked only after it was merged does nothing; a person closes the issue.
- The same merge message arriving again, or an older message arriving late, does nothing.
- Reopening an issue after a merge keeps it open; only a new merge closes it again.
- A later revert of the merge does not reopen the issue. It stays closed, and the pull request reads [**Reverted by**](#see-where-a-change-is-running) once the revert is running.
- Opening a branch, opening a pull request, marking it ready, reviewing it or closing it without merging never changes an issue's status.

The event in the issue timeline names the person who merged when the merge ran in Egret, such as **closed this as completed in #50**. A merge that happened on the host (through a webhook) has no name: its event is the full sentence **A pull request closed this issue as completed: #50**. A link made by a description keyword has no name either; it reads **A pull request that will close this issue was linked: #50**. Someone who only opened or edited the pull request is never shown as the closer.

## Permissions

All planning actions need the workspace feature `dbt` and `dbt:read` as well.

| Action | Permission |
| --- | --- |
| See issues, the board, milestones, labels and comments | `dbt:plan:read` |
| Create, edit, close, comment on, link and delete issues; manage labels, milestones and the board name | `dbt:plan:write` |
| Link or unlink a pull request from either page | `dbt:plan:write` and `dbt:cr:read` |
| Create a branch from an issue, or remove one from it | `dbt:plan:write`, `dbt:cr:read` and `dbt:develop` |
| See linked pull requests, their link events and the branches of an issue | `dbt:cr:read` |
| See the linked issues of a pull request | `dbt:plan:read` and `dbt:cr:read` |
| See where a merged pull request is running | `dbt:environment:read`, with the permission to see the pull request |

Editors and workspace admins hold `dbt:plan:read` and `dbt:plan:write` by default. **Viewers do not have `dbt:read` and cannot read plans until an administrator grants them the permission**, for example by adding `dbt:read` and `dbt:plan:read` to a role of their own.

Links do not widen access: the server leaves the data out and the page does not hide it. Without `dbt:cr:read`, linked pull requests come as `null` and a count (*2 linked pull requests*), link events and branches are left out, and a merge-closed issue says *A pull request closed this issue as completed* without a number. Without `dbt:plan:read`, the linked issues block on a pull request and its timeline events are left out. A keyword written in a description is part of that description and visible to everyone who can read the pull request. Nothing in the merge gate reads an issue, label, status or link: planning data never approves a design, pull request or deployment.

A comment can be edited by its author and deleted by its author or someone with `dbt:manage`. An issue can be deleted by its creator or someone with `dbt:manage`. Only people who can read plans can be assigned to an issue.

## Limits

| Thing | Limit |
| --- | --- |
| Issues per workspace (not deleted) | 20,000 |
| Sub-issues per parent / levels in a tree | 100 / 8 |
| Assignees / labels per issue | 10 / 20 |
| Pull requests per issue / issues per pull request | 10 / 10 |
| Labels / milestones per workspace | 200 / 200 |
| Comment / description | 10,000 / 60,000 characters |
| Comments per issue | 2,000 |
| People mentioned in one description or comment | 20 |
| Issue writes / comments | 60 / 30 a minute per person. Issue writes include links, labels, milestones, the board's name and new branches |

The write limits count per server: each API server process keeps its own minute counters, so two server processes can each allow the limit, and a restart starts the counters again. Title and description saves are protected by a version; if the version is old the save is refused and both texts are shown instead of overwriting. Every other field is last write wins. Control and bidirectional override characters are refused in titles, labels, milestones and branch names.

## GitLab

Pull requests in Egret need a GitHub or GitHub Enterprise connection; a GitLab repository can be cloned and edited in Studio and has no pull requests in Egret today. **Issues**, **Projects** and **Milestones** work fully in a workspace with a GitLab project. On a **Pull requests** page for such a project, the page says: "Pull requests need a GitHub connection. shop-gitlab is on another host." On an issue, **Development** offers no branch and no link when no dbt project in the workspace has a GitHub connection, and says why. GitLab merge requests need their own host implementation.

## Not there yet

The first version of planning does not include:

- **Open in Studio** for a branch made from an issue, and choosing any other branch of a repository when you create a pull request from **Development**.
- Notices about anything but mentions, assignments and review requests, such as a new comment on your issue or a change of status.

## Related

- [Pull requests](./change-requests)
- [The Plan of a pull request](./plan): the manifest impact, not the issues.
- [Pipelines app](./pipelines-app): the menu and addresses.
- [Permissions reference](../../reference/permissions.md) and [dbt API](../../reference/rest-api/dbt.md).
