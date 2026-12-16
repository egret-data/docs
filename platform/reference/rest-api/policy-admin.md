---
sidebar_position: 24
sidebar_label: Policy administration
description: REST endpoints in the policy-admin group.
---

# Policy administration API

Data-governance policy console: access/masking/row-filter policy CRUD, enforcement points, and the principal picker.

This page lists 16 endpoints (OpenAPI tag `policy-admin`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/control-plane/policies` | `list_policies` | List policies |
| POST | `/api/control-plane/policies` | `create_policy` | Create policy |
| GET | `/api/control-plane/policies/resource-lookup` | `resource_lookup` | Look up resource suggestions for a policy |
| GET | `/api/control-plane/policies/service-def/{name}` | `get_service_def` | Get a service definition |
| GET | `/api/control-plane/policies/services` | `list_profiles` | List policy profiles |
| POST | `/api/control-plane/policies/services` | `create_profile` | Create a policy profile |
| PATCH | `/api/control-plane/policies/services/{service}` | `set_mechanism` | Switch a profile between Ranger and OPA |
| DELETE | `/api/control-plane/policies/services/{service}` | `delete_profile` | Delete a policy profile |
| POST | `/api/control-plane/policies/services/{service}/seed-defaults` | `seed_defaults` | Seed a profile's default policies |
| PUT | `/api/control-plane/policies/services/{service}/tag-service` | `set_tag_service` | Set a profile's tag service |
| GET | `/api/control-plane/policies/services/{service}/trino-config` | `trino_config` | Get the Trino plugin files for a profile |
| GET | `/api/control-plane/policies/{id}` | `get_policy` | Get policy |
| PUT | `/api/control-plane/policies/{id}` | `update_policy` | Update policy |
| DELETE | `/api/control-plane/policies/{id}` | `delete_policy_handler` | Delete a policy |
| PUT | `/api/control-plane/policies/{id}/enabled` | `set_policy_enabled` | Enable or disable a policy |
| GET | `/api/control-plane/principals` | `list_principals` | List users and groups for the policy picker |

## GET `/api/control-plane/policies`

Operation id: `list_policies`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

List policies

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | query | string | yes | Policy profile (Ranger service) name to list policies for. |
| `type` | query | string | no | Optional kind filter: `access` \| `masking` \| `rowfilter`. |
| `q` | query | string | no | Optional case-insensitive name/resource-path substring filter. |

**Response 200 (application/json)**: array of `PolicySummary`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer (int64) | yes |  |
| `name` | string | yes |  |
| `service` | string | yes |  |
| `policy_type` | string | yes |  |
| `resource_path` | string | yes |  |
| `principals` | string[] | yes |  |
| `permissions` | string[] | yes |  |
| `is_enabled` | boolean | yes |  |
| `description` | string | yes |  |
| `labels` | string[] | yes |  |
| `managed_by` | string | yes | Who owns the row (migration 0180): `"operator"`, `"compiler"` or `"infra"`. The server refuses edits, toggles and deletes of an `"infra"` row, so the profile page withholds those controls. |

| Status | Meaning |
|---|---|
| 200 | Policy summaries for the profile, filtered |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 404 | No such enforcement point |
| 500 | Internal error |

## POST `/api/control-plane/policies`

Operation id: `create_policy`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:create permission.

Create policy

Missing `kind` defaults to "access" (see `editor_to_ranger_json`), so the P2 editor form — which never sent `kind` — stays wire-compatible.

**Request body (application/json)**: `object`

**Response 200 (application/json)**: `CreatedPolicyId`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer (int64) | yes | The created/updated policy's id. |
| `filledLevels` | string[], nullable | no | Present only when this save stored an emptied resource level as `*` (SP4d-4 Task 11): the level names, root first. |
| `note` | string, nullable | no | Present with `filledLevels`: what the fill means in Ranger — the policy now covers every child of those levels, and it moved earlier in the evaluation order of its priority band. |
| `warnings` | PolicyWriteWarning[], nullable | no | Present only when the fill moved the saved policy ahead of another same-band policy that may decide the same request. |

| Status | Meaning |
|---|---|
| 200 | Policy created. When the save stored an emptied resource level as `*`, the body adds `filledLevels`, a `note` (the broader policy is evaluated first within a priority band) and, where the fill moved this policy ahead of another same-band... |
| 400 | Invalid editor input (including a Ranger-shaped body, i.e. `policyItems`, `denyPolicyItems`, `dataMaskPolicyItems` or `rowFilterPolicyItems`, which is refused naming the keys because the form's grants are `items`; an EMPTY catalog level,... |
| 401 | Not authenticated |
| 403 | Missing policy:create permission |
| 404 | No such enforcement point |
| 409 | A policy with this name already exists, the target profile is compiled by the SP4a permission model (generated) and cannot be hand-edited, or a mask/row-filter policy would form a rule overlap with another policy or compiled rule that may... |
| 500 | Internal error |

## GET `/api/control-plane/policies/resource-lookup`

Operation id: `resource_lookup`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

Look up resource suggestions for a policy

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | query | string | yes | Policy profile (Ranger service) name to draw suggestions from. |
| `level` | query | string | yes | Resource level to suggest: `catalog` \| `schema` \| `table` \| `column`. |
| `catalog` | query | string | no | Parent catalog filter (for schema/table/column levels). |
| `schema` | query | string | no | Parent schema filter (for table/column levels). |
| `table` | query | string | no | Parent table filter (for the column level). |
| `q` | query | string | no | Optional case-insensitive substring filter on the suggestions. |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | Suggested resource values for the given level (max 50) |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 404 | No such enforcement point |
| 500 | Internal error |

## GET `/api/control-plane/policies/service-def/{name}`

Operation id: `get_service_def`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

Get a service definition

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `name` | path | string | yes | Enforcement point name (resolved to its service-def) or a def name directly |

**Response 200 (application/json)**: `object`

| Status | Meaning |
|---|---|
| 200 | The raw Ranger service-definition the editor renders from |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 404 | No such service-def |
| 500 | Internal error |

## GET `/api/control-plane/policies/services`

Operation id: `list_profiles`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

List policy profiles

**Response 200 (application/json)**: array of `ProfileDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer (int64) | yes |  |
| `name` | string | yes |  |
| `type` | string | yes |  |
| `policy_version` | integer (int64) | yes |  |
| `policy_count` | integer (int64) | yes |  |
| `engines` | ProfileEngine[] | yes |  |
| `tag_service` | string, nullable | no | The classification-tag policy service this Trino profile carries its tag-based masking/row-filters in: the profile's OWN `config.tagService`, resolved to a real profile. `None` when the profile carries no link or the link names nothing —... |
| `origin` | string | yes | `"manual"` (hand-authored, fully editable) or `"generated"` (compiled by the SP4a permission model from its grants and rules). |
| `mechanism` | string | yes | How the profile's engines are asked: `"ranger"` or `"opa"` (Trino only; migration 0213). |
| `policy_counts` | PolicyCounts | yes | Policies by owner, the profile's own plus its `tag_service`'s (DG #4a Q1): `compiler` (egret-compiled), `infra` (egret-seeded), `operator` (hand-written). `policy_count` stays the profile's own total. |

| Status | Meaning |
|---|---|
| 200 | Enforcement points with their linked engines and policy counts |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 500 | Internal error |

## POST `/api/control-plane/policies/services`

Operation id: `create_profile`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:create permission.

Create a policy profile

Creates a policy service for an engine.

**Request body (application/json)**: `CreateProfileBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Ranger service (profile) name. |
| `type` | string | yes | Ranger service type: `"trino"`, `"starrocks"` or `"tag"`. |
| `config` | object | no | Optional service config (e.g. StarRocks JDBC coordinates). Stored verbatim. |

**Response 200 (application/json)**: `CreatedProfile`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer (int64) | yes |  |
| `name` | string | yes |  |
| `type` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Enforcement point created |
| 400 | Invalid type (must be `trino`, `starrocks` or `tag`), missing name, a `tagService` that names an enforcement point that is missing or not of type `tag`, a `tagService` in `config` on an enforcement point whose type is not `trino` (its... |
| 401 | Not authenticated |
| 403 | Missing policy:create permission |
| 409 | An enforcement point with this name already exists |
| 500 | Internal error |

## PATCH `/api/control-plane/policies/services/{service}`

Operation id: `set_mechanism`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:update permission.

Switch a profile between Ranger and OPA

Updates a policy service.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | path | string | yes | Enforcement point (Ranger service) name |

**Request body (application/json)**: `SetMechanismBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `mechanism` | MechanismName | yes | How a profile's engines are asked (`policy.authz_services.mechanism`). |

**Response 200 (application/json)**: `ProfileMechanism`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `mechanism` | MechanismName | yes | How a profile's engines are asked (`policy.authz_services.mechanism`). |
| `engines_reconfigured` | string[] | yes | The bound egret-provisioned engines re-applied with the new mechanism. |
| `external_engines_unchanged` | string[] | yes | The bound external engines: egret does not configure them; their operator installs the new plugin files. |
| `external_engines_warning` | string, nullable | no | What the operator of each external engine must do now, for the direction of this switch. Absent when no external engine is bound. |
| `no_tag_service_warning` | string, nullable | no | Set when this is a Trino profile with no tag service: classification rules and clearances do not apply to its engines, on either mechanism. Absent otherwise (a StarRocks profile, or one with a tag service). |

| Status | Meaning |
|---|---|
| 200 | The coordinator of every bound egret-provisioned engine restarts to load the new access control; queries running on it fail. External engines are listed in `external_engines_unchanged`, and `external_engines_warning` says what their... |
| 401 | Not authenticated |
| 403 | Missing policy:update permission |
| 404 | No such enforcement point |
| 409 | The switch to OPA is refused: `\{error, code: "mechanism_refused", refusals\}`, `refusals` naming every condition that holds (`error` is the first). Nothing is written |
| 500 | Internal error |
| 502 | The switch is committed, but some bound engines were not reconfigured: `\{error, engines_reconfigured, engines_failed: [\{engine, error\}], external_engines_unchanged, external_engines_warning?, no_tag_service_warning?\}`. Send the same PATCH... |

## DELETE `/api/control-plane/policies/services/{service}`

Operation id: `delete_profile`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:delete permission.

Delete a policy profile

GUARD: refused (409) while an engine still enforces the profile — deleting it out from under a bound engine would silently strip that engine's access control. The admin must unbind (or delete) the engine first. A paired tag service (`&lt;name>_tag`), if any, is a separate profile and is deleted on its own.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | path | string | yes | Enforcement point (Ranger service) name |

| Status | Meaning |
|---|---|
| 204 | Enforcement point deleted |
| 401 | Not authenticated |
| 403 | Missing policy:delete permission |
| 404 | No such enforcement point |
| 409 | Enforcement point is still enforced by an engine, or is compiled by the SP4a permission model (generated) and cannot be deleted through the editor |
| 500 | Internal error |

## POST `/api/control-plane/policies/services/{service}/seed-defaults`

Operation id: `seed_defaults`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:seed permission.

Seed a profile's default policies

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | path | string | yes | Enforcement point (Ranger service) name |

**Response 200 (application/json)**: `SeedResult`

| Field | Type | Required | Description |
|---|---|---|---|
| `created` | integer (int64) | yes | How many default policies were created (0 if the profile already had any). |

| Status | Meaning |
|---|---|
| 200 | Number of default policies created (0 if the enforcement point already had policies) |
| 400 | The enforcement point is not of type trino; the default set is Trino-shaped and its engine would reject it. Nothing is written |
| 401 | Not authenticated |
| 403 | Missing policy:seed permission |
| 404 | No such enforcement point |
| 409 | The enforcement point is compiled by the SP4a permission model (generated) and cannot be hand-edited |
| 500 | Internal error |

## PUT `/api/control-plane/policies/services/{service}/tag-service`

Operation id: `set_tag_service`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:update permission.

Set a profile's tag service

Links or unlinks the tag service of a policy service.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | path | string | yes | Enforcement point (Ranger service) name |

**Request body (application/json)**: `SetTagServiceBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `tagService` | string, nullable | no | The `tag` profile to name, or `null` to remove the tag service. |

**Response 200 (application/json)**: `ProfileTagService`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `tagService` | string, nullable | no | The profile's tag service after the write; `null` when it has none. |

| Status | Meaning |
|---|---|
| 200 | The enforcement point's tag service after the write. Setting the value it already has writes nothing |
| 400 | The enforcement point is not of type `trino`; the value is not a non-empty string or `null`; or it names an enforcement point that is missing or not of type `tag`. Nothing is written |
| 401 | Not authenticated |
| 403 | Missing policy:update permission |
| 404 | No such enforcement point |
| 409 | An engine downloads the enforcement point (unbind it first), or egret compiles it (`generated`) |
| 500 | Internal error |

## GET `/api/control-plane/policies/services/{service}/trino-config`

Operation id: `trino_config`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

Get the Trino plugin files for a profile

Rendered by `egret_engine_mgmt_api::ranger_config::ranger_plugin_files`, the same code that writes the files egret mounts into its own engines.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `service` | path | string | yes | Enforcement point (Ranger service) name |

**Response 200 (application/json)**: `TrinoConfigResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `files` | ConfigFile[] | yes |  |
| `warnings` | string[] | yes | The same download-URL warning the external engine's plugin configuration gives (`egret_engine_mgmt_api::ranger_config::download_url_warning`): a loopback or unparseable URL no engine can reach. Empty when none. |
| `mechanism` | string | yes | `"ranger"` or `"opa"`: which plugin the files configure. An OPA profile's files are the plugin selector and the context file that carries the engine id and secret (both shown as placeholders). |

| Status | Meaning |
|---|---|
| 200 | The Trino coordinator config files for this profile's native ranger plugin (for a profile whose `mechanism` is `opa`: the OPA plugin's `access-control.properties` and `egret-opa-context.properties`, with the engine id and secret as... |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 404 | No such enforcement point |
| 500 | Internal error |

## GET `/api/control-plane/policies/{id}`

Operation id: `get_policy`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

Get policy

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | integer (int64) | yes | Policy id |

**Response 200 (application/json)**: `object`

| Status | Meaning |
|---|---|
| 200 | The raw stored Ranger policy body (with id + isEnabled) |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 404 | No such policy |
| 500 | Internal error |

## PUT `/api/control-plane/policies/{id}`

Operation id: `update_policy`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:update permission.

Update policy

Replaces a policy.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | integer (int64) | yes | Policy id |

**Request body (application/json)**: `object`

**Response 200 (application/json)**: `CreatedPolicyId`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer (int64) | yes | The created/updated policy's id. |
| `filledLevels` | string[], nullable | no | Present only when this save stored an emptied resource level as `*` (SP4d-4 Task 11): the level names, root first. |
| `note` | string, nullable | no | Present with `filledLevels`: what the fill means in Ranger — the policy now covers every child of those levels, and it moved earlier in the evaluation order of its priority band. |
| `warnings` | PolicyWriteWarning[], nullable | no | Present only when the fill moved the saved policy ahead of another same-band policy that may decide the same request. |

| Status | Meaning |
|---|---|
| 200 | Policy replaced. Same optional `filledLevels` / `note` / `warnings` as create |
| 400 | Invalid editor input (including a Ranger-shaped body, i.e. `policyItems`, `denyPolicyItems`, `dataMaskPolicyItems` or `rowFilterPolicyItems`, which is refused naming the keys because the form's grants are `items`; an EMPTY catalog level,... |
| 401 | Not authenticated |
| 403 | Missing policy:update permission |
| 404 | No such policy |
| 409 | The policy's profile is compiled by the SP4a permission model (generated) and cannot be hand-edited, or the mask/row-filter body would form a rule overlap with another policy or compiled rule that may decide the same request with different... |
| 500 | Internal error |

## DELETE `/api/control-plane/policies/{id}`

Operation id: `delete_policy_handler`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:delete permission.

Delete a policy

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | integer (int64) | yes | Policy id |

| Status | Meaning |
|---|---|
| 204 | Policy deleted |
| 401 | Not authenticated |
| 403 | Missing policy:delete permission |
| 404 | No such policy |
| 409 | The policy's enforcement point is compiled by the SP4a permission model (generated) and cannot be hand-edited, or the change is a data mask on a StarRocks enforcement point and the enforcement point cannot be recompiled with it (its... |
| 500 | Internal error |

## PUT `/api/control-plane/policies/{id}/enabled`

Operation id: `set_policy_enabled`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing policy:update permission.

Enable or disable a policy

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | integer (int64) | yes | Policy id |

**Request body (application/json)**: `EnabledBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `enabled` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 204 | Policy enabled flag updated |
| 401 | Not authenticated |
| 403 | Missing policy:update permission |
| 404 | No such policy |
| 409 | The policy's enforcement point is compiled by the SP4a permission model (generated) and cannot be hand-edited, or the change is a data mask on a StarRocks enforcement point and the enforcement point cannot be recompiled with it (its... |
| 500 | Internal error |

## GET `/api/control-plane/principals`

Operation id: `list_principals`. Auth: Session cookie. Forbidden (403): Missing policy:read permission.

List users and groups for the policy picker

Correctness note: `name` is the user's `email`, kept for the raw-JSON Ranger policy editor, which deliberately writes emails. A `user` principal's `username` field carries its allocated `users.username` when one exists — the engine-visible identity — so a caller that needs the engine-native `ref` (e.g. the permission-UI's `PrincipalPicker`) should read `username`, not derive one from `name`. If a deployment's Trino/Ranger group-mapping keys identities on something else entirely, an admin can still free-type a value directly in the raw-JSON editor.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `q` | query | string | no | Optional case-insensitive substring filter on name/label. |
| `kind` | query | string | no | Optional kind filter: `user` \| `group`. |
| `include_service_accounts` | query | boolean | no | Also list service accounts (machine identities such as the dbt run-as account). Off by default: the picker is for people. A grant may name one. |

**Response 200 (application/json)**: array of `Principal`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | string | yes |  |
| `name` | string | yes | The value written into the raw-JSON Ranger policy editor (user email / group name). Deliberately unchanged by `username` below — that editor surface is Ranger-native and an email can be the right value there. |
| `label` | string | yes | Display label. |
| `username` | string, nullable | no | The user's allocated bare username (`users.username`, minted by [`egret_auth::users::UserRepo::ensure_username`]) — this is the value the engine actually sees (SP4a D7 measured `current_user` as `admin`, never `admin@egret.local`). `None`... |
| `service_account` | boolean | yes | True for a machine identity (`provider = 'service'`), listed only when the request sets `include_service_accounts`. |

| Status | Meaning |
|---|---|
| 200 | egret users + groups for the policy principal picker (max 50) |
| 401 | Not authenticated |
| 403 | Missing policy:read permission |
| 500 | Internal error |

