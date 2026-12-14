---
sidebar_position: 3
---

# Designs

A **design** is a short written plan for a pipeline change: the goal, the sources, the target models and their grain. You write it before you build, ask a colleague to approve it, and link it to the change request that implements it. The merge gate can then refuse a change whose design is not approved.

Designs live in the **Pipelines** app, under **Build → Designs** at `/pipelines/{workspace}/designs`. The menu item shows only when the workspace has the dbt module on and the server offers designs; otherwise it stays disabled.

## The Designs page

![The Designs list with a design in each state](/img/platform/dbt-studio/designs-list.png)

The list shows every design you may read, with its project, state, owners and deadline. **Search designs**, **Project** and **Filter by state** narrow it; the filters stay in the page address. **New design** (with `dbt:design:write`) asks for a project and a title and starts a draft from a template (`pipeline` or `blank`).

## The four states

| State | Label | Meaning |
|---|---|---|
| `draft` | Draft | Being written. Only the author, the owners and people with `dbt:manage` can edit it |
| `in_review` | In review | Submitted. The content is read-only until someone decides |
| `approved` | Approved | Accepted. Read-only; the version that was approved is kept |
| `rejected` | Changes requested | An approver asked for changes and gave a reason. The author edits and submits again |

![A draft design](/img/platform/dbt-studio/design-draft.png)

![A design in review, with Approve and Request changes](/img/platform/dbt-studio/design-in-review.png)

![An approved design](/img/platform/dbt-studio/design-approved.png)

![A design with changes requested, showing the reason](/img/platform/dbt-studio/design-rejected.png)

## Actions

Buttons that you may not use are hidden; the server checks the same rules.

| Action | From | To | Who |
|---|---|---|---|
| **Save** (edit) | draft, changes requested | same | an editor |
| **Submit for review** | draft, changes requested | in review | an editor; the content must not be empty or the untouched template (`design_empty`, 422) |
| **Withdraw** | in review | draft | an editor |
| **Approve** | in review | approved | an approver; an optional comment |
| **Request changes** | in review | changes requested | an approver; **a reason is required** (`design_reason_required`, 422) |
| **Reopen** | approved | draft | an editor |
| **Delete** | draft, changes requested | gone | an editor; refused with `design_in_use` while a change request links it |
| **Export** | any | unchanged | anyone who can read designs |

An **editor** is the author, an owner of the design or a holder of `dbt:manage`, who also has `dbt:design:write`. An **approver** has `dbt:design:approve` and is neither the author nor the person who submitted the current version: approving your own design answers `design_self_approval` (403). Reopening an approved design shows, before you confirm, the open change requests whose gate becomes unmet.

Comments are open in every state with `dbt:design:write`. The **History** tab lists every event and version.

### Export

**Export** downloads the design as `docs/designs/<name>.md`: the front matter followed by the body. Commit the file in Studio to keep the design next to the code. Export changes nothing on the server and is shown in every state.

![The Export button on an approved design](/img/platform/dbt-studio/design-export.png)

### Edit conflicts

Saving sends the version you started from. If someone saved a newer one, the server answers `design_stale` (409). The page keeps your text and offers **Discard and reload**. Metadata-only edits (title, owners, deadline, pipelines) do not create a new version.

## The Design card on a change request

The Overview tab of a change request has a **Design** card.

![The card with no design linked](/img/platform/dbt-studio/cr-design-empty.png)

**Link a design** lists the approved designs and the designs in review of the project. Linking in any state is allowed; the gate decides whether it is enough. The request's author, a holder of `dbt:cr:create` or `dbt:manage` may link or unlink, and they also need `dbt:design:read`. A design of another project is refused (`design_project_mismatch`, 409), and so is a merged or closed request (`change_request_not_open`).

![The picker](/img/platform/dbt-studio/cr-design-picker.png)

![A linked, approved design](/img/platform/dbt-studio/cr-design-linked.png)

Linking and unlinking appear in the timeline of the request and in the history of the design.

## The merge gate

With `design_gate.require: approved` in `egret.yml`, the `design_record` requirement is `met` only when the change request links a design that is **approved**. If it is not, the gate bar says why (no design linked, or the linked design is not approved) and offers:

- **Link a design**, which opens the picker above, when nothing is linked;
- **Open design**, which goes to the Design page, when the linked design still needs approval.

Reopening an approved design makes the gate unmet again at once, because the gate reads the live state. See [Merge gate](./merge-gate).

## The stepper

The flow stepper at the top of the Pipelines pages has a **Design** step when designs are available. It links to the Designs page.

## The stage chip

The **Pipelines** list (the Pipelines home, `/pipelines/{workspace}`) has a **Stage** column. It shows where the pipeline is in its life: **In design** (stage `designing`), **In review**, **Deployed** or **Failing**. A pipeline with no stage shows `—`. When the pipeline has a design, the chip links to it.

![The Stage column on the Pipelines list](/img/platform/dbt-studio/pipelines-stage.png)

The Stage chip and the **Status** column are separate: a failing pipeline can show **Failing** in both.

## Permissions

| Permission | Allows |
|---|---|
| `dbt:design:read` | View designs, their comments and history |
| `dbt:design:write` | Create, edit, submit and comment on designs |
| `dbt:design:approve` | Approve or request changes on designs |

On a fresh install a migration gives each workspace role the design permission that matches what it already does in dbt Studio: `dbt:design:read` to every role with `dbt:read`, `dbt:design:write` to every role with `dbt:develop`, and `dbt:design:approve` to every role with `dbt:review`. `ws_admin` holds all three, and so does `ws_editor`. Roles you created before the upgrade are covered the same way. See [Permissions](../../reference/permissions).

## Not verified yet

- The screenshots come from the UI on a mocked API (the same mock the end-to-end tests use), not from a real backend.
- The gate bar with a `link_design` or `open_design` button has no screenshot.
- The owner, deadline and pipelines pickers are not in the UI yet.
