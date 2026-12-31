---
sidebar_position: 15
---

# Merge gate

The merge gate is the list of conditions a [pull request](./change-requests) must meet before Egret merges it on the Git host. It is evaluated by the server from stored facts (the request, its [reviews](./reviews), the [CI checks](./ci-checks) of the head commit, the policy), so the page, the API and the merge itself all give the same answer.

:::note
What is not verified against a real Git host is listed under **Not verified yet** at the end. The screenshots come from the UI on a mock of the API whose gate uses the titles and sentences of the server.
:::

## Requirements

The gate shows each requirement as `met`, `unmet`, `pending`, `blocked` or `skipped`, the ones that need action first. The pull request can be merged when every requirement is `met` or `skipped`.

| Requirement | Met when |
| --- | --- |
| `open` | The request is open |
| `not_draft` | It is not a draft |
| `mergeable` | The host reports no conflicts (`merge.require_mergeable`) |
| `fresh_head` | The gate was evaluated for the current head commit |
| `checks:<name>` | The check passed on the head. `pending` while a run is building; `unmet` when there is no run or it failed |
| `approvals` | Enough counted approvals (1; 2 for a model-extending change) |
| `no_changes_requested` | No counted request for changes |
| `owners:<path>`, `owners:project_owners` | An owner of a changed path (or a project owner) approved |
| `design_record` | When the design gate is on: a design record changed (`require: changed`), or the pull request links an **approved** [design](./designs) (`require: approved`) |
| `host_protection` | The host did not refuse the last merge attempt of this head |
| `policy_valid` | `egret.yml` is valid; `blocked` when the last file was not accepted |

The **Merge gate** bar sits on the Conversation tab of the pull request, under the timeline. Unmet requirements come first with a button that takes you to the place that fixes them; the met ones are folded.

![The merge gate with unmet requirements](/img/platform/dbt-studio/merge-gate-unmet.png)

