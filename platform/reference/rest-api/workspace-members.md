---
sidebar_position: 8
sidebar_label: Workspace members
description: REST endpoints in the workspace-members group.
---

# Workspace members API

Workspace membership (add/remove principals).

This page lists 11 endpoints (OpenAPI tag `workspace-members`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/access-requests` | `list_workspace_access_requests` | List workspace join requests |
| POST | `/api/ws/{workspace}/access-requests/{id}/approve` | `approve_access_request` | Approve a join request |
| POST | `/api/ws/{workspace}/access-requests/{id}/deny` | `deny_access_request` | Deny a join request |
| POST | `/api/ws/{workspace}/impersonate` | `ws_impersonate_start` | Start impersonating a workspace member |
| GET | `/api/ws/{workspace}/invites` | `list_invites` | List pending invites |
| DELETE | `/api/ws/{workspace}/invites/{id}` | `delete_invite` | Delete an invite |
| GET | `/api/ws/{workspace}/members` | `list_members` | List workspace members |
| POST | `/api/ws/{workspace}/members` | `add_member` | Add a workspace member |
| DELETE | `/api/ws/{workspace}/members/{ptype}/{pid}` | `remove_member` | Remove a workspace member |
| GET | `/api/ws/{workspace}/roles` | `list_workspace_roles` | List workspace roles |
| GET | `/api/ws/{workspace}/shares` | `list_workspace_shares` | List workspace shares |

## GET `/api/ws/{workspace}/access-requests`

Operation id: `list_workspace_access_requests`. Auth: Session cookie. Forbidden (403): Missing workspace permission.

List workspace join requests

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `status` | query | string | no | Filter by status (default: pending) |

**Response 200 (application/json)**: array of `AccessRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `workspace_id` | string | yes |  |
| `workspace_name` | string, nullable | no |  |
| `requester_id` | string | yes |  |
| `requester_name` | string, nullable | no |  |
| `requested_role` | string | yes |  |
| `reason` | string | yes |  |
| `status` | string | yes |  |
| `decided_by` | string, nullable | no |  |
| `decided_at` | string, nullable | no |  |
| `decision_note` | string, nullable | no |  |
| `expires_at` | string, nullable | no |  |
| `created_at` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | The workspace's join requests, newest first |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

## POST `/api/ws/{workspace}/access-requests/{id}/approve`

Operation id: `approve_access_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workspace permission.

Approve a join request

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Access-request id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `ApproveAccessRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `role` | string, nullable | no | Role to grant the requester; defaults to the originally requested role. |
| `expires_at` | string (date-time), nullable | no | Optional time-boxed expiry for the membership grant. |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Request approved and member added |
| 400 | The role to grant is `data_api_invoker` (granted on one Data API endpoint, never workspace-wide); the request stays pending |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 404 | No such request in this workspace |
| 409 | Request already decided |
| 500 | Internal error |

## POST `/api/ws/{workspace}/access-requests/{id}/deny`

Operation id: `deny_access_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workspace permission.

Deny a join request

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Access-request id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DenyAccessRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `note` | string, nullable | no | Optional note recorded on the denied request. |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Request denied |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 409 | Request not pending or not in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/impersonate`

Operation id: `ws_impersonate_start`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not a ws_admin, already impersonating, target not a member, target is a ws_admin here, or the target holds ANY platform-scoped role grant — wider than the platform endpoint's rule, because the overlay this one writes is workspace-scoped and no /api/control-plane route confines such an overlay.

Start impersonating a workspace member

Starts a workspace-scoped impersonation of a member who is not a workspace admin. Requires step-up re-authentication: local users re-enter their password; OIDC users receive a 409 with an authorize URL.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `StartWsImpersonation`

| Field | Type | Required | Description |
|---|---|---|---|
| `target_user_id` | string | yes |  |
| `reason` | string | yes |  |
| `password` | string, nullable | no | Required for a local-auth caller (step-up). OIDC callers re-auth via OIDC. |

| Status | Meaning |
|---|---|
| 200 | Impersonation started; the session now resolves to the target, scoped to this workspace |
| 400 | Bad target / empty reason |
| 401 | Not authenticated, or wrong step-up password |
| 403 | Not a ws_admin, already impersonating, target not a member, target is a ws_admin here, or the target holds ANY platform-scoped role grant — wider than the platform endpoint's rule, because the overlay this one writes is workspace-scoped and... |
| 409 | OIDC caller: re-authenticate at `authorize_url`, then the callback creates the overlay |
| 500 | Internal error |

## GET `/api/ws/{workspace}/invites`

Operation id: `list_invites`. Auth: Session cookie. Forbidden (403): Missing workspace permission.

List pending invites

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `InviteDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `email` | string | yes |  |
| `role` | string | yes |  |
| `invited_by_name` | string, nullable | no |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Emails pre-registered for their first SSO sign-in |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/invites/{id}`

Operation id: `delete_invite`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workspace permission.

Delete an invite

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Pre-registration id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Pre-registration withdrawn |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 404 | No such pre-registration in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/members`

Operation id: `list_members`. Auth: Session cookie. Forbidden (403): Missing workspace permission.

List workspace members

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `MemberDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `principal_type` | string | yes |  |
| `principal_id` | string | yes |  |
| `role` | string | yes |  |
| `principal_name` | string, nullable | no |  |
| `granted_by_name` | string, nullable | no |  |
| `added_at` | string (date-time) | yes |  |
| `is_platform_admin` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Members of the workspace |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

## POST `/api/ws/{workspace}/members`

Operation id: `add_member`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workspace permission.

Add a workspace member

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `AddMember`

| Field | Type | Required | Description |
|---|---|---|---|
| `principal_type` | string | yes |  |
| `principal_id` | string | yes |  |
| `role` | string | yes |  |

**Response 200 (application/json)**: `AddMemberResult`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |
| `invited` | boolean | yes | `true` when the email belongs to nobody yet and was pre-registered instead: the membership binds at that SSO user's first sign-in (KI-185). |

| Status | Meaning |
|---|---|
| 200 | Member added, or (`invited`) an unknown email pre-registered for its first SSO sign-in |
| 400 | Unknown principal or role, or `data_api_invoker` (granted on one Data API endpoint, never workspace-wide) |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/members/{ptype}/{pid}`

Operation id: `remove_member`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workspace permission.

Remove a workspace member

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `ptype` | path | string | yes | Principal type (user \| group) |
| `pid` | path | string (uuid) | yes | Principal id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Member removed |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 404 | No such member in this workspace |
| 409 | The workspace must keep at least one admin |
| 500 | Internal error |

## GET `/api/ws/{workspace}/roles`

Operation id: `list_workspace_roles`. Auth: Session cookie. Forbidden (403): Missing workspace permission.

List workspace roles

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `WsRoleDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `parent_role_id` | string, nullable | no |  |
| `permissions` | WsPermDto[] | yes | The role's own permissions. |
| `inherited_permissions` | WsPermDto[] | yes | Permissions held through the parent chain and not held directly; a holder of the role has them too. |

| Status | Meaning |
|---|---|
| 200 | Workspace-scope roles with their permissions |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

## GET `/api/ws/{workspace}/shares`

Operation id: `list_workspace_shares`. Auth: Session cookie. Forbidden (403): Missing workspace permission.

List workspace shares

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `ObjectGrantRollupDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | string | yes |  |
| `object_id` | string | yes |  |
| `object_name` | string, nullable | no |  |
| `principal_type` | string | yes |  |
| `principal_id` | string | yes |  |
| `principal_name` | string, nullable | no |  |
| `role` | string | yes |  |
| `effect` | string | yes |  |
| `expires_at` | string, nullable | no | Optional expiry (RFC3339). `None` = never expires. This is the management roll-up, so an expired grant is still returned (not filtered). |

| Status | Meaning |
|---|---|
| 200 | Object grants whose object lives in this workspace |
| 401 | Not authenticated |
| 403 | Missing workspace permission |
| 500 | Internal error |

