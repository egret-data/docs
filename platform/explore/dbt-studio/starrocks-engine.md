---
sidebar_position: 20
---

# StarRocks as the dbt engine

A dbt project can run on **StarRocks** instead of Trino. The engine is chosen by the query database the project is bound to in **Engine**; nothing else in the project changes. On a StarRocks project, **CI** (slim build, tests, data diff), **model preview** and **data diff** are available. **Studio sessions** and **safe publish (write–audit–publish)** are not available yet. This page covers how Egret reaches StarRocks for dbt, and what is different from Trino.

:::note
StarRocks 4.1+ is supported (measured on 4.1.6). A login with a real JWT over TLS against a production StarRocks front end, Iceberg external catalogs and Ranger masking under a run-as token are not verified for every path yet.
:::

## Binding a project to StarRocks

The **Engine** picker on the project form lists **Trino** and **StarRocks** connections only; connections of other engines are left out, with the note "Only Trino and StarRocks connections can be bound to a dbt project."

- A **Trino** connection must be Ranger-managed so its profile can enforce a personal schema.
- A **StarRocks** connection binds with any profile.
- Any other engine is refused when the project is saved: `400` with `engine_database_id: dbt supports Trino and StarRocks, not <kind>`, shown inline in the form.

The form of a new project makes no claim about the engine. Once the project is saved on a StarRocks connection, its settings form shows the limits, and the project page and the **Environments** tab show the same reasons:

- Studio sessions: "This engine cannot give you a personal schema. Choose a Trino engine that Ranger controls."
- Write-audit-publish: "Write-audit-publish (safe publish) is not available on StarRocks projects: StarRocks cannot move a table into another schema."

![The settings form of a StarRocks project, with what the engine cannot do, light](/img/platform/dbt-studio/starrocks-project-form-light.png)
![The settings form of a StarRocks project, with what the engine cannot do, dark](/img/platform/dbt-studio/starrocks-project-form-dark.png)

On a StarRocks project the **Open Studio** button is hidden and the project page says "Studio sessions are not available for this project's engine… CI, preview and data diff are still available." Opening `/studio` directly shows **Studio is not available for this project** and creates no session. The session route itself answers `422 personal_schema_unsupported` ("this engine cannot enforce a personal schema; dbt sessions need a Ranger-compiled profile").

![A StarRocks project page with no Open Studio button and the reason shown, light](/img/platform/dbt-studio/starrocks-project-light.png)
![A StarRocks project page with no Open Studio button and the reason shown, dark](/img/platform/dbt-studio/starrocks-project-dark.png)

Turning **Safe publish** on or changing a project's engine to StarRocks while an environment has safe publish on answers `422 wap_unsupported_engine`. In the UI the switch is disabled and the same reason sits under it, and the form shows the error inline:

![The Environments tab on a StarRocks project: Safe publish disabled with the reason, light](/img/platform/dbt-studio/starrocks-wap-disabled-light.png)
![The Environments tab on a StarRocks project: Safe publish disabled with the reason, dark](/img/platform/dbt-studio/starrocks-wap-disabled-dark.png)

## Who the engine sees

- A dbt command in a job pod reads the **short-lived JWT of the run-as account** from a file in the pod (`openid_token_file`) and logs in to the StarRocks front end on its MySQL port (9030) with it. The token is never written to the dbt profile, the logs or the artifacts; it is removed from error messages.
- The statements Egret itself sends (CI schema cleanup, data diff, model preview, write–audit–publish housekeeping) use a token minted for the run-as account for the length of that call.
- Reads and writes follow the **grants of that account** (Ranger roles for `svc_dbt_<workspace>_<environment>`), the same as on Trino.

## TLS is required

The JWT is sent as the login password, so the connection is **always TLS**. If the connection registers a certificate (`tls_cert`), it is pinned as the only trust root; otherwise the system roots are used. A server that cannot be verified is not connected to.

A connection that says `verify: false` is **refused** ("the StarRocks connection says verify: false; pin its certificate, or set EGRET_DBT_STARROCKS_ALLOW_INSECURE_TLS=1 on a demo stack"). For a demo stack whose front end has a self-signed certificate nobody pinned, the operator can set this on the Egret server:

```bash
EGRET_DBT_STARROCKS_ALLOW_INSECURE_TLS=1
```

:::warning Demo only
With the flag set, the JWT of the run-as account is sent to a server whose identity was **not checked**. Anyone who can answer on that address can read the token and use it until it expires. Egret logs a warning each time. Never set it in production; pin the certificate with `tls_cert` instead.
:::

