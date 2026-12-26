---
sidebar_position: 1
---

# dbt Studio

dbt Studio is a web IDE for dbt projects that live in git. You open a project in the browser, edit models, preview and compile them, run `dbt build`, and commit a branch for review. Every command runs **as you**, against real data, and writes only to **your personal schema**.

:::warning Draft: work in progress
dbt Studio is being built in phases. This page documents what is merged on `main` and marks what is not yet available. Screenshots are placeholders until the live check on the demo stack.
:::

![dbt Studio with a project open: file explorer, editor and Results tab](/img/platform/dbt-studio/studio.png)

On a phone (below 640 px) the file explorer stacks above the editor and console, so file names are not truncated; the console tab strip scrolls with an edge cue and the status bar stays on one line.

![dbt Studio at 390 px: the file explorer stacked above the editor and console, with full file names and a scrolling status bar](/img/platform/dbt-studio/studio-390.png)

dbt work has its own app: see [Pipelines app](./dbt-studio/pipelines-app) for the menu and addresses. Moving a project from Airflow + Cosmos? See [Move from Airflow + Cosmos](./dbt-studio/move-from-airflow-cosmos).

## How it works

- A **project** binds a git repository (URL, branch, optional subdirectory, optional credential) to a query engine and a development catalog.
- When you open a project, Egret starts a **session**: a private working environment for you and that project, with a clone of the repository. Your uncommitted files survive when the session is stopped; the session itself stops after it has been idle for a while.
- Each dbt command gets a fresh engine token for **your** identity. Reads follow your own grants; there is no service account in between.
- Writes go to your **personal schema** in the project's development catalog.

## Turn on dbt Studio

dbt Studio needs two things: the workspace feature and the server configuration.

1. A platform admin enables the **dbt Studio** feature for the workspace in **Control Plane → Workspaces → \<workspace\> → Features**. It is off by default. While it is off, every dbt route answers `403 feature_disabled`.
2. The operator sets the `[dbt]` keys below. With the default `launcher = "none"`, projects can be created and edited but no session can start (session routes answer `503` with the code `dbt_not_configured`: dbt Studio is not enabled on this server, so an administrator must configure the session runner).

