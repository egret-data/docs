---
sidebar_position: 14
---

# Environment access

By default everyone who holds `dbt:deploy` may request, approve and roll back deployments in every environment. An environment can narrow that with an **access list**: who may request a deployment, who may approve it, and who may roll back.

:::warning Draft: depends on platform PR-C (`feat/dbt-p43-env-access`)
The routes below answer `404` until it is merged and deployed. The screens described next also need the UI change that follows it (`feat/dbt-p43-env-access-ui`).
:::

## The Access screen

On the project's **Environments** tab, the key button at the end of an environment's row opens **Deploy access: \<environment\>**. The table scrolls sideways inside its frame on narrower screens; the key button is at its right end.

![The Access dialog of an environment with no list](/img/platform/dbt-studio/environment-access-dialog.png)

- **You can edit the list only with `dbt:policy:manage`.** Without that permission the dialog opens read-only: you see who is listed, with a note that you cannot change it.
- With an empty list the dialog says that everyone with `dbt:deploy` can deploy. Pick a **Kind** (group, role or person), type the **Name** and press **Add**. A person is entered by their user id.
- Each row has three switches: request, approve, roll back. **Save access** writes the whole list. **Remove the restriction** empties it.

### What you see on the Deploy page

The Deploy page uses the same list. For each environment you are not allowed to act on, the button is disabled with the reason beside it: **Deploy release** says you are not on the deploy access list of any environment, **Approve** and **Roll back** say which list you are missing from. In the **Deploy release** dialog an environment you cannot deploy to is marked *(no access)* and cannot be chosen. If the server still refuses (`403`, `deploy_not_allowed_in_env`), the dialog says in plain words that the environment has an access list and you are not on it for this.

## How the list works

- **Empty list** (the default): nothing changes. `GET` returns `restricted: false`.
- **Non-empty list**: each action needs a row that names you, one of your groups, or a role you hold, with that action's flag set. Rows add up: a flag set on any matching row grants it.
- `dbt:deploy` is still required. The list can only narrow it, never grant it.

| Flag | Allows |
| --- | --- |
| `can_request` | `POST .../environments/{env}/deployments` with `kind: promote` |
| `can_approve` | approving or rejecting a deployment of this environment |
| `can_rollback` | `POST .../deployments` with `kind: rollback` |

A refused action answers `403` with `code: deploy_not_allowed_in_env` and the message `You need deploy access to <environment>`. The environment's `viewer_can` (`request`, `approve`, `rollback`) says what you may do before you try.

## Read and replace the list

`GET /api/ws/{workspace}/dbt/projects/{id}/environments/{env}/access` (needs `dbt:release:read`):

```json
{
  "environment_id": "…",
  "restricted": true,
  "items": [
    {"principal_kind": "group", "principal_id": "data-eng", "principal_name": "data-eng",
     "can_request": true, "can_approve": false, "can_rollback": true}
  ]
}
```

`PUT` the same path with `{"items": [...]}` replaces the whole list (needs `dbt:policy:manage`). `principal_kind` is `user` (the user's id), `role` or `group` (the name). An empty `items` lifts the restriction. `400` for a duplicate principal, a row with no flag set, an unknown principal, or more than 200 rows. Each change is written to the audit log as `dbt_environment:access_set`.

## The deploy gate

`GET .../releases/{release}/deploy-gate?environment={env}` answers why a release cannot go to an environment yet, as a list of requirements in the same shape as the [merge gate](./change-requests): deploy access, no deployment in progress, freeze window, approvals needed, and whether a release came from a gated merge. Add `kind=rollback` for a rollback. Creating and approving a deployment apply the same rules.

In the UI, the **Deploy release** dialog shows this list as soon as you choose an environment and a release, before you press **Deploy**. It reuses the layout of the merge gate: each requirement is *Met*, *Not met* or *Skipped*, with a short sentence and, when something is unmet, what to do next. The **Deploy** button stays disabled while a requirement is unmet. Approvals are not a blocker here: a deployment that needs approval is still requested, and then waits.

![The deploy gate in the Deploy release dialog](/img/platform/dbt-studio/deploy-gate.png)

## Backfills in production

A deployment may carry `backfill`: `{"from": "2026-01-01", "to": "2026-01-30"}`, a range of daily partitions, both ends included. **The server counts the partitions from the range**; a number sent by the client is never trusted. In a **production** environment, more than one partition always needs at least one approval, even if the promotion policy asks for none. A range that ends before it starts is `400`.

`backfill_partitions` alone only says "this is a backfill". Without a range the server cannot count, so it treats the deployment as a backfill over many partitions (it fails closed): production waits for an approval. The deploy gate (`GET .../deploy-gate`) takes `backfill_from` and `backfill_to` and applies the same rule; leaving the backfill out of the request is a plain deployment. The requester still cannot approve it themselves. A rollback never needs approval.

For a production environment the dialog has two date fields, **Backfill days**, with both days included. The deploy rules below them are re-read for that range, so you see before deploying whether the backfill waits for an approval. The dialog refuses a first day after the last day, and a range with only one day filled in.

![A multi-partition backfill in production](/img/platform/dbt-studio/deploy-backfill.png)

:::note
There is no backfill runner yet. The rule is in place so that deployments that declare a backfill wait for approval.
:::
