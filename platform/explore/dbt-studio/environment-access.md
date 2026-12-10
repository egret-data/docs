---
sidebar_position: 14
---

# Environment access

By default everyone who holds `dbt:deploy` may request, approve and roll back deployments in every environment. An environment can narrow that with an **access list**: who may request a deployment, who may approve it, and who may roll back.

:::warning Draft: depends on platform PR-C (`feat/dbt-p43-env-access`)
The routes below answer `404` until it is merged and deployed. There is no screen for the list yet; it is managed through the API.
:::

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

## Backfills in production

A deployment may carry `backfill`: `{"from": "2026-01-01", "to": "2026-01-30"}`, a range of daily partitions, both ends included. **The server counts the partitions from the range**; a number sent by the client is never trusted. In a **production** environment, more than one partition always needs at least one approval, even if the promotion policy asks for none. A range that ends before it starts is `400`.

`backfill_partitions` alone only says "this is a backfill". Without a range the server cannot count, so it treats the deployment as a backfill over many partitions (it fails closed): production waits for an approval. The deploy gate (`GET .../deploy-gate`) takes `backfill_from` and `backfill_to` and applies the same rule; leaving the backfill out of the request is a plain deployment. The requester still cannot approve it themselves. A rollback never needs approval.

:::note
There is no backfill runner yet. The rule is in place so that deployments that declare a backfill wait for approval.
:::
