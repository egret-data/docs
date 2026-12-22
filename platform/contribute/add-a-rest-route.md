---
sidebar_position: 5
---

# Add a REST route

This page follows an endpoint from the Rust handler to the generated TypeScript client. The example shapes come from
`POST /api/ws/{workspace}/sqllab/queries` in `crates/egret-bi/src/routes.rs`.

## 1. Open an issue or design first

Any non-trivial API change starts with an issue, and a larger feature with a design document under
[`docs/en/specs/`](https://github.com/egret-data/platform/tree/main/docs/en/specs) reviewed before implementation
(see [`CONTRIBUTING.md`](https://github.com/egret-data/platform/blob/main/CONTRIBUTING.md)).

## 2. Add the handler and route

Crates expose their routes from a `*_router()` function (axum `Router`) beside the handlers, usually in
`crates/<crate>/src/routes.rs`. A workspace-scoped route mounts under `/api` in `egret-server` and declares the
`/ws/{workspace}/...` path:

```rust
pub fn sqllab_router() -> Router<BiState> {
    Router::new().route("/ws/{workspace}/sqllab/queries", post(save).get(list))
}
```

The handler extracts the state and `WsContext`, checks the permission its route requires, validates input, calls the
repository and maps errors to the crate's HTTP error type:

```rust
#[utoipa::path(
    post,
    path = "/api/ws/{workspace}/sqllab/queries",
    summary = "Save a query",
    tag = "sqllab",
    params(WorkspacePath),
    request_body = SaveQuery,
    responses(
        (status = 200, description = "Saved query created", body = SavedQueryDto),
        (status = 401, description = "Not authenticated", body = ErrorBody),
        (status = 403, description = "Missing saved_query:manage permission", body = ErrorBody),
        (status = 422, description = "Invalid input", body = ErrorBody),
        (status = 500, description = "Internal error", body = ErrorBody),
    ),
)]
async fn save(
    State(st): State<BiState>,
    WsContext(ctx): WsContext,
    Json(b): Json<SaveQuery>,
) -> Result<Json<SavedQueryDto>, BiApiError> {
    egret_core::authz::require(&*st.pdp, &ctx, SQ_MANAGE)
        .await
        .map_err(BiApiError::from)?;
    // ... repository call and return the DTO
}
```

Use `params(WorkspacePath)` for the workspace path parameter, the shared `ErrorBody` / `Ack` / `ColumnMeta` shapes from
`egret_core`, and document every response status the route can return. Keep the authorisation check in the handler
close to the route so a caller cannot reach the repository without it.

If the route needs a new table, add a numbered SQL file under `migrations/` (they are embedded with
`sqlx::migrate!`) and apply it with `just migrate`.

## 3. Register it in OpenAPI and the router

- Add the handler to the crate's `#[derive(utoipa::OpenApi)]` document struct (`paths(...)`, plus any new
  `components(schemas(...))`), and make sure that document is merged in the crate's `openapi()` function.
- For a new crate or router, merge its `openapi()` in `egret-server`'s `openapi_doc()` and mount its router under
  `/api` in `build_router` (`crates/egret-server/src/lib.rs`), wrapped in the session/CSRF layers like the other
  crates.

## 4. Regenerate the contract and the client

```bash
cargo run -p egret-bin -- openapi > openapi.json
cd frontend && npm run gen:api
```

`npm run gen:api` runs orval, the path-parameter encoding codemod and the digest receipt; never run bare `orval` and
never edit `frontend/src/api/generated/` by hand. Commit `openapi.json`, the regenerated files under
`frontend/src/api/generated/` and `frontend/src/api/generated.digest.json`.

The local checks for this chain are:

```bash
cargo test -p egret-server committed_openapi_json_is_current
cargo test -p egret-server generated_client_was_emitted_from_the_committed_spec
```

CI's frontend job runs `npm run gen:api` and fails if `src/api/generated` drifted from `openapi.json`.

## 5. Test the route

- Add handler tests in the crate. Database-backed tests follow the rule in
  [DB-gated tests](https://github.com/egret-data/platform/blob/main/docs/en/testing/db-gated-tests.md): point
  `DATABASE_URL` at `postgres://egret:egret@localhost:5432/egret_test`, and assert the refused paths (401/403/422) as
  well as the success body.
- Run the touched crate, then the frontend gates for any UI change:
  `DATABASE_URL=postgres://egret:egret@localhost:5432/egret_test cargo nextest run -p <crate>` and
  `cd frontend && npm run lint && npx tsc -b && npm run test && npm run build`.

## 6. Use the generated client and update the docs

Import the generated hooks and types from `frontend/src/api/generated/` rather than writing request URLs by hand.
User-visible API changes need a docs PR in [egret-data/docs](https://github.com/egret-data/docs), including the REST
API reference page and any user-facing guide; link the docs PR in the code PR description.
