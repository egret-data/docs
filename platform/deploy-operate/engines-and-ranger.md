---
sidebar_position: 5
---

# Engines and Ranger setup

Egret runs queries on **Trino** and **StarRocks** and enforces data policy inside them through the Apache Ranger plugin each
engine ships. Egret plays the part of the Ranger administration service: the engine's plugin polls Egret for policies.
This page covers the engine versions Egret has measured, how to connect an engine, and the plugin configuration Egret
serves. Managing engines in the app is covered in [Query engines](../control-plane/query-engines) and
[Data governance](../data-governance/engines-and-policy).

:::note What was run for this page
The Ranger download endpoints and the plugin-config endpoints were called on a running instance. **Add engine** was run on the
[demo stack](../get-started/run-the-demo-stack), where Egret provisions Trino as Docker containers. Provisioning on Kubernetes
was not run (no cluster); that part is described from the source and the repository's guides.
:::

## Supported versions

Egret reads each engine's Ranger plugin version from the engine's exact image, not from its type, and models policy
evaluation for specific (engine, plugin) pairs. The images below are the ones Egret has measured, by reading the plugin
jar out of each.

| Engine | Image | Ranger plugin |
|---|---|---|
| Trino | `trinodb/trino:470` | 2.5.0 |
| Trino | `trinodb/trino:483` | 2.8.0 |
| StarRocks | `starrocks/fe-ubuntu:4.1.4` | 2.8.0 |
| StarRocks | `starrocks/fe-ubuntu:4.1.6` | 2.9.0 |
| StarRocks | `ghcr.io/egret-data/egret-starrocks-fe:4.1.7-egret.1` (Egret's patched 4.1.7, first fixes; superseded) | 2.9.0 |
| StarRocks | `ghcr.io/egret-data/egret-starrocks-fe:4.1.7-egret.3` (Egret's patched 4.1.7; superseded) | 2.9.0 |
| StarRocks | `ghcr.io/egret-data/egret-starrocks-fe:4.1.7-egret.4` (Egret's patched 4.1.7; superseded) | 2.9.0 |
| StarRocks | `ghcr.io/egret-data/egret-starrocks-fe:4.2.0-egret.2` (Egret's patched 4.2.0) | 2.9.0 |

Plugin 2.5.0 cannot present the engine credential the policy service requires (see [Authentication of the plugin](#authentication-of-the-plugin)), so Egret refuses to create an engine on `trinodb/trino:470` or update one onto it (400), and refuses to register an external engine that declares a plugin older than 2.8.0. An existing Trino 470 engine must move to Trino 483.

New provisioned engines default to **Trino 483** and **StarRocks 4.2.0** on Egret's patched front end image (the compute nodes run the official `starrocks/cn-ubuntu:4.2.0`), pinned by digest. `GET
/api/control-plane/engines/modelled-ranger-plugins` lists the modelled pairs: Trino 2.5.0 and 2.8.0, StarRocks 2.8.0 and
2.9.0. An engine on a floating tag (`latest`, `4.1-latest`) or a rebuilt image is reported as **not modelled**: policies
still compile and the plugin still enforces them, but **Explain** and policy migrations refuse until you pin the image. The
digests and the pinning procedure are in the repository's `docs/en/guides/engine-versions.md`.

:::warning StarRocks 4.1.6 enforces view privileges that 4.1.4 did not
After moving a StarRocks engine from 4.1.4 to 4.1.6, a reader who relied on a view without holding a grant on it starts to
get `ERROR 5204`. Grant the view, or the base columns for an `INVOKER` view, to the readers who should have it.
:::

## Egret's patched StarRocks image

The official StarRocks images have holes that no policy Egret compiles can close:

- they serve the metadata tables of Iceberg tables (`orders$files`, `$partitions`, `$snapshots`, …) to any login without
  asking Ranger, which exposes row counts, partition values, data file paths and each column's lowest and highest value
  (KI-340);
- they apply no mask and no row filter to prepared statements (`PREPARE`/`EXECUTE`, or the MySQL binary protocol), and
  Egret runs Data API endpoints with parameters on StarRocks that way, so such an endpoint returns every row and column
  in the clear (KI-345);
- they apply no mask and no row filter to the front end's HTTP SQL API (port 8030, which the StarRocks Ingress exposes)
  or to Arrow Flight SQL (KI-346);
- `FILES()` reads and writes object storage with no privilege at all (KI-347);
- a materialized view stores its base tables' rows past its creator's masks and row filters (KI-348);
- `SELECT *` under a mask or row filter returns the hidden `_file` and `_pos` columns (KI-337), and `SHOW CREATE CATALOG`
  shows every catalog's properties to anyone (KI-349);
- `EXPLAIN COSTS` shows each column's statistics over the whole table, including the rows a row filter hides (KI-350);
- `BROKER LOAD`, `EXPORT`, `SELECT ... INTO OUTFILE` and `ENGINE = file` tables that name no keys of their own run with
  the identity of the engine's nodes, so anyone can write query results to any bucket that identity reaches (KI-351).

`ghcr.io/egret-data/egret-starrocks-fe` is the official `starrocks/fe-ubuntu` image of the same release with two front
end jars rebuilt with the fixes; it ships the official Ranger plugin. `4.2.0-egret.2` and `4.1.7-egret.4` fix all of the above;
`4.1.7-egret.3` left the last two open and `4.1.7-egret.1` fixed only the first two. On `4.1.7-egret.4`, `FILES()` needs the OPERATE
privilege on SYSTEM, and so do loads, exports, `SELECT ... INTO OUTFILE` and `ENGINE = file` tables unless they carry
keys of their own for an object store (error 5214). On `4.2.0-egret.2`, `FILES()` with the person's own credentials no longer
needs OPERATE on SYSTEM (a credential counts only under its exact property name), and a statement that names a broker always does; HDFS and local paths always need OPERATE; creating a materialized view over a table where a mask or row filter
applies to the creator is refused, and so is `EXPLAIN COSTS` over such a table (error 5213; the other `EXPLAIN` levels
still work). The source, the patches and the security test every
image passes before it is published are at [github.com/egret-data/egret-starrocks](https://github.com/egret-data/egret-starrocks).
New provisioned engines use it. To move an existing engine onto it, update the engine's `feImage` to
`ghcr.io/egret-data/egret-starrocks-fe:4.2.0-egret.2@sha256:1da8d8050182401e5a7475305c6293f4305dc4d0108938f9352a4eb723863bcb`
and its `cnImage` to `starrocks/cn-ubuntu:4.2.0@sha256:fa70a1bf1ffaf017e71a5e1587050ffb40c2efb5c4f6a76321e653070c96a08a`
(the pods restart; from 4.1.4 or 4.1.6 this is an upgrade; an engine on `4.1.7-egret.1`, `4.1.7-egret.3` or `4.1.7-egret.4` moves the same way; StarRocks metadata cannot be downgraded, so never move an engine back to an older release). Run an external StarRocks engine on the same image.

## Connect an engine

There are two ways, both under **Control Plane → Engines** (see [Query engines](../control-plane/query-engines)):

| Way | What Egret does | Needs |
|---|---|---|
| **Register external engine** | Stores the host, port and the plugin version you declare. Never touches the cluster. | A reachable Trino or StarRocks. Works with no Kubernetes. |
| **Add engine** | Provisions the engine and wires the plugin, catalog and delegation: as Kubernetes workloads, or, with the Docker provisioner, as containers on one Docker host (Trino only). | A cluster and a service account for Egret (see [Kubernetes](./kubernetes)), or the Docker provisioner. |

Then a workspace points at the engine with a database connection (**Manage → Workspace settings → Connections**).

`[engines] provisioner` (`EGRET_ENGINES__PROVISIONER`) chooses the backend: `auto` (the default: Kubernetes when Egret runs in
a cluster or finds a kubeconfig), `kubernetes`, `docker` or `none`. `auto` never picks `docker`. With `auto` and no cluster the
server logs `kubernetes unavailable; engine provisioning disabled` and **Add engine** does not work; **Register external
engine** does.

### The Docker provisioner

The [demo stack](../get-started/run-the-demo-stack) sets `EGRET_ENGINES__PROVISIONER=docker` and logs `engine provisioning:
docker` at start. Egret then starts each Trino engine as containers (`egret-engine-egret-engines-<name>-coordinator`, and
`…-worker-<n>` per worker), labelled `egret.managed=true` and `egret.project=<project>`, with no published ports, no mounts
and all capabilities dropped. Egret never touches a container without both labels.

| Key | What it sets |
|---|---|
| `EGRET_ENGINES__DOCKER__HOST` | The Docker API: `unix://`, `tcp://` or `http://`. Default `unix:///var/run/docker.sock`. The demo stack uses a socket proxy, `tcp://docker-proxy:2375`. |
| `EGRET_ENGINES__DOCKER__NETWORK` | The network the engine containers join. Required. |
| `EGRET_ENGINES__DOCKER__PROJECT` | The value of the `egret.project` label. Required. |
| `EGRET_ENGINES__DOCKER__CALLBACK_URL` | How engines reach Egret, when it differs from the default derived from `catalog.public_url`. |
| `EGRET_ENGINES__DOCKER__ALLOWED_IMAGES` | Image repositories an engine may use, as a JSON array. Default `["trinodb/trino"]`. |

StarRocks, ingress, autoscaling, extra mounts or containers, image pull secrets and extra ports are refused with an error that
names them, and the engine's **Logs** and **Exec** buttons answer *not available with the Docker engine provisioner* (use
`docker logs`). Whoever can reach the Docker API can control the host; the demo stack is not a safe place for untrusted users
(see its [Security](../get-started/run-the-demo-stack#security) section).

### Requirements on the engine

| Engine | Requirement |
|---|---|
| Trino | `http-server.process-forwarded=true`. Egret sends `X-Forwarded-Proto`; without the setting Trino answers *406* and Egret reports *502*. See [Engine 406 and 502 errors](./troubleshooting/engine-406-502). |
| Trino | For per-user delegation, JWT authentication (`http-server.authentication.type=JWT`) with `principal-field=preferred_username` and `required-audience=trino`, **over HTTPS**. Over plain HTTP, with `allow-insecure-over-http=true`, Trino accepts a valid JWT but does not require one. Engines Egret provisions set that flag to `false` and always authenticate (platform #842). An engine you run needs both an authenticator and `allow-insecure-over-http=false`: without an authenticator anyone can claim any user, whatever the flag says. |
| StarRocks | A security integration of type `authentication_jwt` for per-user delegation, with `required_issuer` equal to Egret's issuer and `required_audience` `starrocks`. The `jwks_url` must start with `http://` or `https://`. |
| Both | A network path from the engine to Egret for policy downloads, and to the catalog if you use it. |

The development stack's `deploy/trino/etc/config.properties` and `deploy/starrocks/init/security-integration.sql` are worked
examples of the JWT settings. They are development values: the Trino one uses a self-signed keystore and a placeholder
shared secret, and the StarRocks one runs over plain TCP, where `mysql_clear_password` sends the token in clear text. Enable
TLS on both before any real use.

## The policy service

Turn it on with `ranger.enabled = true` (`EGRET_RANGER__ENABLED`). Egret then serves a read-only, Ranger-compatible API
under `/ranger`, on the same server and port as `/api`. A plugin's `policy.rest.url` is `<egret>/ranger`, and the plugin
appends Ranger's own `/service/...` paths itself:

| Route | Purpose |
|---|---|
| `GET /ranger/service/plugins/secure/policies/download/{service}?lastKnownVersion=N` | The policies of a policy profile, for a plugin that sends a username and password (what Egret's engines do). The same answer is served at `/ranger/service/plugins/policies/download/{service}`. `304` when `N` is the current version, `200` with the policy set otherwise, `404` for an unknown profile. |
| `GET /ranger/service/tags/secure/download/{service}?lastKnownVersion=N` | The resource-to-tag mapping, from the classification tags assigned in Governance. Also served at `/ranger/service/tags/download/{service}`. |
| `GET /ranger/service/plugins/definitions`, `/definitions/name/{name}`, `/services`, `/policies/{id}` | Service definitions and listings, for the operator token only. |

`{service}` is the name of a **policy profile**, created under **Governance → Engine & policy**. The plugin's
`service.name` must equal it. Egret has no write routes under `/ranger`: policies are authored through the authenticated
control-plane API. The old `/service/...` paths at the server root answer `404`. Egret serves no Ranger roles or user
store: `/ranger/service/roles/secure/download/...` answers `404`, and the plugin carries on.

### Platform admins on the engines

Egret writes its own policies into the profile of every engine that delegates queries, that is, every engine whose
**Per-user delegation** is impersonation or JWT. It does not write them for an open engine or an external one.

- `egret-admin - <resources>` policies, one per resource hierarchy, give every **active** platform admin all access on
  the engine, by engine username. A disabled platform admin is not in them.
- On Trino, three baseline policies: `egret-user-impersonate-self`, `egret-user-execute-query` and `egret-query-timeout`.
- On a Trino engine that impersonates with a delegator account, also `egret-delegator-impersonate`. and
  `egret-delegator-history-snapshot` (see [The delegator's snapshot read](#the-delegators-snapshot-read)).
- On a StarRocks engine in impersonation mode, also `egret-delegator-impersonate`, on the resource `user`. It lets the delegator `egret_delegator` run `EXECUTE AS` for every user except `root`, `egret_delegator` and `egret_query_log`.

Egret derives this set from the engines bound to the profile and the active platform admins, and brings the stored
policies in line with it. It adds a missing policy, updates one in place (the policy id stays the same), and deletes one
that is no longer wanted. This happens when an engine is applied, unbound or deleted, at every recompile of the profile,
and when platform-admin membership changes: granting or removing `platform_admin` (to a user or to a group), adding or
removing a member of a group that holds it, deleting a user, disabling or enabling a platform admin, and `egret init`.
Each change happens in one database transaction, and the policy version goes up only when a policy changed. The same
pass runs at every start, one transaction per profile; a failure is logged and does not stop the start. A start that
finds nothing to change leaves the policy version where it was.

So a policy that is no longer wanted goes away:

- `egret-delegator-impersonate` goes when the engine moves from impersonation to JWT (on StarRocks too);
- `egret-delegator-history-snapshot` goes with it, when a Trino engine moves from impersonation to JWT;
- all of these policies go when the profile's last delegating engine is unbound or deleted;
- the `egret-admin` policies go when there is no active platform admin.

The `all - <resources>` defaults that `POST /api/control-plane/policies/services/{service}/seed-defaults` writes are not
part of this set: Egret never changes or deletes them.

#### The delegator's snapshot read

Sheets opens a tab on an Iceberg table at one snapshot, so every page, count and summary the viewer sees comes from the
same data. It reads the current snapshot id as the engine's service account, the delegator, and then runs every data query
as the viewer, with `FOR VERSION AS OF <snapshot id>`. The viewer needs no grant on the table's `$history` metadata
table, and the delegator reads no row data.

`egret-delegator-history-snapshot` is the policy that lets the delegator do this:

| Field | Value |
|---|---|
| User | `egret_delegator` only; no group, no role |
| Resource | catalog `*`, schema `*`, table `*$history` |
| Columns | `snapshot_id`, `is_current_ancestor`, `made_current_at` |
| Access | `select` and `use` |
| Priority | override (`policyPriority: 1`) |

The three columns are the ones the pin query names: it selects `snapshot_id`, keeps only snapshots that are still
ancestors of the current one (so a rolled-back snapshot is never pinned), and orders by `made_current_at`. Trino checks
every column a query names, so all three are needed, and no other.

It is the only Egret policy at override priority. Ranger decides an override before any normal policy, so the delegator
can read these three columns even where a deny covers `$history`: the deny Egret compiles on `<table>$*` for a masked or
row-filtered table (KI-341), or a deny an admin wrote. Only those columns are opened. The delegator is still refused
every other column of `$history` (`parent_id`), every other metadata table (`$files`, `$snapshots`, `$manifests`,
`$partitions`, `$refs`) and the table's data. With OPA instead of Ranger (see [Trino on OPA](../data-governance/engines-and-policy/trino-on-opa))
Egret's evaluator gives the same answer: the snapshot read is decided before any deny, on the same columns.

Egret writes the policy on a Trino engine that impersonates with a delegator account, next to `egret-delegator-impersonate`.
Other engines get none. On every Trino engine Sheets still reads the snapshot id as the engine's service account first;
on StarRocks a tab always reads the table live.

If the service account's read fails (on a Trino engine without this policy, for example, when the account has no grant
on the catalog), Sheets reads the snapshot id as the viewer. When the viewer is refused too, or the table has no
`$history`, the tab opens without a pin and reads live data. When the engine refuses the viewer's own data query, Egret answers `403` with the code
`source_forbidden` and the object it was refused on; the engine's message is logged only at debug level and never sent
to the browser.

At every start the server also recompiles each profile whose grants or rules name a role, so a policy an older version
wrote without a role holder who had no engine username yet names them now. An unchanged profile writes nothing. This runs
in the background and never delays the start. A failure is retried after 5 seconds, 30 seconds and 2 minutes (four
attempts in all). Each failed attempt logs a warning, *the boot recompile of role-referencing profiles failed; retrying*,
with `attempt`, `attempts` and `retry_in_secs`. After the fourth it logs an error, *the boot recompile of role-referencing
profiles failed on every attempt: the policy profiles whose model names a role were NOT recompiled, …*: those profiles
are recompiled at the next restart or at the next write that recompiles them.

A change reaches an engine at the plugin's next download. Engine tokens already issued to a disabled or deleted user stay
valid until they expire (at most 15 minutes), but a disabled admin's tokens no longer carry all access once the new
policies are downloaded.

### StarRocks users for impersonation

In impersonation mode egret runs each query on StarRocks as the person who started it (`EXECUTE AS`), and StarRocks can only do that for a user that exists. So egret creates the users itself; nobody has to configure a service user by hand.

- **Who gets a user.** On an engine that serves at least one workspace, egret creates `'<username>'@'%'` for each member of each workspace the engine serves, and for each live platform admin. The password is random and nobody knows it, so nobody can log in as that user: it exists only for the delegator to become. A platform admin gets a user on every impersonation engine assigned to a workspace.
- **When a user is dropped.** egret drops a user it created when access ends: the person leaves the workspace, is disabled or deleted, loses `platform_admin`, or the engine is unassigned from every workspace or moved to JWT. Under JWT delegation egret does not use `EXECUTE AS` and keeps no users.
- **What it never touches.** egret drops only users it created, and keeps a record of them. A user it did not create is left as it is. The names `root`, `egret_delegator` and `egret_query_log` are never created, granted or dropped, and a person cannot be given the username `root` (they get `root-2`).
- **When it runs.** Database triggers start a sync on membership, role and user changes (a member added or removed, a group membership change, a role or platform-role grant, a user disabled, enabled or deleted). It also runs on every engine apply, once at server start, and every 10 minutes. A change takes effect within seconds; a failed step is logged and the next run tries again.
- **Native access control.** An engine bound to no policy profile has no Ranger row, so the delegator holds `GRANT IMPERSONATE ON USER '<username>'@'%'` for exactly the users egret manages, and never `ON ALL USERS` (which would let it become `root`). egret adds the per-user grants first and revokes `ON ALL USERS` only after every grant landed. Before it drops a user it revokes that user's grant. An engine bound to a profile runs Ranger, which ignores native grants; there the row above is the control.

#### Handing over a user egret did not create

If a member's name is already held by a StarRocks user egret did not create (for example a test user made by hand), egret leaves it untouched and logs a warning naming it: `starrocks users: a member's name is held by a StarRocks user egret did not create; it is left as it is`. To hand it over, drop it as `root` on the FE. The next sync creates egret's own user of that name.

```sql
DROP USER 'member-sso'@'%';
```

:::warning Known issue: orphan IMPERSONATE grants (KI-358)
On an engine bound to no policy profile, StarRocks keeps the delegator's `IMPERSONATE ON USER 'u'@'%'` after `DROP USER 'u'@'%'`, and refuses to revoke it once `u` no longer exists. egret revokes before its own drops, but it cannot revoke a grant on a name whose user is already gone: one dropped before this release, or by someone other than egret. Anyone who later creates a user of that name can then be impersonated by the delegator. To clean up, as `root`, for each name that `SHOW GRANTS FOR 'egret_delegator'@'%'` lists and `SHOW USERS` does not, create the user temporarily with a random password, revoke, then drop:

```sql
CREATE USER 'u'@'%' IDENTIFIED BY '<a long random password>';
REVOKE IMPERSONATE ON USER 'u'@'%' FROM USER 'egret_delegator'@'%';
DROP USER 'u'@'%';
```

Engines bound to a policy profile are not affected: Ranger does not read the native grant.
:::

### Authentication of the plugin

Every request under `/ranger/service/` is authenticated. `ranger.auth_mode` (`EGRET_RANGER__AUTH_MODE`, Helm
`ranger.authMode`) is `required` by default:

| Caller | Header | May read |
|---|---|---|
| An engine | `Authorization: Basic` with the engine's own credential, username `engine-<engine id>` | The profile its engine is bound to and that profile's tag service. Anything else is `403`. |
| An operator | `Authorization: Bearer <ranger.auth_token>` | Everything. An empty `auth_token` (the default) accepts no bearer. |
| Anyone else | none | Nothing: `401`, with the same body whatever was wrong. |

`ranger.auth_token` (`EGRET_RANGER__AUTH_TOKEN`) is therefore only the operator's token for tooling. It does not lock the
plugins out: each engine presents its own credential, which needs a Ranger plugin 2.8.0 or later.

- **Engines Egret provisions** get their credential on the first apply of an engine bound to a policy profile. On
  Kubernetes it reaches the pods in a Secret; on the Docker provisioner it is written into the containers. You never see
  the password.
- **External engines** get theirs at registration: the register page shows the username, the password and a credential id
  **once**, and no other response carries the password. The Plugin config tab renders the files with the username and the
  placeholder `REPLACE_WITH_THE_ENGINE_PASSWORD`. **Rotate credential** on the engine's Overview tab issues a new one; the
  previous one keeps working until you confirm the new one is installed (**Retire previous credential**).

`ranger.auth_mode = "anonymous"` serves requests without a credential, and lets them read every profile. Use it only on a
throwaway local stack. The credential travels as HTTP Basic, so serve `/ranger` over TLS or keep it inside the cluster.

Checked against an engine's credential:

```bash
curl -s -o ranger-check.json -w '%{http_code} %{content_type}\n' \
  -u 'engine-<engine id>:<password>' \
  'https://egret.example.com/ranger/service/plugins/secure/policies/download/<profile>'
# 200 application/json   (a 200 with text/html is not Egret: route /ranger to Egret's backend)
```

A running plugin that is refused keeps enforcing the policies it holds in memory and retries every poll interval; a plugin
that starts with no cached policies and is refused denies everything.

### Binding an engine to a profile of its type

An engine can be bound only to a policy profile of its own type: a Trino engine to a Trino profile, a StarRocks engine to a StarRocks profile. Egret refuses any other bind. A binding made before that check makes every write to the profile fail with *policy profile … has type trino, but engine … is a starrocks engine; bind a profile of the same type*. Bind the engine to a profile of its type, or create one under **Governance → Engine & policy**.

## The plugin configuration Egret serves

Egret renders the plugin files in one place, so the files it mounts into engines it provisions are the same files it gives
you for an external engine. Fetch them with:

| Engine | Request |
|---|---|
| Any external engine | `GET /api/control-plane/engines/{id}/ranger-plugin-config`: the download URL, the auth mode, the plugin version, warnings and the files |
| Trino policy profile | `GET /api/control-plane/policies/services/{service}/trino-config` (needs `policy:read`): `{files, warnings}`, the files and the warning about an unreachable download URL |

### Trino

`access-control.properties`:

```properties
access-control.name=ranger
ranger.service.name=<policy profile>
ranger.plugin.config.resource=/etc/trino/ranger-trino-security.xml
```

`ranger-trino-security.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
<property><name>ranger.plugin.trino.service.name</name><value>docs-trino-policy</value></property>
<property><name>ranger.plugin.trino.policy.rest.url</name><value>http://egret:8080/ranger</value></property>
<property><name>ranger.plugin.trino.policy.rest.client.username</name><value>engine-0b8f6c1e-…</value></property>
<property><name>ranger.plugin.trino.policy.rest.client.password</name><value>REPLACE_WITH_THE_ENGINE_PASSWORD</value></property>
<property><name>ranger.plugin.trino.policy.source.impl</name><value>org.apache.ranger.admin.client.RangerAdminRESTClient</value></property>
<property><name>ranger.plugin.trino.policy.cache.dir</name><value>/tmp/ranger/docs-trino-policy/policycache</value></property>
<property><name>ranger.plugin.trino.policy.pollIntervalMs</name><value>30000</value></property>
<property><name>ranger.plugin.trino.policy.rest.client.connection.timeoutMs</name><value>120000</value></property>
<property><name>ranger.plugin.trino.policy.rest.client.read.timeoutMs</name><value>30000</value></property>
</configuration>
```

`policy.rest.url` is Egret's base URL as the engine sees it, followed by `/ranger` (the plugin appends
`/service/plugins/...` itself). The username and password lines carry the engine's credential; for an external engine the
password is a placeholder you replace with the one shown at registration. The example above follows what the API returns; on a fresh install it says `http://localhost:8080`, taken from
`catalog.public_url`, which is not reachable from an engine in a cluster. Set `catalog.public_url` first. Both routes then
answer with a warning in `warnings`: *The download URL (http://localhost:8080) is a loopback or unspecified address: no
engine can reach it. …*

### StarRocks

Three files: the line `access_control = ranger` for `fe.conf`, `ranger-starrocks-security.xml` (the same properties as
above with `starrocks` in place of `trino`) and `ranger-starrocks-audit.xml` (audit to Ranger off, because Egret keeps its
own audit log). Place the XML files in the front end's `conf` directory, which is on its class path. Three StarRocks facts
that cost time otherwise:

- `access_control = ranger` must be in `fe.conf` **before** the front end starts. `ADMIN SET FRONTEND CONFIG
  ("access_control"="ranger")` on a running front end reports success and changes nothing, and is not persisted.
- A literal `--` inside an XML comment crashes the front end at boot. The rendered files contain no comments.
- StarRocks' Ranger plugin supports **resource-based policies only**: it downloads no tags. Egret therefore compiles its
  own rules and clearances by classification into resource policies for each column or table that carries the
  classification: masks, row filters, and for a clearance a select deny and NULL masks (on a whole table, one deny on
  the table and a mask per column). A schema change to such a table through egret's Iceberg catalog recompiles the
  profile at once. Hand-written tag policies are not enforced on StarRocks.

### The query log of a StarRocks engine

A provisioned StarRocks engine on egret's patched image records every statement it runs (see [Query log](../control-plane/query-engines/engine-detail.md#query-log)). The pieces, so you know what egret adds to the engine:

- **The audit database.** egret creates `starrocks_audit_db__.starrocks_audit_tbl__` on the engine. The StarRocks AuditLoader plugin, which the image ships at `/opt/egret/auditloader.zip`, writes one row per statement. The table keeps 30 days.
- **The loader user.** The plugin loads as the StarRocks user `egret_query_log`, which holds `INSERT` on that table and nothing else. Its password is a secret egret generates for the engine; egret never rotates it. The name is reserved: no person can be given it, and if a human already holds it the set-up stops and says so. On an engine bound to no policy profile egret grants `INSERT` natively; on a bound engine, which runs `access_control = ranger`, the next rows allow it.
- **The Ranger rows.** Two infrastructure rows on the engine's StarRocks profile: `egret-query-log-loader` allows `egret_query_log` to `insert` into the table, and the `egret-query-log-guard - …` rows (one per resource level under a database) deny every user all access to the audit database. They are egret's own, appear in the profile's policy list, and cannot be created, renamed or edited by hand.
- **The guard denies everyone.** That includes engine admins, whose `egret-admin - …` rows allow everything: a Ranger deny beats an allow. Nobody reads the audit database by SQL on a governed engine; only the loader user may insert. egret reads it itself as `root`, which Ranger does not check, and gates what it shows behind `engine:read` and `engine:audit`. An engine bound to no profile has no Ranger: its users have no privilege on a database they did not create unless someone grants one natively, which egret does not do.
- **No Ranger audit.** The Ranger plugin's own audit stays off (`xasecure.audit.is.enabled=false`). The Query log is the only audit surface.
- **Refused `feConfig` keys.** `plugin_enable` and `plugin_dir` are refused in an engine's `feConfig`, so an override cannot switch the audit plugin off or move its directory.

:::warning Statements can show data
A statement run through `PREPARE` and `EXECUTE` or the MySQL binary protocol is recorded as the FE ran it: with its parameter values inlined and with the mask and row filter expressions of the policies that applied. So the log can show the values a person filtered on and the rules that restricted them. An error can refer to the statement too. That is why the statement and the error need `engine:audit`, which only roles that can update engines hold by default. Grant it sparingly.
:::

**What is redacted.** StarRocks replaces the secrets in `FILES()` and in catalog properties with `***` before it records the event, and it does the same for passwords in `CREATE USER … IDENTIFIED BY`, `ALTER USER … IDENTIFIED BY`, `SET PASSWORD` and `INSTALL PLUGIN` (measured on `4.1.7-egret.4`). egret redacts a second time before text leaves the server, in the statement and the error:

- the engine's `root` password and the loader password, wherever either appears, become `***`;
- the value of `IDENTIFIED BY '…'`, and of a quoted property pair whose key contains `password`, `passwd`, `secret`, `access_key` or `secret_key`, becomes `'***'`.

Nothing else is redacted. A literal in a `WHERE` clause or in an `INSERT` is shown as it was sent.

**Errors are codes.** The audit row stores only an error code, so the Query log shows `INTERNAL_ERR` or `ANALYSIS_ERR`, not the engine's message. A Ranger deny shows as `INTERNAL_ERR`.

**Known limit: the row count is readable.** The guard denies reading the statement and other columns, `insert`, `drop` and the rest. StarRocks checks `SELECT` per column, and `SELECT count(*) FROM starrocks_audit_db__.starrocks_audit_tbl__` references none, so it is not blocked: anyone who can connect to the engine can learn how many statements the log holds, but not their contents. This is a StarRocks and Ranger property; closing it is a follow-up.

### Verify the plugin is polling

On the engine, the plugin logs each poll (StarRocks: `fe.log`, `RangerAdminRESTClient.getServicePoliciesIfUpdated`).
Egret records the last download of every plugin, and **Governance → Engine & policy** shows the result for engines Egret
provisions. For an external engine it says that Egret does not judge it, because Egret does not run it and cannot tell
whether it should be polling. A 404 from the download route means no profile with that name exists yet. A `getRolesIfUpdated ... 404` warning from StarRocks is expected: Egret does not
implement Ranger's role download, and the plugin ignores it.

## Further reading

- [Data governance: engines and policy](../data-governance/engines-and-policy)
- [Trino on OPA](../data-governance/engines-and-policy/trino-on-opa.md): let Egret answer Trino's OPA plugin instead of the Ranger plugin
- [Storage and catalog setup](./storage-and-catalog)
- [Kubernetes](./kubernetes)
