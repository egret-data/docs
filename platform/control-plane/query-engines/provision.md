---
sidebar_position: 2
---

# Provision an engine

**Add engine** starts a Trino or StarRocks cluster, attaches registry catalogs to it and configures it in one step. Egret then monitors its status, binds an enforcement point and the Ranger plugin automatically, and can restart, reconfigure or delete it.

![The New engine form: engine type, name, two catalogs with demo_warehouse primary, and the Worker section with Replicas set to 0](/img/platform/admin/cp-engine-new.png)

You need **engine:create** and **engine:provision**. Without **engine:create** (a data steward, for example) the Engines page lists engines read-only and **Add engine** is not shown.

![The Engines page for a user without engine:create: the engine list and Details, no Add engine button](/img/platform/admin/cp-engines-no-create.png) Egret runs the engine where its provisioner points: on Kubernetes (Deployments and Services in the engine namespace) or, with the Docker provisioner, as containers on the Docker host.

## Create an engine

1. Go to **Control Plane → Infrastructure → Engines** and press **Add engine**.
2. Keep the **Engine type** (**Trino**) or choose **StarRocks**, and type a **Name**: lower-case letters, digits and hyphens.
3. Under **Catalogs**, tick the catalogs to attach and mark exactly one **Primary**. The text says *Attach any number of registry catalogs, and mark one primary. The primary is the warehouse the engine is created against; the rest are attached in the same request, so the engine never comes up half-configured.* Until one is primary the form says *Mark one catalog primary to create the engine.* Only an egret warehouse can be primary; a catalog such as `tpch_bench` says *Can be attached, but not primary*.
4. Under **Configuration**, adjust what you need. Leave a field blank to use the default.
5. Press **Create engine**.

