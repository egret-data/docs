# Demo data assumed by admin.mjs

Captured on the Docker demo stack (`BASE=http://egret.localtest.me:18080`). Run in this order; every step is idempotent or
checks first.

1. Sign in once through SSO as `member-sso` and `admin-sso` (Keycloak users of the demo realm) and keep their storage
   states outside the repository. `member-sso` is used for the request dialog (`scripts/capture-member-request-dialog.mjs`).
2. `node scripts/seed-admin.mjs` with `STATE` (admin) and `MEMBER_STATE` (member-sso): local users (`alice.nguyen`,
   `bao.tran`, `carla.mendes`, `david.kim`, `emma.schmidt`, `farid.haddad`, `grace.lee` disabled, `hiro.tanaka`, all
   `@egret.local`), groups `finance-analysts`, `marketing`, `data-stewards` (role `data_steward`), `executives`, roles
   `finance_reporter`, `marketing_analyst`, `security_auditor`, workspaces `Docs sandbox`, `Finance analytics`,
   `Sales operations`, `Data science lab` and the archived `Legacy reporting`, members, the connection `trino-sandbox`
   (`trino-demo:8080`), dataset `orders`, two charts and the dashboard `Finance KPIs` with five shares, five secrets, the
   storage connection `sandbox-lake`, the TPC-H catalog `tpch_bench`, four classifications and five access requests.
3. `node scripts/seed-admin-engines.mjs`: the provisioned engine `docs-trino` (`demo_warehouse` primary, `tpch_bench` attached, assigned to
   `Docs sandbox`, one Trino container of 2 GB), the external engines `trino-demo-ext` and `docs-starrocks`, the JDBC catalog `finance_pg`,
   the tables and the view of `demo_warehouse`, the enforcement points, grants, rules, classifications, the clearance, the hand-written
   policies and the SMTP settings of `Docs sandbox`. The server needs `EGRET_GOVERNANCE__OPA__ENABLED=true` for the OPA shots.
4. Sessions, one storage state each: `STATE` (admin), `STATE_MEMBER` and `MEMBER_STATE` (`member-sso`), `STATE_VIEWER`
   (`olivia.brown@egret.local`) and `STATE_AUDITOR` (`farid.haddad@egret.local`). `PG_CONTAINER` names the stack's Postgres container.
5. Capture with `node scripts/screenshots.mjs admin/<id> …`, in this order:
   1. With `docs-starrocks` and the tag policies `mask-P-x` and `deny-pii` in place: `gov-tag-manual-policies`, `gov-attach-notice-*`,
      `gov-engine-starrocks-warning`, `cp-engine-ext-sr-*`, then `gov-clearance-409`. Take `Confidential` off `sessions_archive` and
      `revenue_by_country` afterwards.
   2. Delete `docs-starrocks`, `docs-409-engine`, their enforcement points and the two tag policies (a tag pattern such as `P*x` makes a migration
      preview undecidable), and approve the access request of `member-sso` in `Finance analytics`. Then take everything else.
   3. `gov-migration-gate-complete`, then `gov-migration-gate-incomplete`: the first migrates the policy, the second undoes it.
   4. `gov-opa-*` last, after switching `docs-trino` to OPA.

`admin-staged.mjs` holds the shots of a state the stack does not have: the StarRocks engines egret provisions on Kubernetes, the query log, a
secret in use and an error panel are answered in the page with made-up data. No shot may show a usable secret: `service-account-credentials`
answers its own create call with made-up values.

Delete the engines at the end of a pass (**Delete engine**).