| Key | Environment variable | Default | What it does |
|---|---|---|---|
| `dbt.launcher` | `EGRET_DBT__LAUNCHER` | `none` | How sessions start: `none` (no sessions), `kubernetes` (production: one hardened pod per session, see [Run on Kubernetes](#run-on-kubernetes)) or `subprocess` (development only, one host process per session, no isolation). |
| `dbt.allow_dev_launcher` | `EGRET_DBT__ALLOW_DEV_LAUNCHER` | `false` | Must be `true` to use `subprocess`; Egret refuses to start otherwise and logs a warning when it is set. Never enable it in production. |
| `dbt.command` | `EGRET_DBT__COMMAND` | empty | `subprocess` only: the command that starts the session server. Required with `subprocess`. |
| `dbt.data_dir` | `EGRET_DBT__DATA_DIR` | `data/dbt` | `subprocess` only: parent directory of the per-user, per-project working copies. |
| `dbt.idle_minutes` | `EGRET_DBT__IDLE_MINUTES` | `60` | A session with no activity for this long is stopped by the idle reaper. The working copy stays. Must be greater than 0. |
| `dbt.removed_user_sweep_minutes` | `EGRET_DBT__REMOVED_USER_SWEEP_MINUTES` | `10` | How often the sweeper takes back the [personal-schema grants](#your-personal-schema) of users who were deleted or deactivated. Rounded to the sweeper's 30-second tick. Must be greater than 0. |
| `dbt.start_timeout_secs` | `EGRET_DBT__START_TIMEOUT_SECS` | `60` | How long a starting session may take to answer. Must be greater than 0. |
| `dbt.policy_wait_secs` | `EGRET_DBT__POLICY_WAIT_SECS` | `90` | How long session start waits for the engine's Ranger plugin to apply your personal-schema grant. The plugin polls about every 30 seconds, so keep this above that. Must be greater than 0. |
| `dbt.engine_token_ttl_s` | `EGRET_DBT__ENGINE_TOKEN_TTL_S` | `3600` | Lifetime of the engine token a dbt command runs with. dbt cannot refresh a token, so a command still running when it expires is stopped. From 1 to 14400 seconds. |
| `dbt.job_executor` | `EGRET_DBT__JOB_EXECUTOR` | `none` | How [job runs](environments-and-jobs.md#run-jobs-on-kubernetes) execute: `none` (runs answer `503` `dbt_not_configured`), `kubernetes` (production: one ephemeral pod per run) or `process` (development only, a host process per run; needs `dbt.allow_dev_launcher = true`; runs dbt `1.10` only, refusing other job versions with `dbt_version_unavailable`). `kubernetes` needs `dbt.pod.image` and `dbt.instance_id`, and does not need `dbt.launcher`. |
| `dbt.preview_enabled` | `EGRET_DBT__PREVIEW_ENABLED` | `false` | Turns [change request Preview](preview.md) on. While `false` the preview route answers `404` and the tab is hidden. |
| `dbt.ci_stale_days` | `EGRET_DBT__CI_STALE_DAYS` | `14` | Days without activity after which an open change request loses its CI schema (1 to 365). |
| `dbt.job_namespace` | `EGRET_DBT__JOB_NAMESPACE` | `egret-dbt-jobs` | `kubernetes` job executor: the namespace of the job pods. Must differ from `dbt.pod.namespace`; `pods/exec` is granted only here. |
| `dbt.job_service_account` | `EGRET_DBT__JOB_SERVICE_ACCOUNT` | `egret-dbt-job` | `kubernetes` job executor: the account job pods run as. Give it no permissions; no token is mounted. |
| `dbt.job_executor_dir` | `EGRET_DBT__JOB_EXECUTOR_DIR` | `data/dbt-jobs` | `process` only: parent directory of the per-run checkouts. |
| `dbt.job_executor_command` | `EGRET_DBT__JOB_EXECUTOR_COMMAND` | `dbt` | `process` only: the program a step runs. |
| `dbt.allow_dev_provisioner` | `EGRET_DBT__ALLOW_DEV_PROVISIONER` | `false` | Development only. Skips the personal-schema grant: the operator must have granted it out of band. Leave off in production. |

With `launcher = "kubernetes"`, the `[dbt.pod]` keys (`EGRET_DBT__POD__<KEY>`) apply too; they are listed in [Configuration keys](../../reference/configuration-keys.md#dbt).

## Run on Kubernetes

Set `dbt.launcher = "kubernetes"` and the session image. Egret then starts **one hardened pod per session** in a dedicated namespace (default `egret-dbt`, Pod Security `restricted`, non-root, read-only root filesystem). The working copy sits on a **PVC per workspace, project and user**.

Each pod has two containers: `dbt` (your commands and macros, uid 1000) and a **git sidecar** `gitd` (its own uid 2000, same group, same PVC). Every git command that talks to the remote (clone, fetch, push, ls-remote) runs in the sidecar, and the git credential exists only there: in the pod profile, code running in the `dbt` container, including macros, has no way to read it (see the limits below). Egret hands the credential straight to the sidecar; the `dbt` container gets only an opaque, short-lived handle.

**The sidecar never runs git on anything the `dbt` container can write.** It works only on a bare **mirror** that it owns, on a volume the `dbt` container mounts read-only. Your working copy is never its working directory and never its `GIT_DIR`, so a `.git/config` you or a macro edit (`core.alternateRefsCommand`, `objects/info/alternates`, proxy, `sslVerify`, credential helpers, `insteadOf`, hooks, submodules) is never read by a git process that holds the credential. The `dbt` container syncs between the mirror and your working copy itself, as its own uid and without the credential: a pull is a `git fetch` from the mirror path, and a push hands the sidecar a `git bundle` that the sidecar copies (no symlinks, regular file only, at most 1 GiB) and checks starts with a `# v2 git bundle` or `# v3 git bundle` header, so a file that is not a bundle (for example a `gitdir:` file pointing at another repository) is refused before git reads it; it then fetches the copy into the mirror and pushes from there. The sidecar pushes only to a branch of the same name on the registered URL and refuses the default branch itself: the default branch is fixed in the grant Egret registers, not taken from the request. The `dbt` server also disables `/proc` reads of its own environment and memory by other processes of its uid. The pod is ready only when both containers are. No new Helm value is needed; the sidecar uses the session image and small fixed resources (50m CPU, 64Mi request), a 2Gi volume for the mirror and a 1280Mi scratch volume that holds the copy of a bundle (1 GiB at most) and its temporary key files.

Limits that remain:

- The separation is a boundary in the pod only. In the local dev launcher `gitd` runs under the same uid as the dbt server, so there it is defence in depth, not isolation.
- The sidecar's git still parses the pack and ref list of a bundle that the `dbt` container wrote. A bug in git's own pack or bundle parser could therefore be reached from the `dbt` container and would run with the sidecar's uid; Egret does not guard against that beyond the header and size checks and keeping git up to date.
- A git server you register can send anything a git server can; the mirror is isolated from your working copy, not from the remote's content.

With the Helm chart, set these values (the chart renders the `EGRET_DBT__*` variables):

```yaml
dbt:
  launcher: kubernetes
  pod:
    image: ""                 # dbt 1.10 image; empty: ghcr.io/egret-data/egret-dbt:<appVersion>
    image_1_11: ""            # optional dbt 1.11 image; empty = 1.11 is not offered
    image_1_12: ""            # optional dbt 1.12 image; empty = 1.12 is not offered
    networkPolicy:
      podCidr: 10.244.0.0/16        # required
      serviceCidr: 10.96.0.0/12     # required
      apiServerCidrs: [10.0.0.1/32] # required with `helm template`; looked up at install
```

| Helm value | Config key | Default | Meaning |
|---|---|---|---|
| `dbt.launcher` | `dbt.launcher` | `none` | `kubernetes` turns it on. Also enable the `dbt` workspace feature. |
| `dbt.pod.namespace` | `dbt.pod.namespace` | `egret-dbt` | Namespace of the pods, PVCs and per-session Secrets. Chart-managed. Use it for this installation's dbt sessions only. |
| `dbt.instanceId` | `dbt.instance_id` | `<release>-<namespace>` | Names this installation on the working-copy PVCs it creates (label `egret.io/dbt-instance`). The orphan clean-up removes only PVCs that carry it. Keep it stable. |
| `dbt.pod.image` | `dbt.pod.image` | chart default | Image for dbt 1.10 (the default project version). Required by the config when you do not use the chart. |
| `dbt.pod.image_1_11` | `dbt.pod.image_1_11` | empty | Image for dbt 1.11. Empty = 1.11 is not offered. Published as `ghcr.io/egret-data/egret-dbt-1.11:<appVersion>`. |
| `dbt.pod.image_1_12` | `dbt.pod.image_1_12` | empty | Image for dbt 1.12. Empty = 1.12 is not offered. Published as `ghcr.io/egret-data/egret-dbt-1.12:<appVersion>`. |
| `dbt.pod.imagePullPolicy` | `dbt.pod.image_pull_policy` | `IfNotPresent` | `Always`, `IfNotPresent` or `Never`. |
| `dbt.pod.imagePullSecret` | `dbt.pod.pull_secret` | none | Existing `dockerconfigjson` Secret in the dbt namespace. |
| `dbt.pod.resources.*` | `dbt.pod.cpu_request`, `mem_request`, `cpu_limit`, `mem_limit` | `250m`, `512Mi`, `2`, `2Gi` | Per session pod. |
| `dbt.pod.storageClass` | `dbt.pod.storage_class` | cluster default | StorageClass of the working-copy PVC. |
| `dbt.pod.pvcSize` | `dbt.pod.pvc_size` | `5Gi` | Size of each working-copy PVC. |
| `dbt.pod.knownHostsConfigMap` | `dbt.pod.known_hosts_configmap` | none | Existing ConfigMap with a `known_hosts` key, mounted for ssh git remotes. Without it ssh remotes are refused; https remotes work. |
| `dbt.pod.idleMinutes`, `removedUserSweepMinutes`, `startTimeoutSecs`, `engineTokenTtlS` | `dbt.idle_minutes`, `removed_user_sweep_minutes`, `start_timeout_secs`, `engine_token_ttl_s` | `60`, `10`, `120`, `3600` | As in the table above. |
| `dbt.pod.tls.mode` | `dbt.pod.tls.mode` | `required` | `required`: Egret and the session pods talk over mutual TLS (see [Encrypted traffic to the pods](#encrypted-traffic-to-the-pods-mtls)). `off`: plain http, as before. |
| `dbt.pod.tls.caSecret` | `dbt.pod.tls.ca_cert_file`, `ca_key_file` | empty | Name of your own Secret with `ca.crt` and `ca.key`. Empty: the chart creates `egret-dbt-ca` itself. |
| `dbt.pod.tls.certTtlHours` | `dbt.pod.tls.cert_ttl_hours` | `72` | Lifetime of a pod certificate, 2 to 720 hours. |
| `dbt.pod.tls.caValidityDays` | none (chart only) | `3650` | Validity of the CA the chart generates. |
| `dbt.pod.tls.prevCa` | `dbt.pod.tls.ca_prev_cert_file` | `false` | Also mount `ca-prev.crt` as a second trusted CA. Used only while you rotate the CA. |

### Network isolation

The chart creates a NetworkPolicy `egret-dbt-pod-isolation` that lets session pods reach only:

- DNS, and the Kubernetes API server (`apiServerCidrs`);
- the engine (Trino) and Egret's own API inside the cluster;
- public addresses on TCP 443 (https git, dbt hub) and 22 (ssh git), plus `extraPorts`.

Ingress to the pods is allowed only from Egret's own pods, on TCP **8080** (session server) and **8081** (git sidecar). If you wrote your own NetworkPolicy for the `egret-dbt` namespace, add port 8081 or sessions never become ready.

| Value | Meaning |
|---|---|
| `networkPolicy.enabled` | `true` by default. Turn it off only on a cluster without NetworkPolicy support. |
| `networkPolicy.podCidr`, `serviceCidr` | **Required.** The cluster's pod and service ranges. They are excluded from the "outside the cluster" rule, so in-cluster traffic is allowed only by the namespace rules. The render fails without them. |
| `networkPolicy.apiServerCidrs` | API server endpoint addresses. Looked up at install; set them for `helm template`. |
| `networkPolicy.deniedCidrs` | Addresses the pods may never reach. Default: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` (private), `100.64.0.0/10` (CGNAT) and `169.254.0.0/16` (link-local, including cloud metadata). A dbt pod runs user code, so the node network and other hosts of your VPC stay unreachable. Narrow the list only on purpose: it also applies to a git server on a private address. |
| `networkPolicy.engineCidrs` | Default empty. CIDRs of engines that run on a private address **outside** the cluster; the pods may reach exactly these on TCP **8443**, nothing else. Engines inside the cluster need nothing here. |
| `networkPolicy.starrocks` | Default `enabled: false`, `port: 9030`, `cidrs: []`. Turn on when dbt uses a StarRocks connection: pods and jobs may reach the FE query port (TCP 9030) in the engine namespace and in the listed private `cidrs`; the engine namespace policy admits them on that port. The CA in the connection's `tls_cert` is passed to the pod inline, so no volume is needed. |
| `networkPolicy.extraPorts` | More TCP ports on public addresses. |

The engine namespace needs an ingress rule that admits pods labelled `app: egret-dbt` on port **8443** (the Trino HTTPS port). The chart adds it for the bundled engines; for an engine you run yourself, add the equivalent rule.

:::warning NetworkPolicy must be enforced
Isolation exists only if the cluster's CNI enforces NetworkPolicy. `kind` with its default CNI does not. Test on a CNI that does before relying on it.
:::

### Encrypted traffic to the pods (mTLS)

By default (`dbt.pod.tls.mode = required`) the traffic between Egret and a session pod is encrypted and both ends prove who they are. Without it, anything that could reach a pod's IP inside the cluster could speak to the session server, and Egret would send commands and the git handle in clear text.

- Egret holds a **CA** (a certificate and its key). For every session it signs a **short-lived certificate** for that pod (valid `certTtlHours`, 72 by default) and uses a client certificate of its own (it lives twice that long and is reissued after one TTL, so it always outlives the pod certificates it was used with), and puts the pod's certificate, its key and the CA certificate in the session Secret `dbt-s-<id>`.
- The session server (port 8080) and the git sidecar (port 8081) accept only TLS 1.3 with a client certificate signed by that CA. Egret accepts only a pod whose certificate is signed by the CA and names that session.
- The pod receives **the CA certificate, never the CA key**. The Secret is mounted read-only at `/etc/egret-tls` with only `tls.crt`, `tls.key` and `ca.crt`, mode `0440`, group 1000 (`fsGroup`).
- Readiness is a command that runs inside the pod (`python -m egret_dbt_server.probe`): the kubelet cannot present Egret's client certificate. The NetworkPolicy does not change.
- Egret refuses to adopt a pod that has no certificate when `required` is on, and it stops a session whose certificate ends within an hour; start it again to get a new one.

With the chart, nothing else is needed: `helm install` creates the Secret `egret-dbt-ca` in the **release namespace** (not in `egret-dbt`) with an Ed25519 CA, and every Egret replica mounts it at `/etc/egret-dbt-ca`. `helm upgrade` keeps the same CA (the chart reads the existing Secret), and `helm uninstall` leaves it in place (`helm.sh/resource-policy: keep`). Outside the chart, set `dbt.pod.tls.mode`, `ca_cert_file` and `ca_key_file` (see the [configuration reference](../../reference/configuration-keys.md#dbt)). The CA certificate must have `basicConstraints CA:TRUE` and `keyUsage keyCertSign`, and its key must be PKCS#8 (`BEGIN PRIVATE KEY`). Egret refuses to start in `required` mode when it cannot read them.

:::warning GitOps: Argo CD and `helm template`
The chart keeps its CA by reading the existing Secret from the cluster (`lookup`). Tools that render the chart without a cluster (`helm template`, which Argo CD uses, and `helm install --dry-run`) cannot see it and render a **new random CA every time**. Applying that replaces the CA, and every running session stops working (its pod only trusts the old one). If you deploy this way, create the Secret yourself (for example with `openssl`, as in the rotation steps below, or from your secret manager) and set `dbt.pod.tls.caSecret` to its name: the chart then renders no CA at all.
:::

Upgrading a chart that did not have mTLS turns it on: running sessions have no certificate, are not adopted, and start again with one the next time they are used.

:::warning Code in the dbt container can read its own pod's key
The pod's own private key sits on a file the `dbt` container (uid 1000) can read, because the session server runs as that uid. A dbt macro or a model's Python can therefore read it. What that gives an attacker is limited to **impersonating that one session's server towards Egret** until the certificate ends (at most `certTtlHours`). It cannot sign certificates, reach other sessions, or talk to the git sidecar's credential. The CA key is never in a pod. For the rest of the pod's exposure, see the limits above.
:::

:::note Service mesh
If a service mesh (Istio, Linkerd) already encrypts and authenticates pod-to-pod traffic in the `egret-dbt` namespace, set `dbt.pod.tls.mode: off`. Two layers of TLS on the same ports only get in each other's way. With `off`, the chart creates no CA and mounts nothing.
:::

#### Rotate the CA

The CA the chart creates is valid for 10 years (`caValidityDays`). Rotate it early if its key may have leaked, or before it expires. A running session keeps the certificate it was given until it stops, so rotate in three steps and never remove the old CA while a session still depends on it. Rotation works on the Secret named by `dbt.pod.tls.caSecret`, or on `egret-dbt-ca` when you left it empty.

1. **Add the new CA as a second trust anchor.** Make a new CA, put its certificate in the Secret as `ca-prev.crt`, set `dbt.pod.tls.prevCa: true` and restart Egret (Egret reads the files at start). The signing CA is still the old one; every Egret replica and every new pod now trusts both.

   ```sh
   openssl genpkey -algorithm ed25519 -out ca-new.key
   openssl req -x509 -new -key ca-new.key -days 3650 -subj "/CN=egret-dbt-ca" \
     -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign" -out ca-new.crt
   kubectl -n <release-namespace> patch secret egret-dbt-ca --type merge \
     -p "{\"data\":{\"ca-prev.crt\":\"$(base64 -w0 ca-new.crt)\"}}"
   helm upgrade <release> ... --reuse-values --set dbt.pod.tls.prevCa=true
   kubectl -n <release-namespace> rollout restart deploy/egret
   ```

   **Wait at least `certTtlHours` (72 hours by default) before step 2**, or stop every session that was started before step 1. A pod started before step 1 trusts only the old CA, so once Egret presents a client certificate from the new CA it refuses it.

2. **Switch signing to the new CA, and keep the old one as the extra anchor.** Put the new certificate and key in `ca.crt` / `ca.key` and the old certificate in `ca-prev.crt`, then restart Egret again. New sessions get certificates from the new CA. Sessions started during step 1 keep working: their pods trust both CAs, and Egret still trusts the old one.

3. **Drop the old CA.** After every session started before step 2 has stopped (again wait at least `certTtlHours`, or stop them), remove `ca-prev.crt`, set `prevCa: false` and restart Egret.

Keep `ca-new.key` out of git and out of shared drives; delete it once it is in the Secret. A session still running from before step 2 fails to connect once the old CA is gone (its certificate is signed by it), and so does one from before step 1 once step 2 is done: stop it and start it again.

### Storage and clean-up

- Stopping or reaping a session deletes the pod and its Secret but **keeps the PVC**, so uncommitted files survive.
- Egret deletes a PVC only when its **project is deleted** (and by the orphan clean-up, see [Deleting a project](#deleting-a-project)). Claims created before this change carry no project label; Egret still recognises them from their annotated volume key and name. A claim it cannot prove it created (not labelled `app=egret-dbt,managed-by=egret`, or whose name is not the hash of its key) is never deleted. To reclaim space for a project that still exists, delete its PVCs yourself.
- The Role `egret-dbt-pod-manager` in the dbt namespace therefore has **`list` and `delete`** on `persistentvolumeclaims` as well as `get` and `create`. Kubernetes cannot limit a verb to labelled objects, so keep the dbt namespace dedicated to dbt sessions (the chart-managed `egret-dbt` is). The RBAC therefore still needs a namespace of its own for dbt: the Role covers every claim in it.
- **Several installations in one dbt namespace:** each PVC an installation creates is labelled `egret.io/dbt-instance=<dbt.instance_id>`, and the orphan clean-up removes only claims that carry **its own** id. Give every installation a different `dbt.instanceId` (the chart default `<release>-<namespace>` already differs when the release or namespace differs; outside the chart the default is `default`, so set it yourself) and one installation, or a database restored from a backup, cannot clean up another's working copies. Egret refuses to start with `launcher = "kubernetes"` and an empty `dbt.instance_id`. A value that is not a valid Kubernetes label value is stored as a hash.
- **Changing `dbt.instance_id`** after PVCs exist leaves the old claims unlabelled for the new id: the orphan clean-up no longer removes them. They are removed only when their project is deleted (or by you).
- **Older claims** created before the label existed are likewise never removed by the orphan clean-up, only by a project delete or by you.
- A claim that is already terminating (waiting on a finalizer) is neither deleted again nor counted again.
- The Egret service account may also be able to manage PVCs in the engine namespace (`egret-engines`). That comes from the older `egret-engine-provisioner` Role, which exists for engine pods; it is not part of the dbt Role. The dbt Role covers only the `egret-dbt` namespace.

### Restarts and replicas

- Each Egret process registers itself and refreshes a heartbeat every 10 seconds. A session and a running command belong to the process that started them. Another process takes them over only when the owner has been silent for **30 seconds**, so a second replica starting up (a rolling update) does not fail the sessions of one that is alive.
- A session whose owner has gone is **reconnected**: Egret finds the pod again and reads the token from the session's own Secret. A pod that is gone, not yet ready or without its Secret is stopped and the session shown as `failed`; open the project to start it again. Your files stay on the PVC.
- A dbt command that was running when its owner went away is **cancelled at the pod** and ends as `error` (or with the outcome the pod reports), so the session is not left `session_busy`. You can also press **Cancel** on an `error` row to stop a command that is still running.
- After a clean shutdown (a rolling update, a scale-down) the process hands its sessions and commands over immediately, so they are picked up at startup of a replica that starts later, or by the next sweep (every 30 seconds) of one that is already running. After a crash or a kill without a clean shutdown, takeover waits for the 30-second silence plus the next sweep: **up to about a minute**. Until then the session routes answer `409 session_not_ready`.
- A session is served by the Egret process that started it. If you run several replicas, send each user's requests to one replica (session affinity), or run **one** replica: a request that reaches another replica answers `409 session_not_ready`.

## Who can do what

| Permission | What it allows | Built-in roles |
|---|---|---|
| `dbt:read` | List and open project definitions | `ws_admin`, `ws_editor` |
| `dbt:develop` | Start and use your own session: edit files, preview, compile, run commands in your personal schema, commit and push a branch. Also lists git credential names for the picker | `ws_admin`, `ws_editor` |
| `dbt:manage` | Create, edit and delete projects, test a connection, attach a git credential | `ws_admin` |
| `dbt:environment:read`, `dbt:job:read`, `dbt:run:read` | See deployment environments, jobs, and runs with their logs (each also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:environment:manage`, `dbt:environment:set_run_as` | Edit deployment environments and change their run-as principal (each also needs `dbt:read`) | `ws_admin` |
| `dbt:job:manage`, `dbt:job:run` | Edit jobs, start or cancel a run (each also needs `dbt:read`) | `ws_admin` |

- Releases, deployments, change requests, CI, reviews, merging and pipelines have their own permissions; the full list is in [Permissions](../../reference/permissions.md#dbt-studio).
- `dbt:read` alone does **not** let you open a session: every `/session/...` route needs `dbt:develop`.
- Another user's session is invisible to you: asking for it answers `404`, not `403`.
- Attaching a git credential also needs `secret:use` in the workspace, or the platform `secret:read` (see below).
- `GET /api/me/workspaces` lists `dbt:read`, `dbt:develop` and `dbt:manage` among the `permissions` you hold in each workspace, like the other page permissions. The web app reads them to show the **dbt** sidebar entry and the project list (`dbt:read`), to open Studio (`dbt:develop`) and to offer creating or binding a project (`dbt:manage`). Studio opens according to your role; a role without them gets `403` from the dbt routes and no sidebar entry.

## Create a project

1. Open **dbt** in the sidebar and press **+ Project**. You need `dbt:manage`.
2. Fill in the name, **Repository URL**, **Default branch**, optional **Subdirectory** (the dbt project root inside the repo), the **Engine**, the **Development catalog** and the **dbt version**. The **Engine** picker offers **Trino** and **StarRocks** connections; connections of any other engine are left out with the note "Only Trino and StarRocks connections can be bound to a dbt project." A Trino connection must be Ranger-managed; a StarRocks connection binds with any profile, and its Studio-session and safe-publish limits show on the form once the project is created (see [StarRocks as the dbt engine](./dbt-studio/starrocks-engine)).
   - **dbt version** defaults to `1.10`. `1.11` and `1.12` are accepted only when the operator configured their image (`dbt.pod.image_1_11`, `dbt.pod.image_1_12`); the value is not trimmed, so `" 1.10"` and other spellings are refused. A stored version whose image is later removed is refused when you start a session, with `409 dbt_version_unavailable` naming the version and the config key.
   - A session always uses the project's dbt version. Job runs use the environment's dbt version (falling back to the project's when it is empty). See [Environments and jobs](./environments-and-jobs.md#environments).
3. Optionally choose a **Git secret**.
4. Press **Create project**. A refusal from the server is shown inline in the form: `400 engine_database_id: dbt supports Trino and StarRocks, not <kind>` for another engine, the `422 personal_schema_unsupported` sentence for a Trino connection without a Ranger profile, and the `422 wap_unsupported_engine` sentence when the engine changes on a project with safe publish on.
5. Open **Settings** of the new project and press **Test connection**. It does a dry-run clone with the credential and checks the engine; the result lists the engine's capabilities (`Studio sessions`, `Write-audit-publish`, `Data diff`, `Preview`). The button is not on the form of a project that does not exist yet.

Until the form is complete, **Create project** stays off and the text beside it says what is missing ("Fill in: Name, Repository URL…").

![The settings form of a dbt project with the Test connection result](/img/platform/dbt-studio/project-form.png)

![The settings form of a StarRocks project, with what the engine cannot do, light](/img/platform/dbt-studio/starrocks-project-form-light.png)
![The settings form of a StarRocks project, with what the engine cannot do, dark](/img/platform/dbt-studio/starrocks-project-form-dark.png)

### Engine and adapter capabilities in the API

Project responses (`GET`, `POST` and `PATCH` on `/api/ws/{workspace}/dbt/projects`) include `engine_kind`: `trino` or `starrocks`, read from the project's bound engine connection. `POST /api/ws/{workspace}/dbt/projects/{id}/test-connection` also returns:

- `adapter_ready`: `true` for Trino and StarRocks projects.
- `capabilities`: `personal_schema` (`true` only on a Trino connection with a Ranger profile, same as `personal_schema_supported`), `write_audit_publish` (`true` on Trino only), and `data_diff` and `preview` (`true` on both engines). These flags describe the adapter's SQL paths and are only usable once `adapter_ready` is `true` for the project.

On a project whose capabilities say `personal_schema: false`, the web app hides **Open Studio** and `/studio` shows the reason; when `write_audit_publish: false`, the Safe publish switch is disabled with the reason under it; when `preview: false`, the Preview tab is hidden; when `data_diff: false`, the data diff panel and the plan's data diff line are hidden. Without `capabilities` the web app fails closed: the Studio is hidden, Safe publish is disabled, preview and data diff are hidden, and the project form makes no claim about the adapter's limits. The web app never falls back to `engine_kind` to guess capabilities, so an old server that sends no `capabilities` gets that closed state.

The field descriptions are in the [dbt REST API reference](../../reference/rest-api/dbt.md).

### StarRocks: run-as grants and large integers

A deployment environment's jobs run as `svc_dbt_<workspace>_<environment>`. On a StarRocks connection that account gets only what an admin grants it under that name, through the same permission model as any user. Grant it **Read**, **Write**, **Create** and **Build** on the environment's target schema: that reaches the tables of that one StarRocks database and no other database, catalog, prefix or suffix of its name, and never carries `grant`, `revoke`, `operate`, `export`, `file`, `plugin` or `impersonate`. **Build** is `drop` and `alter` only; **Manage**, which adds `grant`, is not needed. A scope written with `*` over a named level is refused.

Whether a schema-scoped **Create** grant lets dbt create a missing target schema was not checked on a live StarRocks. Create the target schema as an admin first.

Preview and data diff results from a StarRocks engine return integers as JSON numbers up to 2^53 (9007199254740992) in magnitude and as decimal strings beyond it, for `BIGINT` and `BIGINT UNSIGNED` alike, so a browser or script that reads numbers as doubles never rounds them. Decimals, `LARGEINT` and dates were already text. Trino projects still return large `BIGINT` values as JSON numbers.

### The git credential

A credential is a workspace secret of type `kubernetes.io/basic-auth` (a personal access token) or `kubernetes.io/ssh-auth` (a deploy key). Public repositories need none.

- To attach or change one you need `secret:use` in this workspace as well as `dbt:manage`. `ws_admin` holds `secret:use` by default, so a workspace admin can do it without a platform role. The platform `secret:read` is still accepted instead of `secret:use`, for custom roles that already hold it. Neither lets you read the value. This stops `dbt:manage` alone from pointing any workspace secret at a host you run.
- Only a secret that **belongs to this workspace** can be attached. A platform (global) secret or another workspace's secret is refused as "no such secret in this workspace".
- **Changing the host re-binds.** Moving a credentialed project to a different host, port or transport (for example `https://` to `git@`) needs the same bind right again, because the credential would now be sent to a different place. Changing only the path on the same remote (another repository or `.git` suffix on the same host) needs `dbt:manage` alone. Changing only the ssh user on the same host and port (`git@host` to `deploy@host`) also needs `dbt:manage` alone: the credential still goes to that same host. If the stored URL cannot be read, any change counts as a change of host.
- The audit entry for creating or updating a project records the credential's id and the repository host, never the value.
- A developer sees the credential's **name** in the picker, never its value.
- A credential that a dbt project uses **cannot be deleted** (the secret's **Used by** count includes the project). Change the project's credential or delete the project first.
- **Create and delete from the API.** `POST /api/ws/{workspace}/dbt/git-secrets` with `{name, kind, username, value}` seals a credential (`kind` is `token`, which needs `username`, or `deploy_key`); `DELETE .../git-secrets/{id}` removes one. Both need `dbt:manage` and the same bind right as attaching. The value is write-only: no response, list or audit entry shows it. Delete only touches a git credential of this workspace (anything else is `404`) and is refused with `409 secret_in_use` while a project uses it. Each is audited as `dbt_git_secret:create` or `dbt_git_secret:delete` with the name and kind.
- Use a token or deploy key limited to **one repository**, with the least rights you need (read, plus push to branches if people will push).
- For `ssh` repositories the server needs the host's keys in a `known_hosts` file that the **operator mounts**; Egret does not accept unknown hosts.
- The repository host must not resolve to internal address space (`422 repo_host_blocked`), unless the operator has allow-listed it.

![The project form with the Git secret picker locked, and the message that says which permission is missing](/img/platform/dbt-studio/git-secret-locked.png)

![Saving a credentialed project at a different host is refused, and the message names secret:use](/img/platform/dbt-studio/git-host-change-forbidden.png)

#### Create or delete a credential from the project form

Under the **Git secret** picker, **Add git secret** creates a workspace credential without leaving the form, and **Delete \<name\>** removes the one that is selected. Both need `dbt:manage` and the bind right (`secret:use` in this workspace, or the platform `secret:read`). Without the bind right the buttons are hidden, the picker is locked and the message under it says why; the rest of the form still works.

![The Add git secret dialog](/img/platform/dbt-studio/git-secret-add-light.png)
![The Add git secret dialog, dark](/img/platform/dbt-studio/git-secret-add-dark.png)

- **Name** must be unique among the workspace's secrets, otherwise: "A secret with this name already exists in this workspace."
- **Kind**: **Token (HTTPS)** takes a **Username** and a **Personal access token**; **Deploy key (SSH)** takes a **Private key** and no username.
- The value is **write-only**. It is sealed on the server and never shown again, in the form, the list, the audit log or an API response. The field is emptied as soon as you press **Create**, including after an error, so paste it again to retry.
- The new credential is selected in the picker. It is attached to the project only when you save the project.
- **Delete** asks you to type the credential's name. A credential that a project still uses cannot be deleted ("A project still uses this git secret."); change the project's credential first.

### Changing a project stops running sessions

Changing the **repository URL**, **branch**, **subdirectory**, **credential**, the project's **engine database** or its **development catalog** stops every running session of the project, because each holds a clone of the old repository and the old credential. Sessions restart on next open. Deleting a project also stops its sessions and removes its working copies; see [Deleting a project](#deleting-a-project).

Moving a project to **another engine database**, or changing its **development catalog**, also takes back the developers' personal-schema grants on the **old** engine and catalog, because those sessions and schemas no longer belong to the project. The same rules as [when a project is deleted](#deleting-a-project) apply: only the grant Egret created is removed, and a developer who still has a live session on the same engine and development catalog in another project keeps it. Changing both in one request takes the grants back once, on the old engine and the old catalog. The next session on the new engine or catalog is granted afresh. A revoke that fails does not block the change; the audit entry `dbt_project:update` then carries `grants_revoked` and `grants_failed` (counts).

### Deleting a project

A project with `dbt:manage` is deleted from **Project settings → Delete project**. The box asks you to type the project's name and warns that the delete cannot be undone.

![Delete project confirmation](/img/platform/dbt-studio/delete-project.png)

- **Every user's working copy is deleted with the project**, including uncommitted changes and commits that were not pushed. Push what you want to keep before the project is deleted.
- The sessions are stopped first, then the working copies are removed: the PVCs with `kubernetes`, the directories under `dbt.data_dir` with `subprocess`. Egret removes only what it created for exactly this project; other projects, other workspaces and anything it did not create are left alone.
- **Personal-schema grants are taken back.** Every developer who had a session in the project loses the [personal-schema grant](#your-personal-schema) on the development catalog, unless they still have a live session (`starting`, `provisioning`, `ready` or `stopping`) on the **same engine and development catalog**, in any project and any workspace. The grant belongs to the user, the engine and the catalog, not to a project. Egret only takes back a grant of the exact shape it creates: one explicit allow of `read`, `write`, `create` and `manage` on that schema, for that one user alone, with no exclusions. Deny rules, other users' grants, a grant shared by several people and a hand-written grant with other actions (for example one that also has `browse`) all stay. A grant written by hand with exactly that shape cannot be told apart from Egret's, so it is removed too. The next session start grants it again. A revoke that fails does not block the delete; the audit entry `dbt_project:delete` carries `grants_revoked` and `grants_failed` (counts). Deleting a catalog needs no revoke: its policy is rebuilt as part of the deletion.
- A clean-up that fails (storage unavailable, say) **does not block the delete**. The audit entry `dbt_project:delete` carries `volumes_removed` and `volumes_failed` (counts, no paths), and the orphan clean-up below retries.
- **Orphan clean-up:** about every 10 minutes each Egret replica removes working copies whose project no longer exists (a failed clean-up, a delete made by an older version, a deleted workspace). It never touches the working copy of a project that exists. With `kubernetes` it removes only PVCs labelled with this installation's `dbt.instance_id`, so a PVC of another installation or an older unlabelled one is left alone (see [Storage and clean-up](#storage-and-clean-up)). An explicit project delete removes the project's claims whichever label they carry. Each project cleaned is audited as `dbt_project:volumes_reaped` (actor `system`) with the same counts.

Each session stopped this way is written to the audit log as `dbt_session:stop` with `reason` (`user`, `project_changed` or `project_deleted`), `changed` (which of the fields above changed; empty on delete), `session_id`, `project_id` and the session `state`. A stop you press yourself is audited the same way, with `reason: "user"`, `session_id`, `project_id` and the session `state`; `changed` is absent. Starting a session writes `dbt_session:start` with `reason: "user"` and the `session_id`. Nothing in the entry carries the repository URL or the credential.

### Changing the default branch

Your working copy follows the project's **branch** the next time a session opens:

- If the branch changed, Studio fetches the new one and checks it out. A local branch of that name is reused as it is (it is never reset); otherwise it is created from the remote one. Commits you made on another branch stay on that branch.
- If the branch did not change, nothing moves: a feature branch you created stays checked out.
- If the checkout would **lose your work**, Studio does not switch: tracked files with uncommitted changes (including staged ones and deletions), or untracked files that the new branch also contains, stay exactly as they are. The session still opens as `ready`, on the **old** branch, and reports a `warning` that starts with `default_branch_pending:`. It names up to five of the files (paths relative to the repository, never absolute paths or URLs) and `+N more` for the rest. Studio shows it as a banner with a **Restart session** button.

  ![Session ready with the default-branch-pending banner](/img/platform/dbt-studio/session-default-branch-pending.png)

  Commit or discard those files in **Git changes**, then restart the session: the next open checks the new branch out and the warning is gone. Every open before that repeats the warning. The warning is held by the Egret process serving the session; if another replica takes the session over it is worked out again on the first call, so it comes back while the files are still in the way. After you commit or discard, it stays on the banner until you restart.
- Untracked files that the new branch does **not** contain, and files you commit on another branch, never block the switch. Files that `.gitignore` ignores are not checked: if the new branch tracks a file of the same name, the checkout replaces your ignored copy.
- If the branch **does not exist on the remote** (a first clone or a later fetch), the session goes to `failed` with `422 default_branch_not_found`. Correct the **Default branch** in the project settings and start again; nothing in the working copy is touched.
- Saving a project (create, or edit of the repository URL, **Default branch** or git credential) checks that the branch exists on the remote and answers `422 default_branch_not_found` if it does not. If the remote cannot be reached or the credential cannot be read, the save goes through and the check happens when a session starts.
- Saving a project (create, or an edit of the repository URL, **Default branch**, **Subdirectory** or git credential) also checks that the **Subdirectory** exists on the configured branch and answers `422 subdirectory_not_found` naming the subdirectory and the branch, for example `subdirectory 'nope/dir', branch 'main'`, if it does not. A path that leaves the repository (`../x`) is refused with `400` before any remote check. The save-time check waits at most 20 seconds; if the remote cannot be reached or the credential cannot be read, the save goes through and the check happens when a session starts. The save also goes through when the server is already running four such checks (`subdirectory probe is busy`); the project settings form shows the server's message. A session start still reports a missing subdirectory with `422 subdirectory_not_found`.

  ![The default-branch-not-found screen](/img/platform/dbt-studio/session-default-branch-not-found.png)

- If the project's **Subdirectory** is not in the repository on the checked-out branch, the session also goes to `failed`, with `422 subdirectory_not_found`. Egret clones the repository as soon as the session is ready, so the session turns `failed` within seconds of becoming ready: you do not have to open a file to find out. The session's error names the subdirectory and the branch it looked in, for example `(subdirectory 'models', branch 'main')`; fix the project and start the session again. Users with `dbt:manage` get an **Open project settings** link; others are told to ask someone who has that permission.
- If the session server dies when it starts, or never starts listening, the session goes to `failed` and its error ends with the last lines of the server's stderr (at most 2 KB and 5 lines). Tokens and git credentials are replaced by `***`.

  ![The subdirectory-not-found screen](/img/platform/dbt-studio/session-subdirectory-not-found.png)

- A working copy created before Studio recorded the branch is not switched.

## Environments and jobs

A project can have **deployment environments** and **jobs** that run its dbt commands. A run starts from the job's **Run** action, executes the job's steps in an ephemeral runner as the environment's service principal, and keeps its logs and artifacts. State and defer are described below.

- An **environment** is `staging` or `production`. A project has at most one `production`. Each environment has a target catalog and schema and its own environment variables. Names ending in `_TOKEN`, `_SECRET` or `_PASSWORD` (any case), the names `TOKEN`, `SECRET` and `PASSWORD`, and names starting with `DBT_ENV_SECRET_` are refused: use a workspace secret. A name must be upper-case letters, digits and `_`, start with a letter and be at most 64 characters, and must not be one that changes how the runner, dbt, git, Python or TLS behaves: `PATH`, `HOME`, `SHELL`, `ENV`, `BASH_ENV`, `IFS`, `TMPDIR`, `NODE_OPTIONS`, `REQUESTS_CA_BUNDLE`, `CURL_CA_BUNDLE`, `DBT_PROFILES_DIR`, `DBT_TARGET_PATH`, `DBT_PROJECT_DIR`, `DBT_LOG_PATH`, names starting with `LD_`, `DYLD_`, `PYTHON`, `GIT_`, `SSL_` or `EGRET_`, and names ending in `_PROXY`. A refused name answers `400`. An environment holds at most 50 variables; a value is at most 1024 bytes and cannot contain a line break or a NUL character.
- A **job** belongs to one environment and holds an allow-listed list of steps, a schedule (a five-field cron and an IANA time zone, at least five minutes apart), a timeout, what to do when a run overlaps, and optional defer-to and notification settings. **Validate schedule** shows the next run times before you save.
- **Run as:** each environment runs as one service principal Egret creates for it, `svc_dbt_<workspace>_<environment>`, with no groups. Choosing a different principal needs `dbt:environment:set_run_as` and is audited as its own event. Only principals Egret manages for this workspace can be chosen.
- The **target catalog** is the engine catalog the environment builds models into; the **target schema** is the schema inside it, unless a model sets its own. Both are required. The form keeps **Create** in view when the dialog is taller than the window.
- Deleting an environment that still has jobs is refused with `409 environment_has_jobs`.
- Every create, change and delete is written to the audit log.

![The Environments tab in the Pipelines app, with the sidebar](/img/platform/dbt-studio/environments-soon-badge-light.png)

### Runs

- **Start.** `POST .../jobs/{job}/run` answers `202` with the run. A job has one active run: a second start while one is queued or running creates no run. Overriding the git ref or the steps needs `dbt:job:manage`; with only `dbt:job:run` the request is refused `403`.
- **Run as.** Each step runs with a short-lived token of `svc_dbt_<workspace>_<environment>`, minted for that step and valid at most for the time left of the run. The principal is checked at every run: if it is disabled the run ends `error` with `principal_inactive`. The token is removed from logs.
- **Status.** A run is `queued`, `running`, `success`, `error`, `cancelled` or `timed_out`, and records the `git_sha` it ran. A run longer than the job's timeout is killed (the whole process group) and finishes `timed_out`.
- **Cancel.** `POST .../runs/{run}/cancel` stops a queued run before any pod exists, or kills a running one and removes its pod and secret. A finished run answers `409`.
- **Replicas and restarts.** The process that drives a run refreshes a lease on it every 20 seconds (a lease lasts 60 seconds). A run is settled as `error` ("egret restarted while the run was in progress") and its pod removed only when its lease has run out, so a replica that is alive never loses its runs to another replica. After a crash this takes up to about a minute plus the next sweep.
- **Start and timeout.** Checking out the repository is part of the run's time limit and can be cancelled: a clone that does not finish in time ends the run `timed_out`, and a cancel during the start ends it `cancelled`; the runner is removed either way.
- **Logs.** `GET .../runs/{run}/steps/{step}/logs` returns `{seq, ts, level, message}` as JSON (`Accept: application/json`) or as a server-sent event stream; pass `after=<seq>` to resume. A step's log keeps at most **10,000 lines and 10 MiB**, and a line is cut at 64 KiB; past the limit the log ends with one `log truncated` line and the step carries on. `complete` is `true` only when the page reaches the end of the step's log.
- **Artifacts.** Only `manifest.json`, `run_results.json`, `catalog.json` and `sources.json` are kept, after a successful run, each up to **50 MiB** (a larger file is not kept). A link, a pipe or anything that is not a regular file in the checkout's `target/` directory is never read. The download is served with the content type of its extension and `X-Content-Type-Options: nosniff`. A run of another workspace answers `404`.
- **List.** `GET .../runs` filters by `job`, `environment`, `status` (repeatable), `since` and `until`, with a cursor.
- **Retention.** The newest 30 finished runs of a job are kept, and always the job's newest successful run, however many failed runs follow it.

## State and defer

**State.** Only a run of a **`production`** environment that finishes `success` provides state: its `manifest.json` becomes the **state** of that environment. A staging environment never has state, even if it has successful runs: `GET .../state` on it answers `409 no_deferral_state` and its `state {run_id, at}` is empty (`null`) in the environment DTO. A run that ends `error` or `cancelled` never replaces it, and neither does a manifest that is not a JSON object or is larger than `limits.artifact_bytes`. Retention never deletes the run that holds the state. `GET .../environments/{env}/state` returns it; an environment with no successful run yet answers `409 no_deferral_state`. An environment of another project or workspace is `404`.

**Jobs.** A job with **Defer to** runs `build`, `run`, `test`, `compile` and `snapshot` steps with `--defer --state <dir>`; `seed` and `source freshness` are left alone. If the target has no state the run fails with `no_deferral_state` before any step starts. It never runs without deferring.

**Sessions.** `POST .../session/defer` with `{"environment": "<id>"}` copies that environment's state into your session pod, and every following command that supports it runs with `--defer --state`. The session shows `defer {environment, state_run_id, state_at}` and each command shows `deferred_to` (the environment id). `{"environment": null}` stops deferring. With no state the answer is `409 no_deferral_state`; the state is re-read at the start of each command, so a newer successful run is picked up. Each change is audited as `dbt.session.defer`.

`dbt:develop` is enough to defer. The manifest holds the **compiled SQL** of the production project, so it is copied into the pod of whoever defers: grant `dbt:develop` with that in mind. A manifest above **11 MiB** is refused with `400` (invalid input; no `code`) and nothing is staged.

**Which runner exists.** Job runs need a job executor, set with `dbt.job_executor`. With the default `none`, "Run now" answers `503` (`dbt_not_configured`) and a schedule creates no run. `kubernetes` runs each job run in its own pod in a separate namespace; see [Run jobs on Kubernetes](environments-and-jobs.md#run-jobs-on-kubernetes). `process` runs jobs as host processes for development only and has no isolation; it needs `dbt.allow_dev_launcher = true`.

| Key | Environment variable | Default | What it does |
|---|---|---|---|
| `dbt.job_executor` | `EGRET_DBT__JOB_EXECUTOR` | `none` | `none`, `kubernetes`, or `process` (development only). |
| `dbt.job_namespace` | `EGRET_DBT__JOB_NAMESPACE` | `egret-dbt-jobs` | `kubernetes` only: the namespace job pods run in. Must differ from `dbt.pod.namespace`. |
| `dbt.job_service_account` | `EGRET_DBT__JOB_SERVICE_ACCOUNT` | `egret-dbt-job` | `kubernetes` only: the service account of job pods; it should have no permissions. |
| `dbt.instance_id` | `EGRET_DBT__INSTANCE_ID` | `default` | Names this installation on its job pods (and session volumes), so the clean-up deletes only its own. Required for `kubernetes`; keep it stable. |
| `dbt.job_executor_dir` | `EGRET_DBT__JOB_EXECUTOR_DIR` | `data/dbt-jobs` | `process` only, must not be empty: parent directory of the per-run working directories. |
| `dbt.job_executor_command` | `EGRET_DBT__JOB_EXECUTOR_COMMAND` | `dbt` | `process` only, must not be empty: the program a step runs. |

## Your personal schema

On your first session for a project, Egret grants you a schema named:

```text
dbt_<local part of your email>_<6 hex characters>
```

The local part is lower-cased, other characters become `_`, and the name is cut to 63 characters. The suffix is derived from your user id and is always present, so nobody can be granted a shared schema such as `analytics` by having a matching email.

The grant is `write`, `create` and `manage` on that schema in the project's development catalog:

| Right | Why dbt needs it |
|---|---|
| `write` | Insert and delete rows |
| `create` | Create tables and views |
| `manage` | Drop and rename relations, which dbt does on every rebuild. It also lets you **grant** access to your schema to other people. |

An existing grant is not rebuilt: a later start finds it and does not recompile the engine's policy again. "Existing" means the exact grant Egret makes; a hand-written grant of another shape does not count, and the start creates its own.

Egret audits the grant as `dbt_personal_schema:grant` (with `user_id`, `engine_id`, `catalog` and `schema`) and its removal when a project is deleted as `dbt_personal_schema:revoke` (same fields, actor `system`).

### When a user is deleted or deactivated

A deleted or deactivated user keeps no access through dbt Studio. Within one sweep cycle (`dbt.removed_user_sweep_minutes`, default 10 minutes) Egret stops their running sessions, takes back their personal-schema grant on every engine that serves the development catalog and recompiles the engines' policy. Each removal is audited as `dbt_personal_schema:revoke` with actor `system` and `reason: user_removed` (plus `user_id`, `catalog` and `schema`).

- **Live sessions are stopped first.** If the user still has a session (`starting`, `provisioning`, `ready` or `stopping`), in any project, the sweep stops it at the same cycle and then takes back the grant in the same pass, so a locked or deleted user's session ends within `dbt.removed_user_sweep_minutes` (default 10 minutes) at most, not when the idle reaper gets to it. Each stop is audited as `dbt_session:user_removed_stop` with actor `system`. A stop that fails is counted and retried at the next cycle; until it succeeds the grant stays. The user's own requests are refused with `401` at once; only the stop of the running session waits for the sweep.
- **Only a grant of Egret's own shape is removed**, as described under [Deleting a project](#deleting-a-project): one explicit allow of `read`, `write`, `create` and `manage` on that schema for that one user, with no exclusions. For a deleted user there is no username left to compare, so the schema and that shape identify the grant. Hand-widened grants and other users' grants stay.
- **The schema name is not reused.** The record of the schema stays, only marked as taken back, so no other user is ever given that name.
- **A reactivated user** gets the grant again at their next session start. Until then they have none.
- **A revoke that fails** is retried on the next cycle and logged; nothing else is blocked.

While the Ranger plugin applies the grant, the session reports `provisioning` and session routes answer `409 session_not_ready`. The wait is bounded by `dbt.policy_wait_secs`.

:::note Ranger engines only
Personal schemas are enforced only on engines managed through Ranger. For an engine on OPA, the embedded catalog or iceberg-rest, creating the project is refused with `422 personal_schema_unsupported`.
:::

The personal schema is not a boundary beyond your own grants: if you already have write rights on a shared schema, a dbt model can write there too.

## Preview when the upstream models are not built

Preview reads from your personal schema. A model you have not built there yet cannot be selected from, so Preview stops and says which model is missing instead of showing a database error. It reports one missing model per try, so with several unbuilt upstream models you repeat **Preview** then **Build upstream** until Preview returns `200` and shows the rows:

![Results tab after Preview: the models that are not built in your schema, and the Build upstream button](/img/platform/dbt-studio/build-upstream.png)

**Build upstream** runs `dbt build --select +<model> …` in your personal schema for the listed models and everything above them. The Results tab shows the progress, and when the build succeeds Preview runs again by itself. If the build fails, the tab shows only the exit status ("dbt exited with code 1…"), **Build upstream again**, and points to the Commands tab, where the log has the dbt error:

![The build failed: the reason and the Build upstream again button](/img/platform/dbt-studio/build-upstream-failed.png)

The button needs the `dbt:develop` permission, the same one Preview needs. Without it, the button is disabled and says so.

API: Preview answers `409 upstream_not_built` with `details.missing` and `details.build_select`; `POST /api/ws/{workspace}/dbt/projects/{id}/session/build-upstream` with `{"models": [...]}` (1 to 50 names) starts the build and answers `202` with the invocation.

## The session lifecycle

| State | Meaning |
|---|---|
| `starting` | The session server is coming up |
| `provisioning` | Waiting for the personal-schema grant to take effect |
| `ready` | You can edit and run |
| `stopping` / `stopped` | Being stopped, or stopped (idle, project changed, or you stopped it). Open the project to start again |
| `failed` | The start failed, or the project cannot be opened as configured (`default_branch_not_found`, `subdirectory_not_found`), or the secure connection to the pod failed (`session_tls_failed`); the error is shown. Fix the cause and restart the session |

The **idle reaper** stops a session after `dbt.idle_minutes` without activity. Files you saved stay in the working copy; unsaved editor buffers are kept in your browser's local storage.

## Work in Studio

- **Files and git:** browse and edit files, see M/A/D/? flags, pull, commit, push, create and switch branches, revert, discard. Commits on the project's default branch are refused (`422 protected_branch`); create a branch first.

![Git changes list and side-by-side diff](/img/platform/dbt-studio/git-changes.png)

- **New file or folder:** the name may be a path such as `models/staging/x.sql`; the folders are created with it. `..`, a leading `/`, a backslash and an empty folder name are refused. A rename still takes one name.
- **`target/` and `logs/`** are dbt's output. They are hidden from the file tree; the eye button in **Files** shows them, dimmed, and hides them again.

![target and logs shown, dimmed](/img/platform/dbt-studio/build-dirs-shown-light.png)

### Commit and sync when the push fails

The commit and the push are two steps. If the push fails, the dialog says the changes **are committed** and that the project probably has no git credential, or one that cannot write to the repository. **Open project settings to attach a git credential** goes to [the git credential](#the-git-credential); **Details from git** holds git's own message. **Try push again** pushes without making a second commit. The dialog keeps the number of files it was opened with.

![A failed push, light](/img/platform/dbt-studio/push-failed-light.png)
![A failed push, dark](/img/platform/dbt-studio/push-failed-dark.png)

### A session that failed to start

When the Studio cannot be opened at all, the screen is titled **The Studio could not be opened**, shows the reason, and moves keyboard focus to it so a screen reader announces it. **Try again** (or **Reopen session** after a TLS failure) appears only when trying again can help; it is left out for a permission, not-found, disabled or not-implemented answer, and when dbt is not switched on for the server (`dbt_not_configured`).

The failed screen shows the server's own message in a block of fixed-width text, so a clone error can be read in full, then **Try again**. With no message it says **No reason was reported.**

![A failed session with the server's message](/img/platform/dbt-studio/session-failed-detail-light.png)

### Errors that say the Studio cannot work

Two `503` answers mean the problem is on the server, not in your project ([egret-data/platform#1122](https://github.com/egret-data/platform/issues/1122)):

| Code | What you see | What it means |
|---|---|---|
| `dbt_not_configured` | "dbt Studio is not switched on for this server. An administrator needs to configure the part that runs dbt sessions." No button. | `dbt.launcher` (sessions) or `dbt.job_executor` (job runs) is `none`. Trying again changes nothing; an administrator must [configure it](#turn-on-dbt-studio). |
| `session_tls_failed` | "Could not make a secure connection to the dbt session. Reopen the session; if it still fails, ask an administrator to check the secure connection between Egret and the dbt session." Button **Reopen session**. | Egret could not complete the [mTLS handshake](#encrypted-traffic-to-the-pods-mtls) with the session's pod: the pod's certificate is from another CA or has expired, or the pod does not serve TLS. The session goes to `failed` with an error that starts with `session_tls_failed:` and its pod is stopped. **Reopen session** starts a new pod with a fresh certificate. The message never contains certificate details. A pod that simply stopped answering is not this error (it is `session_not_ready`). |

If **Reopen session** fails again, check that every Egret replica uses the same CA (`dbt.pod.tls`; with the chart, the Secret `egret-dbt-ca`), as in the [CA rotation steps](#rotate-the-ca).

![The Studio could not be opened: the secure-connection message and the Reopen session button](/img/platform/dbt-studio/reopen-session.png)

![The Reopen session screen, dark](/img/platform/dbt-studio/reopen-session-dark.png)

### Preview and compile

**Preview** runs a model or a selection of SQL against the engine **as you** and returns rows. **Compile** returns the SQL dbt would run, without executing it.

| | Preview | Compile |
|---|---|---|
| Route | `POST .../session/preview` | `POST .../session/compile` |
| Input | `sql` (editor text, may be unsaved) or `path` of a model file; optional `selection` and `limit` | `sql` or `path` |
| Result | `columns`, `rows`, `row_count`, `truncated`, `compiled_sql`, `elapsed_ms` | `compiled_sql` |

- `limit` is at most **10000** rows; larger values are refused with `400` (no `code`, only an `error` message such as `limit must be between 1 and 10000`). When more rows exist the response has `truncated: true`.
- Preview reads the upstream relations from your personal schema or the sources the model names. If an upstream model has not been built there yet, the preview answers `409 upstream_not_built` (see [Build the upstream models](#build-the-upstream-models-a-preview-needs)). See [Limits](#limits-and-known-issues).
- Your engine token is removed from everything returned: compiled SQL, rows, errors and logs.
- Preview and compile are **audited** but do **not** appear in the invocation history below.
- A SQL or Jinja error answers `400` with dbt's message in `error` (`invalid input: …`). The 400 carries no `code`: the session server's `preview_failed` and `compile_failed` are not passed on by the API.

#### Build the upstream models a preview needs

When the engine says a table or schema of an upstream model does not exist, the preview answers `409 upstream_not_built` instead of a bare engine message. The body names the models to build:

```json
{
  "code": "upstream_not_built",
  "error": "upstream models are not built in your personal schema: stg_orders. Build them first (Build upstream), or defer the session to an environment",
  "details": { "missing": ["stg_orders"], "build_select": "+stg_orders" }
}
```

The answer names one missing model at a time, because dbt stops at the first relation it cannot read. A model with several unbuilt upstream models therefore takes several rounds: preview, build what `details.missing` names, preview again, and repeat until the preview answers `200`.

`details.missing` lists only the models, seeds and snapshots the previewed file reads, directly or not, that live where the engine named (ephemeral models are never listed). When the missing table is not one of them, for example the previewed model itself, the model cannot be found in the parsed project, or there is no manifest yet, the plain `400` with dbt's message is answered instead (no `code`), never a guess at every upstream model. A preview of a file runs the model only: the tests that `schema.yml` declares for it are not run, so they cannot fail a preview on the model's own table.

`POST .../session/build-upstream` with `{"models": ["stg_orders"]}` (1 to 50 names, each a model name) starts `dbt build --select +stg_orders` in your personal schema and answers `202` with the invocation, which you follow like any other command. When it succeeds, preview again. It needs `dbt:develop`, answers `409 session_busy` while another command runs, and is audited as `dbt.build_upstream`. It builds each model and everything above it, so models that are already built are rebuilt.

![Preview results with rows](/img/platform/dbt-studio/preview.png)

### Run dbt commands

Choose a command in the Commands panel, optionally a **select** expression (`+orders`, `tag:daily`) and flags. Egret builds the command line itself; free text is never passed to a shell.

Allowed commands: `build`, `run`, `test`, `seed`, `snapshot`, `compile`, `parse`, `deps`, `ls`, `docs_generate`, `clean`, `debug`.

Allowed flags:

| Flag | Type | Notes |
|---|---|---|
| `exclude` | text | dbt node selection to leave out |
| `resource_type` | text | for `ls` and selection |
| `full_refresh` | true/false | rebuild incremental models and seeds from scratch |
| `fail_fast` | true/false | stop at the first failure |
| `store_failures` | true/false | keep failing test rows in your personal schema |
| `threads` | whole number, 1 to 16 | parallelism |

An unknown flag, an out-of-range value, or a select expression that looks like a command-line option is refused with `400` (no `code`; the `error` message says which input). **`defer` is not a command option** and answers `400`: defer the whole session with `POST .../session/defer` instead (see [State and defer](#state-and-defer)).

- **One command at a time per session.** Starting a second one while another runs answers `409` (`session_busy`). Wait or cancel the first.
- The result of a finished command lists every node with its status (`success`, `error`, `skipped`, `warn`, `pass`, `fail`), run time, rows affected and message, and a summary with the counts.
- A command runs with an engine token of at most `dbt.engine_token_ttl_s`. If it runs longer, it is stopped and finishes as `error`.
- If the Egret process running a command goes away, the command is cancelled and ends as `error` (see [Restarts and replicas](#restarts-and-replicas)).

### Live logs and resuming

Every invocation streams its log lines as server-sent events from `GET .../session/invocations/{id}/logs`. Each line has a `seq`, a timestamp, a level and the message. The stream ends with an `end` event when the command finishes.

If your browser loses the connection, reconnect with `?after=<last seq>`: the stream resumes with the next line, none lost and none repeated. Logs are stored by Egret, so you can still read them after the command has finished or the session has stopped.

### Cancel

**Cancel** (`POST .../session/invocations/{id}/cancel`) interrupts the whole command: dbt is asked to stop, and killed if it does not stop in a few seconds. The invocation finishes as `cancelled`. Queries already sent to the engine may take a moment to end there.

### Defer to production

:::note
The screenshots come from the Playwright mock with sample data, not a live stack.
:::

**Defer to: none** in the toolbar makes the session's dbt commands read the production environment's latest manifest and add `--defer --state`: models you have not built yourself are read from production instead of failing. Open the menu and choose the project's production environment (shown as **`<name>` (production)**), or **None** to stop.

![The Defer to menu, light](/img/platform/dbt-studio/defer-menu-light.png)
![The Defer to menu, dark](/img/platform/dbt-studio/defer-menu-dark.png)
![Deferring to prod, dark, at 768 px](/img/platform/dbt-studio/defer-on-dark-768.png)

- **Permissions.** Switching needs `dbt:develop`, the same as the rest of Studio, because the session only reads the manifest. Finding the production environment needs `dbt:environment:read`: without it the menu is hidden, unless the session already defers, in which case the button says **Defer to: on** (it cannot look up the environment's name).
- **No state yet.** The button is disabled, with a tooltip, until the production environment has had a successful run, or when the project has no production environment. If the server refuses with `no_deferral_state`, the message says to run a production job first.
- The button's tooltip names the run whose state is used and its time.
- A command that deferred shows **deferred to `<environment>`** next to its status in the Commands tab. With no `dbt:environment:read` it says **deferred to another environment**.

### Invocation history

`GET .../session/invocations` lists your recent commands: command line, git commit, status (`queued`, `running`, `success`, `error`, `cancelled`), start and finish time, and the node counts. Open one for its per-node results. History is per user: you never see another developer's invocations (`404`). An invocation that ended in `error` shows a one-line `error` with the reason when there is one, for example `stopped: the engine token expired`; it is cut at the first line and 300 characters.

![Commands panel with command history](/img/platform/dbt-studio/commands.png)

A command that Egret stopped shows its reason in red under the status, for example when the engine token expired (`dbt.engine_token_ttl_s`). Open the command for its log.

![A command stopped because the engine token expired](/img/platform/dbt-studio/commands-token-expired.png)

### Autocomplete and go to definition

Studio reads the project's `manifest.json` (written by `dbt parse`, `compile` or `build`) and offers suggestions from it. Run a command once if the list is empty.

- Inside `ref('…')`: the models, seeds and snapshots of the project.
- Inside `source('…', '…')`: the source names, then the tables of that source.
- Macros: the macros of the project and of the installed packages.
- Columns: the columns of the nodes the current file uses, with their data type and description when the project documents them.

![Suggestions for a model name inside ref()](/img/platform/dbt-studio/autocomplete-ref.png)

![Suggestions for the tables of a source](/img/platform/dbt-studio/autocomplete-source.png)

![Suggestions for macros](/img/platform/dbt-studio/autocomplete-macro.png)

![Suggestions for the columns of the models a file uses](/img/platform/dbt-studio/autocomplete-columns.png)

Put the cursor on a `ref`, `source` or macro and press **F12**, or **Ctrl/Cmd+click** it, to open the file that defines it. A node that has no file in the repository (for example a source with no model file) shows a notice instead.

![The notice shown when a node has no file to open](/img/platform/dbt-studio/go-to-definition.png)

### Preview of CSV and Markdown files

- A `.csv` file (a seed) opens as a table: the header and the **first 200 rows**, up to **100 columns**. Studio says when rows or columns were left out. It reads only what the first screen needs, so a large seed opens fast.
- A `.md` file opens as a rendered preview. Raw HTML is shown as text and never run, and a link works only if it is `http`, `https`, `mailto` or an in-page anchor; any other link is shown as plain text.

![A seed shown as a table](/img/platform/dbt-studio/csv-preview.png)

![A Markdown file rendered as a preview](/img/platform/dbt-studio/markdown-preview.png)

### Lint, Format and Fix

Three buttons in the toolbar work on the open `.sql` file, **including unsaved edits**. They run on the session pod with `sqlfluff` and `sqlfmt`, they need a ready session (`dbt:develop`), and they never write to your files: the result comes back to the editor.

| Button | What it does |
|---|---|
| **Lint** | Checks the file against the style rules and fills the **Problems** tab; each problem is also underlined in the editor |
| **Fix** | Applies the automatic fixes and puts the result in the editor. Run Lint again to see what is left |
| **Format** | Formats the file with `sqlfmt`. **Shift+Alt+F** does the same |

Fix and Format change the editor text like a typing action: **Ctrl/Cmd+Z** undoes them. The tick box **Lint on save** runs Lint after each save of a `.sql` file. It is off by default and is remembered per user in your browser.

![The Format button and the editor](/img/platform/dbt-studio/format.png)

The **Problems** tab lists each problem with its rule (for example `CP01`), a message and `line:column`. Click a row to jump to that place. When you keep typing, the underlines and the list are cleared so they never point at the wrong line.

![The Problems tab with three style problems](/img/platform/dbt-studio/lint-problems.png)

**Rules and configuration**

- A **`.sqlfluff`** file in your project overrides Egret's defaults (dialect `trino`). The same holds for a `[tool.sqlfmt]` section in `pyproject.toml`.
- The templater is always `jinja`, not `dbt`: Lint works without an engine token and does not compile the project. `ref`, `source`, `config`, `var` and `is_incremental` are understood; a project macro is not expanded, so a rule that depends on a macro's output may not fire.
- A `.sqlfluff` that is not valid ini (no `[section]` header, a duplicate section or key, a line without `=`, not UTF-8 text, over 1 MiB) is refused up front as `400 lint_failed` with one line such as `invalid .sqlfluff: duplicate option dialect in [sqlfluff] (line 3)`. The check follows how sqlfluff reads the file: `=` is the only delimiter (`dialect: trino` is refused), keys keep their case (`Dialect` and `dialect` are two keys), `%` is plain text, and a UTF-8 byte-order mark is accepted. An unknown dialect is reported as `invalid .sqlfluff: unknown dialect`. Format is not affected: it reads `pyproject.toml`.
- The tool versions are pinned in the session image: `sqlfluff==4.6.0` and `sqlfmt==0.32.0`.

**Limits**

| Limit | Value |
|---|---|
| Size of the SQL | **1 MiB**; more answers `413 file_too_large` |
| Time per run | **30 s**, set by `EGRET_DBT_LINT_TIMEOUT` on the session image; a run over it is stopped and answers `400 lint_failed` |
| Runs at once | **2** per session, Lint, Fix and Format together |
| Wait for a free slot | **5 s**, set by `EGRET_DBT_LINT_WAIT`; then `409 session_busy` |

Both variables are read by the session server in the dbt image.

**Errors**

| Code | Meaning | What to do |
|---|---|---|
| `400 lint_failed` | The tool could not lint the file: broken Jinja, an unknown dialect in your `.sqlfluff`, a timeout. The message is one line from the tool, without paths | Fix the file or the config |
| `400 format_failed` | `sqlfmt` could not format the file (for example an unterminated `{{`) | Fix the file |
| `409 secret_in_use` | Deleting a git credential that a project still uses | Change the project's credential or delete the project first |
| `409 secret_name_taken` | A secret with this name exists in the workspace | Pick another name |
| `409 session_busy` | Two lint or format runs are already in progress | Wait a moment and try again |
| `409 session_not_ready` | The session is starting | Wait until the status bar says **Session ready** |
| `503 dbt_not_configured` | The server has `dbt.launcher = none` (sessions) or `dbt.job_executor = none` (job runs), so there is nothing to run the tools or the job | Ask the operator to set a launcher or a job executor |

Routes: `POST .../session/lint` (`path`, optional `sql`, optional `fix`) and `POST .../session/format` (`path`, optional `sql`). Without `sql` the saved file is read. Only `.sql` files are accepted. Both are **audited** as `dbt.lint` and `dbt.format` with the path and the size of the SQL, never the SQL itself. They do not appear in the invocation history.

### Lineage

After a successful `parse`, `compile` or `build`, the lineage view shows the project's models, sources, seeds and snapshots as a graph (`GET .../session/lineage?select=...`): each node has its type, file and materialization; each edge points from an upstream node to the node that uses it. Narrow the graph with a `select` expression such as `2+orders+2` (two levels up and down). Click a node to open its file. Run `dbt parse` first if the graph is empty (`404 manifest_not_found`).

![Lineage graph of the selected model](/img/platform/dbt-studio/lineage.png)

## Errors

| Status and code | Meaning | What to do |
|---|---|---|
| `403 feature_disabled` | The dbt feature is off for this workspace | Ask a platform admin to enable it |
| `403` | Missing `dbt:read`, `dbt:develop`, `dbt:manage`, or `secret:use` (or the platform `secret:read`) when attaching a credential or moving a credentialed project to another host. Without the bind right the body carries `code`: `git_secret_bind_forbidden` (attaching) or `git_host_change_requires_bind` (host, port or transport change). The message stays `forbidden` | Ask a workspace admin for the role |
| `404` | The project does not exist, or the session belongs to someone else | |
| `409 session_busy` | Another dbt command is running in this session | Wait for it or cancel it |
| `409 session_not_ready` | The session is starting, or your schema grant is still being applied | Retry in a few seconds |
| `409 file_changed` | You saved a file that changed on disk since you opened it | Reload the file and merge |
| `400` (no `code`) | A flag, select expression, limit (over 10000), `threads` (outside 1 to 16) or path is not allowed; `defer` is set per session, not per command | Fix the request |
| `409 upstream_not_built` | A preview needs upstream models that are not built in your personal schema; `details.missing` names them | Call `POST .../session/build-upstream` with those names, then preview again |
| `400` with dbt's message and no `code` | dbt or the engine rejected the SQL | Read the message |
| `404 manifest_not_found` | No parsed project yet (lineage) | Run `dbt parse` or `dbt compile` |
| `413 file_too_large` | The file or request body is over the size limit | Edit it outside Studio |
| `422 protected_branch` | You tried to commit on the default branch | Create a branch and commit there |
| `422 personal_schema_unsupported` | The engine is not Ranger-managed | Choose a Ranger engine |
| `422 default_branch_not_found` | The project's default branch is not on the remote (first clone or fetch) | Fix the Default branch in the project; the session is `failed`. See [Changing the default branch](#changing-the-default-branch) |
| `422 subdirectory_not_found` | The project's subdirectory is not in the repository on the configured branch: refused when a project is saved while the remote is reachable, and the session is `failed` as soon as it starts | Fix the subdirectory in the project |
| `422 git_clone_failed` | The first clone failed. The message is one of: `git clone failed: authentication`, `git clone failed: repository not found or not accessible`, `git clone failed: the repository host could not be reached`, or plain `git clone failed`. The session becomes `failed` and its `error` reads `git_clone_failed: <message>`. Git's own output (host, user name) is not shown | Check the credential and the repository URL in the project, then start a new session |
| `422 repo_host_blocked` | The repository host is internal address space | Use a public host or ask the operator to allow-list it |
| `409 environment_has_jobs` | The environment still has jobs | Delete or move its jobs first |
| `400 lint_failed`, `400 format_failed`, `409 session_busy` | Lint, Format or Fix failed or is busy | See [Lint, Format and Fix](#lint-format-and-fix) |

## The Trino list-relations override

Before **every** dbt command (preview, compile and each command run), the session copies one small macro file, `egret_overrides.sql`, into the **first** `macro-paths` directory of your project (`macros` by default). It overrides `trino__list_relations_without_caching` so that dbt can list the relations of your personal schema under Ranger. It is a macro file in your project, not a dbt package, and Egret never edits `dbt_project.yml`.

The first line of the file is a marker, and the file is rewritten from Egret's copy each time:

```
{# egret-managed: runtime override, regenerated before each dbt run; do not edit #}
```

- **Hidden and never committed.** The path is in `.git/info/exclude`, so it does not appear in `git status`, in a commit or in the diff. The Studio file tree and the file API do not list it, and reading or writing its path answers `400 invalid_path`. Only that one file is hidden: an `egret_overrides.sql` in any other place stays visible.
- **Edits are overwritten.** If you change the managed file on disk, the next run replaces it. To customise the macro, define it in your own file (see below).
- **Older sessions.** A copy that earlier builds placed in `dbt_packages/egret_overrides` is removed; dbt never used it.

### Which `macro-paths` forms are read

Egret reads `dbt_project.yml` as YAML and takes the first usable entry.

| `macro-paths` in `dbt_project.yml` | Where the file goes |
|---|---|
| Absent | `macros/` |
| A list, block or flow style, with quotes or comments | The first entry |
| A single string | That path |
| Entries with Jinja (`{{ ... }}`, `{% ... %}`), an absolute path, a `..` segment or a non-string | Those entries are skipped and a warning is logged |
| Nothing usable left, or `dbt_project.yml` is not plain YAML (for example an unquoted `{{ env_var(...) }}`) or unreadable | `macros/`, with a warning |

### When the override is not installed

Egret skips the file and writes a warning to the session log (the run itself still goes ahead) when:

- **Your project defines the macro.** Any `.sql` file under any of your `macro-paths` that contains `macro trino__list_relations_without_caching(` counts; your macro wins. The managed file itself is ignored in this check.
- **`egret_overrides.sql` is yours.** A file of that name in the target directory that does not start with the marker line is treated as your own and is never overwritten. Rename it, or delete it, to get the Egret override.
- **The target is unsafe.** The first macro directory is a symlink or resolves outside the project, or `egret_overrides.sql` is a symlink or a directory.

## Limits and known issues

- Projects bind to **Trino** (Ranger-managed) or **StarRocks** connections. On a StarRocks project, **CI**, **preview** and **data diff** are available; **Studio sessions** and **safe publish** are not supported. See [StarRocks as the dbt engine](./dbt-studio/starrocks-engine).
- Only Ranger-managed engines support personal schemas.
- `dbt show` needs the upstream models built in your personal schema.
- Scheduling is not part of dbt Studio yet.
- One dbt command at a time per session.
- A command longer than `dbt.engine_token_ttl_s` (at most 4 hours) is stopped.
- A deferral state is the `manifest.json` of the newest successful run of a production environment. Manifests above 11 MiB cannot be staged into a session.
- `subprocess` is for development; use `kubernetes` in production.
- When the server cannot be reached (offline, proxy), lists say "Could not reach the server. Check your connection and try again." The projects list and Health add a **Retry** button.
- A model run for which the adapter does not know the row count shows **—**, not `-1`.

## Further reading

- [Roles and permissions](../../workspace-settings/roles-and-permissions.md)
- [Secrets](../../control-plane/secrets.md)
- [Configuration keys](../../reference/configuration-keys.md)
