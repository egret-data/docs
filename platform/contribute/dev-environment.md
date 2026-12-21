---
sidebar_position: 2
---

# Development environment

This page sets up Egret from source for working on the code: the backend in Rust, PostgreSQL and the other local
dependencies in Docker, and the web app in Vite. If you only want to try Egret, follow
[Run the demo stack](../get-started/run-the-demo-stack) instead.

## Prerequisites

| Tool | Version / note |
|---|---|
| Rust | Stable with `rustfmt` and `clippy`, pinned by `rust-toolchain.toml`; `rustup` installs it on the first `cargo` command. |
| Node.js | 20 — the CI frontend job runs Node 20; `.nvmrc` at the repository root. |
| Docker | Docker Engine or Docker Desktop with Compose v2 (`docker compose`, not `docker-compose`). |
| [`just`](https://github.com/casey/just) | Runs the repository's recipes; `just --list` shows them all. |
| JDK + Maven | Needed by the Ranger gates in `just check` (JDK 11+ and Maven; the first run downloads the 2.8.0 and 2.9.0 jars from Maven Central). |
| Valkey | The shared-store tests expect a Redis-protocol server on port 6399; `just up` starts `valkey/valkey:8` there. |

## Start the local stack

```bash
git clone https://github.com/egret-data/platform.git
cd platform
cp .env.example .env     # public dev defaults — never reuse the secret key or master key outside local development
just up                  # Postgres 5432, RustFS 9000, Valkey 6399, Trino 8090, StarRocks 9030, Keycloak 8081, frontend 5173
```

The [Local Docker Compose](../deploy-operate/local) page describes each service. `just` loads `.env` into every
recipe (`set dotenv-load := true`). A direct `cargo run -p egret-bin -- ...` does not read `.env`; export the
variables first (`set -a; source .env; set +a`).

## Create the database and administrator, then serve

```bash
just migrate             # applies the database migrations
just init                # creates the first administrator and the default workspace
just serve               # http://localhost:8080
```

`just init` prints the generated `admin@egret.local` password once. Set `EGRET_ADMIN_EMAIL` and
`EGRET_ADMIN_PASSWORD` before running it to choose them yourself.

## Run the web app

In a second terminal:

```bash
docker compose -f deploy/docker-compose.dev.yml stop frontend   # free port 5173 if `just up` is running
cd frontend
npm ci
npm run dev              # http://localhost:5173, proxies /api to the server
curl http://localhost:8080/readyz
```

`just up` also starts a `frontend` container (nginx serving a production build) on port 5173. Stop it
before `npm run dev`, as shown above; if you leave it running, Vite moves to http://localhost:5174.

## Checks and the fast inner loop

`just check` is the full local pre-merge gate: formatting, `clippy --workspace`, the shipping-resolution test, the
workspace test suite against Postgres `egret_test` and Valkey 6399, the golden corpus and the Ranger gates. It does
not run the frontend. See [Testing](./testing) for what each step covers.

While iterating, run one crate instead:

```bash
DATABASE_URL=postgres://egret:egret@localhost:5432/egret_test cargo nextest run -p <crate>
cd frontend && npm run test && npx tsc -b
```

The canonical commands live in
[`CONTRIBUTING.md`](https://github.com/egret-data/platform/blob/main/CONTRIBUTING.md); the frontend gate list is in
[`frontend/AGENTS.md`](https://github.com/egret-data/platform/blob/main/frontend/AGENTS.md).

## Stop

```bash
just down                # removes the containers; the Postgres and RustFS volumes stay
```
