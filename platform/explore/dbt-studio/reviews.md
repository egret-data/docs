---
sidebar_position: 14
---

# Reviews

A review is a verdict on a [pull request](./change-requests): **approve**, **request changes** or **comment**. Egret keeps its own reviews and reads the ones made on the Git host, then publishes the result as the commit status `egret/review` on the head commit.

:::note
The merge gate, merge, files, diff and the policy are described in [Merge gate](./merge-gate). How many approvals are needed now comes from the [policy](./merge-gate#egretyml): one by default, two for a model-extending change.
:::

## Give a review

To ask someone for a review, see [Ask for a review](./change-requests#ask-for-a-review).

On the pull request page, open the **Files changed** tab and choose **Review changes** (or follow the merge box, which opens the same form on **Conversation**), then choose a verdict and send it. Request changes needs a message (up to 10 000 characters). A review belongs to the commit that was the head when you sent it.

- A new verdict from the same person replaces their earlier approve or request-changes on the same commit; the earlier one is shown as dismissed (superseded).
- You cannot approve or request changes on your own pull request (`self_review`). A comment is always allowed.
- If the head moved while you were reviewing, the review is refused (`review_head_changed`): reload and review the new commit.
- Reviews can be sent only while the request is open.

![A reviewer's view with an approval counted](/img/platform/dbt-studio/reviews-approved.png)

## What counts

Each review is shown as counted or not, with the reason. It does not count when it is:

| Reason | Meaning |
| --- | --- |
| `dismissed` | Dismissed, or replaced by a newer verdict of the same person |
| `stale` | Made on an older commit. A new commit marks earlier reviews stale |
| `comment` | A comment is not a verdict |
| `author` | Written by the author of the pull request |
| `unmapped_login` | A host review whose login is not linked to an Egret user |
| `missing_permission` | The reviewer lacks `dbt:review` in this workspace |

## The `egret/review` status

Egret posts `egret/review` on the head commit whenever it changes (not when the same state is already posted):

- `failure`: at least one counted request for changes.
- `success`: enough counted approvals, as the [policy](./merge-gate#egretyml) counts them (a model-extending change needs two by default).
- `pending`: otherwise.

It is posted only when the project has a [Git connection](./git-connection). To require it, add `egret/review` next to `egret/ci` as a required status check in the branch protection of the default branch on the host.

## Reviews made on the host

Egret reads reviews from the host when it receives the `pull_request_review` webhook event (submitted, edited, dismissed) and in the 5-minute reconcile. Enable that event on the webhook of the repository. A review dismissed on the host is dismissed in Egret.

A host review counts only if its login is linked to an Egret user. See below.

## Host identities

**Settings → Git connection → Host identities** maps a host login (case-insensitive) to a user of the workspace. Only someone with `dbt:policy:manage` (`ws_admin`) can add, change or remove a link, so a person cannot claim someone else's login. The user must belong to the workspace, otherwise the call answers 404. Changes are audited (`dbt_host_identity:set`, `dbt_host_identity:delete`).

## Dismiss a review

A reviewer can dismiss their own review; dismissing someone else's needs `dbt:policy:manage`. A reason is required. Dismissing is audited (`dbt_review:dismiss`) and is safe to repeat.

## Permissions

| Action | Permission |
| --- | --- |
| See reviews and host identities | `dbt:cr:read` |
| Give or dismiss your own review | `dbt:review` and `dbt:cr:read` |
| Dismiss another person's review; manage host identities; reload the policy; raise a class | `dbt:policy:manage` |
| Merge | `dbt:merge` and `dbt:cr:read` |
| Override an unmet gate | `dbt:gate:override` (platform) |
| Set the workspace floor | `dbt:gate:floor` (platform) |

`ws_admin` and `ws_editor` have `dbt:review`; `ws_viewer` has no `dbt:*` permission. Each key needs `dbt:read` too.
