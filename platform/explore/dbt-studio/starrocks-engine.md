---
sidebar_position: 20
---

# StarRocks as the dbt engine

StarRocks support for dbt is being added. **Today a project can only be bound to a Trino connection**: binding one to a StarRocks connection is refused (`400`, "dbt Studio supports Trino, not starrocks"), and the sections below describe what the server does once that is switched on. A dbt project will run on StarRocks instead of Trino. The engine is chosen by the query database the project is bound to; nothing else in the project changes. This page covers how Egret reaches StarRocks for dbt, and what is different from Trino.

:::note
Studio sessions (the editor's personal schema) stay Trino-only for now; StarRocks starts with jobs, CI, preview and data diff. A login with a real JWT over TLS against a production StarRocks front end, Iceberg external catalogs and Ranger masking under a run-as token are **not verified yet**.
:::

## Who the engine sees

- A dbt command in a job pod reads the **short-lived JWT of the run-as account** from a file in the pod (`openid_token_file`) and logs in to the StarRocks front end on its MySQL port (9030) with it. The token is never written to the dbt profile, the logs or the artifacts; it is removed from error messages.
- The statements Egret itself sends (CI schema cleanup, data diff, model preview, write–audit–publish housekeeping) use a token minted for the run-as account for the length of that call.
- Reads and writes follow the **grants of that account** (Ranger roles for `svc_dbt_<workspace>_<environment>`), the same as on Trino.

## TLS is required

The JWT is sent as the login password, so the connection is **always TLS**. If the connection registers a certificate (`tls_cert`), it is pinned as the only trust root; otherwise the system roots are used. A server that cannot be verified is not connected to.

A connection that says `verify: false` is **refused**. For a demo stack whose front end has a self-signed certificate nobody pinned, the operator can set this on the Egret server:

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
| CI schema cleanup | Tables, views and materialized views are dropped one by one, then the database. External (Iceberg) databases cannot be dropped while they hold tables, so they are emptied first |
| Preview and data diff | SQL is quoted with backticks. Same row limits as Trino |
| Time limits | An engine statement started by Egret stops after **120 seconds**; a model **preview** after **30 seconds**. The server itself ends the statement (`query_timeout`), not only the caller |
| Safe publish (write–audit–publish) | **Not available.** See below |

### Safe publish is refused

Safe publish moves tables between schemas with `ALTER TABLE … RENAME`, which StarRocks only does inside one database. On a project whose engine is StarRocks:

- turning the switch on answers `422 wap_unsupported_engine`;
- a deployment into an environment that already has the switch on, adopted or not, answers `422 wap_unsupported_engine` before anything is granted or renamed.

A deployment that was opened **before** the engine changed to StarRocks does not answer 422: it moves to `failed` in the `granting` phase with `wap_unsupported_engine`, before any grant is requested.

Turning the switch **off** is always allowed. See [Safe publish](./safe-publish.md).

## Known limits

- A `;` inside a string literal, quoted identifier or SQL comment is part of that token and is accepted (for example `select 'a;b'`). In a `--` comment the `;` is accepted only when the dashes are followed by whitespace (`-- a;b`); `--a;b` is refused. A `;` outside them starts a second statement and is refused, because StarRocks would run both; a single trailing `;` is allowed.
- An integer above 9,223,372,036,854,775,807 (`BIGINT UNSIGNED`) is read as an unsigned number. Above 2^53 a browser can no longer show it exactly, so compare such values in SQL, not in the preview.
- dbt is pinned to `dbt-starrocks` 1.12.3 in the dbt image.
