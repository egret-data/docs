---
sidebar_position: 1
---

# Contribute to Egret

Egret is open source under the Apache License 2.0. Code changes go to
[egret-data/platform](https://github.com/egret-data/platform); user documentation goes to
[egret-data/docs](https://github.com/egret-data/docs).

## Where to start

- Issues labelled
  [`good first issue`](https://github.com/egret-data/platform/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
  list small tasks with file pointers and a done-when.
- [`help wanted`](https://github.com/egret-data/platform/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22)
  issues are the next step up.
- Small documentation fixes are also welcome as a first PR.
- Read [`CONTRIBUTING.md`](https://github.com/egret-data/platform/blob/main/CONTRIBUTING.md) for the workflow,
  commit format and the docs rule.

## What to read next

| Page | Covers |
|---|---|
| [Development environment](./dev-environment.md) | Prerequisites, the full from-source setup and the fast inner loop. |
| [Testing](./testing.md) | What `just check` runs, the database-gated test rule, frontend gates and CI. |
| [Architecture overview](./architecture.md) | How the repository is laid out and how a request flows through it. |
| [Add a REST route](./add-a-rest-route.md) | Backend handler, OpenAPI annotation, client codegen and tests. |

## Repository map

| Path | What is there |
|---|---|
| `crates/` | The Rust workspace; `egret-bin` is the server binary (`serve`, `migrate`, `init`, `openapi`). |
| `frontend/` | React + TypeScript + Vite web app; its API client is generated from `openapi.json`. |
| `migrations/` | SQL migrations embedded in the binary (`sqlx::migrate!`). |
| `deploy/` | Docker Compose stacks, Dockerfiles, Helm chart and demo data. |
| `docs/en/` | Architecture, testing, design specs and plans in the platform repository. |

## Docs and screenshots

User docs and refreshed screenshots are part of a user-visible change. The
[docs repo README](https://github.com/egret-data/docs#screenshots) explains how screenshots are captured with
`scripts/screenshots.mjs`, and [STYLE.md](https://github.com/egret-data/docs/blob/main/STYLE.md#screenshots) lists the
screenshot rules.