When one or more checks have not run on the head commit, or ran on an older one, the bar has a single **Re-run checks** button next to **Merge**, the same action as on the Checks tab, however many rules it would fix. It needs `dbt:ci:run` and is not shown without it. On a project without a CI environment the click shows an explanation with a button to the CI settings (see [CI checks](./ci-checks#ci-settings)).

![The merge gate with one Re-run checks button for four unmet checks](/img/platform/dbt-studio/merge-gate-rerun.png)

## Classification

A change is **minor** or **model-extending**. Egret compares the head manifest with the baseline release: a public model added or removed, a grain or contract changed, or a source added makes it model-extending. When the plan has not run (no CI run yet, or `parse` has not finished), the class is **unknown** and is treated as model-extending: a change nobody could classify gets the stricter rule, two approvals by default, until the plan is ready or a person raises the class. This is on purpose, not a default that was forgotten. The `approvals` line says so ("The change is not classified yet … so the rule for model-extending changes applies"), so a pull request with no plan is not left asking for two approvals without a reason.

A person with `dbt:policy:manage` can **raise** a change to model-extending, with a reason (`POST .../classification`). The class is never lowered (`classification_downgrade`, 422). The raise is recorded on the timeline and audited (`dbt_cr:reclassify`).

## Merge

`POST .../merge` takes the `head_sha` the caller saw, an optional `method` (default: the first allowed one, `squash`) and an optional commit title and message. The default title is `<title> (#<number>)`, so a release can read the request number.

Egret re-evaluates the gate, then asks the host to merge exactly that commit. Answers:

| Code | Status | Meaning |
| --- | --- | --- |
| `gate_not_satisfied` | 409 | The body carries the evaluated gate, so the page shows the reasons |
| `merge_head_changed` | 409 | The head moved, either before the call or while the host merged. Reload and review again |
| `change_request_not_open` | 409 | The pull request is already merged or closed, on Egret or on the host. Egret reads the pull request before it asks to merge, shows what the host says and does not merge, record or audit a second time |
| `merge_conflict` | 409 | The host cannot merge it (conflicts) |
| `merge_blocked_by_host` | 409 | A rule on the host: branch protection, a required status or review, signed commits, a ruleset or base branch policy, or a 422 such as a malformed sha. The host's message is kept. The gate then shows `host_protection` as unmet until a new commit |
| `merge_in_progress` | 409 | Another merge of this request is running |
| `merge_method_not_allowed` | 422 | The policy or the repository does not allow that method |

A merge is claimed atomically, so two clicks make one host call, and merging again is safe: the second call gets `change_request_not_open` and nothing is written twice. If the host does not answer, Egret reads the pull request: if it was merged the merge completes, otherwise the error is returned and a retry is safe. A successful merge stores the evaluated gate in the timeline event and is audited (`dbt_cr:merge`).

If the gate changed since the page loaded, **Merge** is refused with `gate_not_satisfied` and the page shows the reasons it received:

![Merge refused with 409 gate_not_satisfied](/img/platform/dbt-studio/merge-gate-409.png)

## Override

When the gate is not satisfied, a caller who holds **`dbt:gate:override`** (a platform permission, `platform_admin`) may merge anyway, only if all of these hold:

- The workspace floor has `allow_override` (off by default). Otherwise `override_disabled`.
- The request has a reason of at least 10 characters (`override_reason_required`, 400).
- The caller is not the author (`self_override`, 403).

The reason and the unmet gate are kept in the timeline event, and the merge is audited as `dbt_cr:merge_override`. Without `dbt:gate:override` the call is also `override_disabled` (403), so the page can tell that apart from a missing `dbt:merge`.

Only a person holding `dbt:gate:override` sees the override field, and not on their own request:

![The author of the request has no override](/img/platform/dbt-studio/merge-gate-no-override.png)

![Override with a reason of at least 10 characters](/img/platform/dbt-studio/merge-gate-override.png)

Once merged, the rules are kept behind a fold titled "Rules when the change was merged: N of M met", without fix buttons:

![A merged pull request](/img/platform/dbt-studio/merge-gate-merged.png)

## `egret.yml`

The policy is read from `egret.yml` at the root of the repository, **at the base commit** of the request. A pull request that edits `egret.yml` therefore cannot loosen the rules for itself: the change takes effect after it is merged. Project policy changes go through a pull request, like code; there is no `PUT .../policy`.

```yaml
version: 1
review:
  required_approvals: 1
  dismiss_stale: true
  model_extending:
    required_approvals: 2
merge:
  methods: [squash]
  require_mergeable: true
checks:
  required: [parse, lint, slim-build, tests]
owners:
  - paths: ["models/finance/**"]
    owners: ["group:finance-data"]
    approvals: 1
project_owners: ["role:ws_admin"]
design_gate:
  enabled: false
  path: "docs/designs/**"
  status: approved
  require: changed   # or: approved (needs a linked, approved design)
run_operations:
  - iceberg_maintenance
  - rebuild_branch_orders
```

- **`run_operations`** lists the project macros that a [pipeline](./pipelines) step `dbt.run_operation` may call; see [Pipelines](./pipelines). At most 100 entries, each matching `^[a-z_][a-z0-9_]{0,63}$`, with no duplicates and no empty entry; absent or empty means every `dbt.run_operation` is refused. An invalid entry makes the whole file invalid, and the last valid policy and its list stay in force. Unlike the rest of the policy, the list is changed only by a reload of the default branch, not by a pull request's base commit, so a pull request cannot allow its own macro before it is merged and an old request cannot bring back a removed one. After a change to `run_operations` is merged, an administrator with `dbt:policy:manage` must run `POST /api/ws/{workspace}/dbt/projects/{id}/policy/reload` before the new list takes effect; until then the previous list stays in force and a newly listed macro is refused with `macro_not_allowed`. A macro allowed in another project or workspace does not count.
- Unknown keys and values that are not supported yet (`allow_self_approval: true`, `dismiss_stale: false`, `design_gate.require: exists`, custom checks) make the file invalid, with the line and column.
- A file that is invalid (or over 64 KiB) never loosens anything: the last valid policy stays and `policy_valid` is `blocked`. `GET .../policy` lists the errors.
- With no `egret.yml`, the defaults above apply.
- **Reload** (`POST .../policy/reload`, `dbt:policy:manage`) reads the file from the default branch and answers `policy_invalid` (422) when it is wrong. It is the only path that updates the `run_operations` allowlist; the policy is also read when a request is merged or its files are listed, but those reads at a base commit keep the stored allowlist.

The **Policy** tab of the project shows the policy in force, where it was read from (the base commit) and any errors:

![The Policy tab](/img/platform/dbt-studio/merge-gate-policy.png)

## Workspace floor

A platform admin sets a floor under every project of the workspace (`PUT /dbt/policy-floor`, `dbt:gate:floor`): minimum approvals, forbid self-approval, required checks, whether override is allowed, and whether the design gate is required. A project may be stricter, never looser: a project value below the floor is raised, and `overridden_by_floor` lists which keys. A floor below the hard minimum (fewer than 1 approval, or self-approval allowed) is refused with `policy_below_floor` (422). Changes are audited (`dbt_policy:floor_set`).

## Files and diff

- `GET .../files` lists the changed files with kind, additions/deletions and the owners that apply.
- `GET .../diff?path=` gives the patch of one file. A patch over 256 KiB is not returned (`too_large`, with a link to the host).
- Files that usually hold secrets (`profiles.yml`, `.env*`, `*.pem`, `*.key`, `secrets/**`) are **never** returned as a diff, even to a reader of the request: `patch` is empty and `language` is `redacted`.
- `GET .../manifest-diff` compares the head manifest with the baseline release. It answers `plan_not_ready` (404) until the CI run has produced the plan.

![Changed files with owners](/img/platform/dbt-studio/merge-gate-files.png)

![The diff of one file](/img/platform/dbt-studio/merge-gate-diff.png)

## Preview and masks

A [preview](./preview) of a column that a mask rule on its path applies to returns that column as `null` and marks it `masked: true`, instead of refusing the whole model. The Preview table shows the column header with a **masked** label; hover or focus it for the explanation, and a note above the table lists the masked columns. A column deny, a row filter, or a mask by tag still refuses the preview (`preview_forbidden`), because Egret cannot tell which rows or columns they hit.

## Limits

- No inbox notification is sent yet to `dbt:policy:manage` holders when an override is used (the audit entry is).
- The policy is not reloaded automatically when the default branch changes; it loads on reload, on merge and when the files are listed. Until then, the gate GET shows the defaults.
- The class reasons are computed again on each call.
- `model` is empty in the file list.

## Not verified yet

The merge refusal codes of the Git host (405, 409, 422 and their messages) were read from the host's documentation, not run against a real repository. A refusal Egret does not recognise is treated as "no answer": it reads the pull request and, if it was not merged, returns an error. Branch rulesets and the `merge_blocked_by_host` mapping need a test on a real repository.