## What is different from Trino

| Area | On StarRocks |
| --- | --- |
| Schema | A StarRocks **database**. The catalog is selected with `SET CATALOG` |
| CI schema cleanup | One login lists tables and materialized views, drops them by kind, then drops the database. The drop phase has **120 seconds plus 1 second per 20 statements**, at most **600 seconds**. A schema with more than 100,000 tables is refused, not dropped half. External (Iceberg) databases cannot be dropped while they hold tables, so they are emptied first |
| Preview and data diff | SQL is quoted with backticks. Same row limits as Trino. Preview stops after **30 seconds** (`504 preview_timeout`); a data diff read gets what is left of the check's time limit, at most **3600 seconds** |
| Safe publish (write–audit–publish) | **Not available.** The toggle is disabled in the UI, and the API answers `422 wap_unsupported_engine`. See below |
| Studio sessions | **Not available.** **Open Studio** is hidden and `/studio` shows the reason; the session route answers `422 personal_schema_unsupported` |

### Data diff on StarRocks

StarRocks compares `ARRAY`, `MAP`, `STRUCT` and `JSON` columns with `<=>`; only **`BITMAP`**, **`HLL`** and **`PERCENTILE`** (aggregate states) cannot be compared. Those columns are left out of the key diff and stay in the model's column list with no changed-row count: the Data diff screen shows **not compared** instead of a count, so they are never shown as unchanged. A model with no usable key (no `unique_key` or `primary_key`, or the key is missing from either table) is not compared column by column either: it keeps its row counts and its added, removed and retyped columns, and every column shows **not compared**. A key column of one of those types skips the model (`skip_reason: error`) with the log line `the key column has a type the diff cannot compare`.

Trino keeps its own list unchanged: complex types (`ARRAY`, `MAP`, `ROW`, `JSON`, `STRUCT`, `VARIANT`) are left out of the column diff.

![Data diff of a StarRocks project with an aggregate column shown as not compared, light](/img/platform/dbt-studio/starrocks-data-diff-light.png)
![Data diff of a StarRocks project with an aggregate column shown as not compared, dark](/img/platform/dbt-studio/starrocks-data-diff-dark.png)

### Safe publish is refused

Safe publish moves tables between schemas with `ALTER TABLE … RENAME`, which StarRocks only does inside one database. On a project whose engine is StarRocks:

- the Safe publish switch is disabled with the reason above; turning it on through the API answers `422 wap_unsupported_engine`;
- a deployment into an environment that already has the switch on, adopted or not, answers `422 wap_unsupported_engine` before anything is granted or renamed.

A deployment that was opened **before** the engine changed to StarRocks does not answer 422: it moves to `failed` in the `granting` phase with `wap_unsupported_engine`, before any grant is requested.

Turning the switch **off** is always allowed. See [Safe publish](./safe-publish.md).

## Known limits

- The StarRocks SQL gate refuses any SQL that contains a `#` followed by a denied word (the gate treats `#` as possible code, since StarRocks 4.2.0 does not read it as a comment), and an optimizer hint `/*+ … */` (not inside a string literal); a preview or data diff statement is refused with a 400 instead of reaching StarRocks.
- The same gate refuses a **bare** column name that is a denied word: `task`, `files`, `load`, `catalog` and `cache`. Quote the name with backticks (`` `task` ``) and it passes. Tracked in platform issue #1227.
- A `;` inside a string literal, quoted identifier or SQL comment is part of that token and is accepted (for example `select 'a;b'`). In a `--` comment the `;` is accepted only when the dashes are followed by whitespace (`-- a;b`); `--a;b` is refused. A `;` outside them starts a second statement and is refused, because StarRocks would run both; a single trailing `;` is allowed.
- The statement gate matches its refused words as bare words, so column names such as `task`, `files`, `load`, `catalog` or `cache` must be backticked (``select `task` from jobs``); a bare one is refused.
- An integer above 9,223,372,036,854,775,807 (`BIGINT UNSIGNED`) is read as an unsigned number. `BIGINT` and `LARGEINT` values outside ±2^53 come back as decimal JSON strings, so every digit is kept; values within ±2^53 stay JSON numbers. Trino projects still return large `BIGINT` values as JSON numbers, so above 2^53 compare them in SQL, not in the preview.
- Every dbt image (one per minor: `1.10`, `1.11`, `1.12`) pins `dbt-starrocks` 1.12.3; the minors differ only in their `dbt-core` / `dbt-trino` range.
