---
sidebar_position: 99
draft: true
---

# dbt Studio live-check plan (P1c, internal)

Working plan for the QA live check. Delete this page, or turn the results into a QA report, once the check is done. Marked `draft`, so production builds omit it.

## Setup

1. Bring up the demo stack with Ranger and Trino in JWT mode (`just demo-up-ghcr`, or a local build once the backend PRs are merged). Record the image tags and commit SHA.
2. Server config: `EGRET_DBT__LAUNCHER=subprocess`, `EGRET_DBT__ALLOW_DEV_LAUNCHER=true`, `EGRET_DBT__COMMAND=<session server>`, leave `ALLOW_DEV_PROVISIONER` **unset** so the real provisioner is exercised. Set `EGRET_DBT__POLICY_WAIT_SECS` above the Ranger poll (default 90).
3. Platform admin enables **dbt Studio** for the demo workspace.
4. Accounts: `admin@egret.local` (`ws_admin`), `member-sso@egret.local` (the demo `*-sso` user), plus one user with no workspace membership and one with only `dbt:read` (custom role).
5. Sample project: the adapted jaffle-shop repo, a PAT limited to that one repo as a `basic-auth` secret, the protected default branch.

Screenshots: 1440×900, light theme, demo accounts only, produced by `scripts/shots/dbt-studio.mjs`.

## Cases

| # | Area | Steps | Expected |
|---|---|---|---|
| A1 | Feature gate | Feature off: call any `/dbt` route as admin | `403 feature_disabled` before any permission check |
| A2 | Non-member | Non-member calls list projects, start session | 403/404, no data |
| A3 | `dbt:read` only | List projects; `POST .../session`; `GET .../session/files` | List ok; session routes 403 |
| A4 | `dbt:develop` without manage | `member-sso` creates/edits/deletes a project | 403 on writes; sees git credential **names**, no values |
| A5 | Other user's session | `member-sso` requests admin's `session`, `files`, `file`, `invocations/{id}/logs`, `cancel` with admin's ids | `404` on every one, never `200` or `403` |
| A6 | Credential rule | Admin without `secret:read` attaches a git secret; changes repo URL on a credentialed project | 403 for both |
| A7 | Credential type | Attach a non-git secret | 422/400 with a clear message |
| A8 | Repo host | Project on `http://169.254.169.254/...` or a private IP | `422 repo_host_blocked` |
| B1 | Create project | Create, **Test connection** | git ok, engine ok, `personal_schema_supported` true |
| B2 | Unsupported engine | Project on an OPA/embedded engine | `422 personal_schema_unsupported` |
| B3 | Session start | Open project as `member-sso` | `starting` → `provisioning` → `ready`; `409 session_not_ready` meanwhile; time recorded |
| B4 | Personal schema | In Trino as `member-sso` list schemas; run `dbt build` | Schema `dbt_<local>_<hash6>` exists; models land there only |
| B5 | Not touching shared schemas | Try to write `analytics` / a sibling user's schema through a model and a hook | Denied by the engine; shared schemas unchanged (row counts before/after) |
| B6 | Two users | Admin and `member-sso` build the same project | Two different schemas; neither can drop the other's tables |
| B7 | `manage` | `member-sso` grants read on own schema to admin | Works; a grant on a shared schema fails |
| C1 | Files | Edit, save, stale save with old `base_sha256` | Save ok; stale → `409 file_changed` |
| C2 | Git | Status flags, diff, create branch, commit, push | Works on the branch; PAT never appears in logs, status or audit |
| C3 | Protected branch | Commit on the default branch | `422 protected_branch`, UI prompts for a new branch |
| C4 | Project change | Change branch/subdirectory/credential while a session runs | Session stops; next open uses the new values |
| C5 | Idle reaper | Set `idle_minutes=1`, wait | Session stopped; saved files still there on restart |
| C6 | Restart | Stop then start | Working copy kept, uncommitted changes kept |
| D1 | Preview | Preview a model (upstream built, then not) | Rows + compiled SQL; missing upstream gives the "build upstream first" message |
| D2 | Compile | Compile with unsaved text | Compiled SQL reflects the buffer |
| D3 | Build | `build` with select `model+` | Status, node counts, results in personal schema |
| D4 | SSE logs | Open `logs`, drop the connection, reconnect with `?after=<seq>` | No lost or duplicated lines |
| D5 | Cancel | Cancel a long `build` | `cancelled`, process gone, no orphan queries in Trino |
| D6 | Allowlist | Start an invocation with a free-form command or shell metacharacters | Rejected; only the allowed commands run |
| D7 | Busy | Start a second command while one runs | `409`, no second row left `running` |
| D8 | Token TTL | Set `engine_token_ttl_s=60`, run a long build | Command stopped with `error` at about 60 s |
| E1 | Audit | Review audit log after the above | create/update/delete project, session start/stop (idle reaper under system actor), file and git actions recorded; no secrets in details |
| E2 | UI | 1440 and 768, light and dark; `dbt:read`-only view | Layout holds; read-only mode has no edit actions |

## Evidence

For each case record: build SHA, user, request, response status and code, and a screenshot or log excerpt. Anything wrong goes to `platform/known-issues.md` with the next free `KI-` id, per STYLE.md.