For a StarRocks engine the form has an **Enforcement point** select (since platform #847; fixes KI-336). It lists the StarRocks enforcement points that no engine uses yet. Its default, **Create an enforcement point named after the engine**, makes a new StarRocks enforcement point with the engine's name when Ranger is on; with Ranger off nothing is bound. Without an enforcement point, egret's grants, masks and row filters do not reach the engine, and with Ranger on the engine shows **Not governed**. If an enforcement point with the engine's name already exists and is of another type, or another engine uses it, the create is refused (409).

![The Add engine form for StarRocks with the Enforcement point select open](/img/platform/admin/cp-engine-create-starrocks-profile.png)

The engine page opens with the status **Provisioning**. It turns **Running** when the coordinator answers. Measured on the demo stack: 72 seconds for the first engine on a Docker host that already had the image, and 38 seconds for a restart.

:::tip Single-node engine
For a small engine, open **Worker** and set **Replicas** to `0`: the coordinator then schedules the work itself, and the Overview strip shows *Worker 0*. Left blank, the engine gets one worker: on the demo stack a blank value started one worker container next to the coordinator.
:::

## The Configuration sections (Trino)

The form shows *Cluster-wide, coordinator, and worker Trino config. Leave fields blank to use the chart defaults.* The sections are listed on the left; a number next to a section counts the values you set in it.

| Section | What it configures |
|---|---|
| **Image** | The container **Image** (default `trinodb/trino:483@sha256:…`), **Image pull policy** and **Image pull secrets** (names of Kubernetes docker-registry secrets in the engine namespace). |
| **Server** | `config.properties`, `node.properties`, `log.properties` and the **Event listener** for the whole cluster, plus **Fault-tolerant execution** (retry failed tasks and queries, spooling exchange data to S3). |
| **Coordinator** | **Replicas & resources** (replicas, CPU and memory request and limit), **JVM** (fixed `-Xmx`/`-Xms` or a percent of the memory limit, extra `jvm.config` lines), **Per-node memory**, **Health probes**, **Init & sidecar containers**, **Volume mounts**, **Pod options**, **Coordinator placement** and **Additional exposed ports**. |
| **Worker** | The same as the coordinator, plus **Graceful shutdown** (drain a worker before it stops). **Replicas** is the number of worker pods or containers. |
| **Workload** | **Resource groups** (`resource-groups.json`) and **Session properties** (`session-property-config.json`). |
| **Pod & Containers** | **Service account & environment**, **Security contexts**, **Deployment** (rollout strategy and annotations) and **Environment from sources**. |
| **Autoscaling** | **Off** by default; a HorizontalPodAutoscaler or a KEDA ScaledObject for the workers. |
| **Security & Exposure** | **Password users**, **JWT authentication**, **Per-user delegation** and **Ingress exposure**. |

**Add property** opens a searchable list of known Trino properties with their area and type, for example `query.max-run-time` (*duration*) or `query.max-memory` (*size*); you can also type a custom key. The form validates known keys before you save.

![The Security & Exposure section: JWT authentication, the four per-user delegation modes and Ingress exposure](/img/platform/admin/cp-engine-security.png)

### Security & Exposure

| Setting | Meaning |
|---|---|
| **Password users** | *Each user signs in with a username and the password held in the selected egret secret (hashed server-side).* For clients that cannot use JWT. |
| **JWT authentication** | *Also accept egret-issued JWTs (e.g. from notebooks) as client credentials.* An engine needs JWT before it can be assigned to a workspace. |
| **Per-user delegation** | How queries from SQL Lab, charts and dashboards run as the calling user (below). |
| **Ingress exposure** | *Create a Kubernetes Ingress for the coordinator. TLS terminates at the ingress.* With **Expose via ingress** on you set **Host**, **Ingress class**, **Ingress TLS cert** and **Annotations**. **Host** is required: without it the field says *Enter the host the ingress serves, or turn off Expose via ingress.* and **Create** stays disabled. |

Every provisioned Trino engine authenticates, since platform #842. An engine created or updated with no authentication setting has `{"password":{}}` stored (password authentication with no users) and applied; an existing engine gains it at its next apply. Egret still provisions its own `egret-monitor` account and, in impersonate mode, the `egret_delegator` account. External engines are not affected: Egret does not render their configuration.

The coordinator also refuses authentication over plain HTTP (`http-server.authentication.allow-insecure-over-http=false`). Measured on Trino 483:

| Request to the coordinator | Result |
|---|---|
| Plain HTTP on port 8080, no `X-Forwarded-Proto: https` header | `403`, *Authentication over HTTP is not enabled*, before any identity is read. A client cannot claim to be another user by setting `X-Trino-User`. |
| The same with `X-Forwarded-Proto: https` and no credential | `401`. |
| The same with `X-Forwarded-Proto: https` and a Basic credential | Accepted. |
| The delegator over HTTPS 8443 | Accepted. |
| `GET /v1/info`, no credential | `200`. Health checks keep working. |

Egret's monitor sends `X-Forwarded-Proto: https` with a credential; delegated queries use HTTPS on port 8443. The engine's ingress sends the header too. The header was simulated by hand; it was not measured against a real ingress controller or kube proxy.

A client that dials `http://<engine>:8080` directly with no password, for example `trino --server http://<engine>:8080 --user x`, no longer works. Connect through the engine's ingress, or on HTTPS 8443 on engines that serve it (delegation-capable engines: impersonate mode, and JWT mode with a JWT block), with a password or JWT. An engine with neither an ingress nor port 8443 has no direct client path, only Egret's own. Impersonation does not make plain HTTP safe: the earlier belief that an impersonate engine was safe over plain HTTP because only the delegator could impersonate was measured to be false, and is why the flag is now off.

An engine that was applied before this release still runs the old configuration. See **Re-apply needed** in [the engine list](./index.md#the-engine-list) (the badge) and the [upgrade notes](../../deploy-operate/upgrade.md#trino-engines-authenticate-and-refuse-plain-http-identity).

The delegation modes:

| Mode | What it does |
|---|---|
| **Auto — JWT, else impersonate (recommended)** | The default. Egret uses a per-user JWT when the coordinator can verify it, and otherwise falls back to impersonation. |
| **JWT (per-user)** | Each query carries the caller's own short-lived JWT. No shared credential. OIDC users only. |
| **Impersonate (service user)** | Egret connects as a trusted service account and runs the query as the caller. Works for any signed-in user. |
| **None (open engine)** | Every query runs with the connection's own credential. On an engine bound to an enforcement point every query currently fails with *Principal … cannot become user …* (KI-333). |

On the demo stack the default mode ran queries as the signed-in person in both cases: an SSO user (`member-sso`) and the local `admin@egret.local` account. `SELECT current_user` returned `member-sso` for the SSO user, and the grants, masks and row filters written in Governance applied to each of them (see [Masks and row filters](../../data-governance/data/masks-and-filters.md)).

## StarRocks

A StarRocks engine has its own configuration screen with sections such as **Replicas & resources**, **JVM**, **Per-node memory**, **Health probes**, **Graceful shutdown**, **Resource groups** and **Session properties**, plus a Security section for authentication and delegation. Attaching or detaching a catalog on StarRocks creates or drops it on the FE in place, without rolling the pods. StarRocks engines need the Kubernetes provisioner.

If an earlier StarRocks engine of the same name left its front-end metadata volume behind, **Create** is refused with *A previous StarRocks engine named "\<name\>" left its front-end metadata volume fe-meta-\<name\>-fe-0. A new engine would start with the old engine's users, catalogs and root password. Delete it first: kubectl delete pvc fe-meta-\<name\>-fe-0 -n egret-engines*. Run the command, then create the engine again. (A live engine of that name gets the usual "already exists" refusal.)

```bash
kubectl delete pvc fe-meta-<name>-fe-0 -n egret-engines
```

## What happens next

1. Egret starts the cluster, creates an **enforcement point** with the engine's name (for example `docs-trino`, with the tag service `docs-trino_tag`) and binds it.
2. The attached catalogs are applied to the engine (state **Applied** on the **Catalogs** tab). For an egret warehouse, egret creates a Catalog Client for the engine under the warehouse's `engine` role, which holds `catalog · manage`, so the engine reads and writes every table.
3. Assign the engine to a workspace on its **Workspaces** tab. It then appears in the workspace's SQL Lab as a connection with the engine's name, and in **Workspace settings → Connections** under **Provisioned by egret**.
4. The Governance area lists the engine under **Engine & policy**, and grants on its catalogs reach it.

If the engine fails to start, its page shows *The engine failed to start.* with the reason, and the Governance overview raises an **engine failed** finding.

## Kubernetes and Docker

The Docker provisioner runs the same Trino image with the same configuration files, but some settings have no meaning outside Kubernetes. Egret refuses them instead of ignoring them: creating an engine with an ingress host answers *bad request: engine provisioning failed: not supported by the Docker engine provisioner: ingress*, and nothing is created. The table follows the demo stack guide; the ingress refusal was checked on the demo stack.

| Setting | Kubernetes | Docker |
|---|---|---|
| Replicas, image, `config.properties` and the other property files, JVM, JWT, password users, delegation | Yes | Yes |
| CPU and memory **limits** | Pod limits | Container limits |
| CPU and memory **requests**, health probes, placement | Yes | Accepted, no effect |
| Ingress, autoscaling, ConfigMap and Secret mounts, init and sidecar containers, image pull secrets, additional exposed ports, `shareProcessNamespace` | Yes | Refused with an error that names the setting |
| StarRocks engines | Yes | Refused |
| Pod logs, log follow and the shell (**Logs**, **Exec**) | Yes | Not shown; use `docker logs` (see [Engine detail](./engine-detail.md#kubernetes-only-features)) |

:::note Demo stack
The demo's Docker provisioner only starts images from `trinodb/trino`, with no published ports, no mounts and all capabilities dropped, on the network `egret-demo_default`. Read an engine's log with `docker logs egret-engine-egret-engines-<name>-coordinator`.
:::

## Limits and known issues

- A Trino catalog attach or detach restarts the coordinator, so queries in flight are lost.
- The Ingress section is offered on the Docker provisioner, which refuses any ingress (KI-264).
- egret reuses an existing role named `engine` on the warehouse without checking its grants. If that role was narrowed to **read**, the engine can query but its writes fail at the object store with *access denied*, because the catalog vends read-only storage credentials (see [Storage credentials follow the grant](../catalogs/catalog-detail.md#storage-credentials-follow-the-grant)).

## Further reading

- [Engine detail](./engine-detail.md)
- [Catalogs](../catalogs/index.md)
- [Engines and policy](../../data-governance/engines-and-policy/index.md)
