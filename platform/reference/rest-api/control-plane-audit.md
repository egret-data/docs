---
sidebar_position: 35
sidebar_label: Audit log
description: REST endpoints in the control-plane-audit group.
---

# Audit log API

Platform audit-log query (read-only, append-only store).

This page lists 2 endpoints (OpenAPI tag `control-plane-audit`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/control-plane/audit` | `list_audit` | List audit log entries |
| GET | `/api/control-plane/audit/actions` | `list_audit_actions` | List known audit actions |

## GET `/api/control-plane/audit`

Operation id: `list_audit`. Auth: Session cookie. Forbidden (403): Requires platform_admin.

List audit log entries

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `actor` | query | string (uuid) | no |  |
| `action` | query | string | no | Exact action, or a prefix when it ends in `*` (`secret:*`). |
| `kind` | query | string | no |  |
| `decision` | query | string | no |  |
| `hideAllowed` | query | boolean | no | `true` leaves out authorization decisions that allowed the call (routine reads): what is left is changes and denials. |
| `workspace` | query | string (uuid) | no |  |
| `from` | query | string (date-time) | no |  |
| `to` | query | string (date-time) | no |  |
| `cursor` | query | string | no | Keyset cursor from a prior page's `nextCursor`. |
| `limit` | query | integer (int64) | no |  |

**Response 200 (application/json)**: `AuditPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `entries` | AuditEntryDto[] | yes |  |
| `nextCursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | Audit entries (newest first) |
| 400 | Malformed `cursor`: expected `&lt;rfc3339>,&lt;id>` |
| 401 | Not authenticated |
| 403 | Requires platform_admin |

## GET `/api/control-plane/audit/actions`

Operation id: `list_audit_actions`. Auth: Session cookie. Forbidden (403): Requires platform_admin.

List known audit actions

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | Known mutation actions, sorted |
| 401 | Not authenticated |
| 403 | Requires platform_admin |

