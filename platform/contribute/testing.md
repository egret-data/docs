---
sidebar_position: 3
---

# Testing

Egret's gates are the Rust workspace tests, the database-gated integration suites and a separate frontend gate. The
full rules and evidence live in the platform repository; this page points to them and gives the commands you will type
most often.

## Full local gate

```bash
just up                  # Postgres 5432, Valkey 6399 and the other dependencies
just check
```

`just check` runs, in order: `./deploy/prune-target.sh`, `cargo fmt --all -- --check`,
`cargo clippy --workspace --all-targets -- -D warnings`, the shipping-resolution test, `cargo test --workspace`
against Postgres `egret_test` and Valkey `redis://127.0.0.1:6399`, the golden compile corpus, and the Ranger gates.
The StarRocks and Docker-daemon suites are skipped there on purpose (`EGRET_ALLOW_ENGINE_SKIP=1`,
`EGRET_ALLOW_DOCKER_SKIP=1`); their live recipes are in the
[`justfile`](https://github.com/egret-data/platform/blob/main/justfile).

The last step needs a JDK and Maven ([Ranger gates runbook](https://github.com/egret-data/platform/blob/main/tests/ranger/README.md));
a failure there on a machine without them is the intended outcome because the gate could not run. `just check` does
not run the frontend.

## Database-gated tests

Tests that need Postgres call `egret_test_db::url()`, which **panics** when it cannot reach a test database instead of
reporting a vacuous pass. The rule, the skip opt-out and the template database are explained in
[DB-gated tests](https://github.com/egret-data/platform/blob/main/docs/en/testing/db-gated-tests.md).

- Point tests at the test database, not the dev database:
  `DATABASE_URL=postgres://egret:egret@localhost:5432/egret_test cargo nextest run -p <crate>` (or
  `cargo test -p <crate>`).
- `.env` points `DATABASE_URL` at the dev database `egret`; the `just` test recipes override it. Do not run bare
  `cargo test --workspace` with `.env` loaded.
- To skip database tests deliberately, use `EGRET_ALLOW_DB_SKIP=1` or `just test-no-db`, and read what the recipe
  prints about what it did not cover.

## Focused commands

```bash
cargo fmt --all -- --check
cargo clippy -p <crate> --all-targets -- -D warnings
cargo nextest run -p <crate>             # install cargo-nextest once: cargo install cargo-nextest --locked
just test-golden
just test-ranger-gates
just test-dataapi-shared-store
```

## Frontend gates

```bash
cd frontend
npm run lint
npx tsc -b
npm run test
npm run build
npm run test:bundle             # plus the bundle checks your change touches
```

See [`frontend/AGENTS.md`](https://github.com/egret-data/platform/blob/main/frontend/AGENTS.md),
[`frontend/README.md`](https://github.com/egret-data/platform/blob/main/frontend/README.md) and the MUST rules in
[Frontend rules](https://github.com/egret-data/platform/blob/main/docs/en/frontend-rules.md). Playwright e2e specs run
with `npm run test:e2e` against a running stack; they are not part of the Vitest suite or the CI frontend job.

## Continuous integration

Pull requests run the workflows in
[`.github/workflows/ci.yml`](https://github.com/egret-data/platform/blob/main/.github/workflows/ci.yml):

- the `rust` job runs `cargo nextest run --workspace --profile ci`, the doctests and the golden compile corpus;
- the `ranger-differential` job runs the two Ranger gates with `EGRET_TEST_RANGER_E2E=1`;
- the `frontend` job runs `npm run gen:api` and fails if the generated client drifted from `openapi.json`, then lint,
  typecheck, unit tests, build and the bundle checks.

`.github/workflows/oss-hygiene.yml` runs the `gitleaks` secret scan and a docs-mention check.
