---
sidebar_position: 6
---

# Kubernetes (Helm chart)

The repository ships a Helm chart in `deploy/helm/egret` that deploys the whole stack into a Kubernetes cluster. It also
lets Egret provision query engines, run workflow script tasks and start Data Apps pods inside that cluster.

To try engine provisioning and Data Apps without a cluster, use the [demo stack](../get-started/run-the-demo-stack): it runs
Trino engines as Docker containers and Data Apps as processes in the Egret container. Both are demo-only substitutes with no
isolation; script and container workflow tasks still need Kubernetes.

:::warning Development chart, and not run for these docs
The chart's own README is explicit: it is **dev only, not for production**. It bundles PostgreSQL and RustFS, ships a
default local administrator password, and exposes the frontend on a NodePort. The author of this page had no Kubernetes
cluster, so nothing here was deployed. What was verified: `helm lint` passes, and `helm template` renders the object lists
and the refusals described below. Treat the rest as documentation of the chart's source, and test it on your cluster.
:::

## What the chart deploys

With default values `helm template` renders these objects:

| Object | Purpose |
|---|---|
| `Deployment/egret` | The Egret server. Probes: startup `GET /healthz`, readiness `GET /readyz`, liveness `GET /healthz`. Requests 500m CPU and 1 GiB, limits 2 CPU and 4 GiB. `terminationGracePeriodSeconds` is 65, which must stay above the server's 55 second drain. |
| `Service/egret` | Port 8080 (8083 for Data Apps when `apps.origin` is set, and the port named `opa` while `opa.enabled` and `ranger.enabled` are both on; `opa.enabled` is on by default, `ranger.enabled` is not). |
| `Deployment/egret-frontend`, `Service/egret-frontend` | The built web app behind nginx, as a NodePort Service (30080). |
| `Deployment/egret-renderer`, `Service/egret-renderer` | The screenshot service used by reports. |
| `Job/egret-init` | A post-install and post-upgrade hook that runs `egret init`, creating the administrator and the `default` workspace. It is idempotent. |
| `Secret/egret-secrets` | `master-key`, `secret-key`, `catalog-auth-token`, storage credentials, the bundled PostgreSQL password (`postgres-password`), the admin password and the OIDC client secret. The three keys and the database password are generated at install and **reused on upgrade** (looked up from the existing Secret). |
| `NetworkPolicy/egret-postgres-ingress`, `egret-rustfs-ingress`, `egret-valkey-ingress` | Who may connect to the bundled database and stores. See [Network policy of the bundled database and stores](#bundled-network-policy). |
| `ConfigMap/egret-env` | Every `EGRET_*` setting that is not a secret. |
| `ServiceAccount`, `Role` and `RoleBinding` `egret-engine-provisioner` | Lets Egret manage workloads in the engine namespace. |
| `NetworkPolicy/egret-engine-isolation` | In the engine namespace: only that namespace's own pods, Egret's pods and the StarRocks operator (front end ports 8030 and 9030) may connect to the engines (since platform #828). See [Engine network policy](#engine-network-policy). |
| `NetworkPolicy/egret-ingress` | In the release namespace, selecting Egret's backend pods (`app: egret`): 8080 open to every peer, 8083 open when `apps.origin` is set, and the OPA port, when `opa.enabled` and `ranger.enabled` are both true, only from `engineNamespace` and `opa.extraFrom`. Rendered when `engineNetworkPolicy.enabled`. See [Engine network policy](#engine-network-policy). |
| `Deployment/postgres`, `PersistentVolumeClaim/postgres-data` (1 GiB), `Service/postgres` | Bundled PostgreSQL 16 (`deps.enabled`). |
| `Deployment/rustfs`, `PersistentVolumeClaim/rustfs-data`, `Service/rustfs`, `Job/egret-rustfs-bucket` | Bundled RustFS and a job that creates the bucket. |
| `Pod/mailpit`, `Service/mailpit` | A mail catcher so you can read report emails. Never for real use. |

Optional objects appear with these values:

| When | Extra objects |
|---|---|
| `oidc.enabled=true` and `oidc.devRealm=true` | `Deployment/keycloak`, `Service/keycloak`, `ConfigMap/keycloak-realm` (the realm file). |
| `ingress.enabled=true` | `Ingress/egret` (routes `/auth`, `/data-api`, `/oauth`, `/ranger`, `/.well-known/*` and `/`) and `Ingress/egret-catalog`. `/ranger` (the policy API) is routed to Egret's backend so that engines outside the cluster can reach it. |
| `sharedStore.enabled=true` | `Deployment/valkey` and `Service/valkey`. |
| `workflow.containerRunner=kubernetes` | `Namespace/egret-tasks` (Pod Security `restricted`), `Role` and `RoleBinding` `egret-task-runner`, `NetworkPolicy/egret-task-isolation`. |
| `apps.pod.launcher=kubernetes` | `Namespace/egret-apps` and `NetworkPolicy/egret-app-pod-isolation`. With `apps.origin` and `ingress.enabled` also set, `Ingress/egret-apps`. |
| `postgresql.enabled=false` | No `Deployment/postgres`, `PersistentVolumeClaim/postgres-data` or `Service/postgres`; requires `externalDatabase.*`. |
| `rustfs.enabled=false` | No `Deployment/rustfs`, `PersistentVolumeClaim/rustfs-data`, `Service/rustfs` or bucket Job; requires `externalS3.*`. |
| `deps.enabled=false` | None of the bundled objects (PostgreSQL, RustFS, Mailpit), so it needs the `externalDatabase.*` and `externalS3.*` values too: **on its own it now fails at render** (it used to render a config pointing at services that did not exist). Set `postgresql.enabled=false` with `externalDatabase.host` and `externalDatabase.existingSecret`, and `rustfs.enabled=false` with `externalS3.endpoint`, `bucket` and `existingSecret`. |

## Install on a local kind cluster

Prerequisites: Docker, `kind`, `kubectl`, `helm`, and `just`. The recipes build the images and load them into a kind
cluster named `egret`:

```bash
just k8s-up          # kind cluster "egret" with the NodePort mapped, plus the engine namespace
just deploy-kind     # builds egret-backend, -frontend, -renderer and -apps images, loads them, helm upgrade --install
```

`just deploy-kind` runs `helm upgrade --install egret deploy/helm/egret -n egret-system --create-namespace --wait --timeout
10m` and then restarts the pods, because a rebuilt `:dev` image with an unchanged tag is otherwise ignored. The web app is
at [http://localhost:30080](http://localhost:30080); sign in as `admin@egret.local` with the password from `values.yaml` (`admin.password`).

For single sign-on and an ingress, `just deploy-kind-oidc` adds `--set oidc.enabled=true --set oidc.devRealm=true --set
ingress.enabled=true` (`just deploy-kind-governance` sets the same two OIDC values). It
needs the ingress controller and the DNS rewrite recipes (`just ingress-install`, `just coredns-rewrite`) first.

Tear down with `just kind-undeploy` (the release only) or `just k8s-down` (the cluster).

### On your own cluster

Build and push the images, then install with your own values:

```bash
helm upgrade --install egret deploy/helm/egret -n egret-system --create-namespace \
  --set backend.image.repository=registry.example.com/egret-backend --set backend.image.tag=1.0.0 \
  --set frontend.image.repository=registry.example.com/egret-frontend --set frontend.image.tag=1.0.0 \
  --set renderer.image.repository=registry.example.com/egret-renderer --set renderer.image.tag=1.0.0 \
  --set admin.password='a long random password' \
  --set ingress.enabled=true --set ingress.host=egret.example.com \
  --set ingress.tls.enabled=true --set ingress.tls.secretName=egret-tls \
  -f my-values.yaml
```

Images are `egret-backend:dev`, `egret-frontend:dev` and `egret-renderer:dev` by default, built by `just images-build` from
`deploy/docker/backend.Dockerfile`, `frontend/Dockerfile` and `renderer/`. They are published nowhere, so you build and
push them yourself.

## Values

The complete file is `deploy/helm/egret/values.yaml`. These are the values to know:

### Backend and images

| Value | Default | Meaning |
|---|---|---|
| `backend.image.repository`, `.tag`, `.pullPolicy` | `egret-backend`, `dev`, `IfNotPresent` | The server image. `frontend.image` and `renderer.image` are the same shape. |
| `backend.replicas` | `1` | Server replicas. Above 1 the chart **fails to render** unless `sharedStore.enabled` or `sharedStore.url` is set. |
| `backend.stopBeforeUpgrade` | `false` | `true` makes the backend Deployment `Recreate`: every old pod stops before a new one starts, and the API is down in between. With Helm 4 add `--server-side=false` to the upgrade that turns it on, or the API server refuses it (`rollingUpdate ... Forbidden`). |
| `backend.resources` | requests 500m / 1Gi, limits 2000m / 4Gi | Container resources. |
| `backend.terminationGracePeriodSeconds` | `65` | Keep above the 55 s drain. |
| `frontend.nodePort` | `30080` | NodePort of the web app. |
| `renderer.replicas` | `1` | Renderer replicas. |

### Data API shared store

| Value | Default | Meaning |
|---|---|---|
| `sheets.docSchema` | empty | Format of stored workbooks. Empty: the server's default, `2`. `"1"` holds [the upgrade of workbooks](./upgrade.md#sheets-format-2) back. |
| `sharedStore.enabled` | `false` | Render and use the in-chart Valkey. |
| `sharedStore.url` | empty | Use an existing Redis or Valkey instead (`redis://valkey:6379/1`). Wins over `enabled`. |
| `sharedStore.maxmemory`, `.maxmemoryPolicy` | `256mb`, `allkeys-lru` | Eviction so a full cache sheds keys instead of failing writes. |
| `sharedStore.memoryRequest`, `.memoryLimit` | `128Mi`, `512Mi` | Container memory. |

The chart passes `backend.replicas` to the server as `EGRET_DATA_API__REPLICAS`, and the server **also** refuses to start
with more than one replica and no shared store, so the guard holds outside the chart.

### Ingress and URLs

| Value | Default | Meaning |
|---|---|---|
| `ingress.enabled` | `false` | Create the ingresses. |
| `ingress.host` | `egret.localtest.me` | The external host. It feeds the OIDC issuer and redirect URL, the machine issuer and the notification links. |
| `ingress.className` | `nginx` | Ingress class. |
| `ingress.tls.enabled` | `false` | Use `https` in every derived URL and set `EGRET_SESSION__SECURE=true`. |
| `ingress.tls.secretName` | empty | An existing TLS Secret (for example from cert-manager). Wins over inline `cert` and `key`. |
| `ingress.tls.cert`, `.key` | empty | Inline PEM; the chart creates `egret-ingress-tls`. |

### Identity

| Value | Default | Meaning |
|---|---|---|
| `admin.email`, `admin.password` | `admin@egret.local`, `Admin12345!` | The break-glass administrator `egret init` creates. **Change the password.** |
| `oidc.enabled` | `false` | Turn on SSO against the **bundled Keycloak** (`oidc.realm`, `clientId`, `clientSecret`, `keycloakImage`, `keycloakAdmin`, `keycloakAdminPassword`). The bundled Keycloak runs in development mode with default credentials. Requires `oidc.devRealm=true`. |
| `oidc.devRealm` | `false` | Confirms that you want the bundled Keycloak with the only realm the chart ships, the **development** realm (`files/egret-realm.json`: no TLS requirement, a `*` redirect URI, the password grant, users with published passwords, client secret `egret-secret`). With `oidc.enabled=true` and this left `false`, the chart refuses to render and names those settings. With it on, the install notes print a warning that anyone who reaches the Keycloak can sign in as a platform admin. Never set it on a cluster other people can reach. |

To use your own identity provider, leave `oidc.enabled=false` (so no Keycloak is deployed) and set the `EGRET_OIDC__*`
variables on the Deployment yourself, as in [Authentication setup](./authentication). The chart has no values for an
external issuer.

### Dependencies

| Value | Default | Meaning |
|---|---|---|
| `deps.enabled` | `true` | Deploy PostgreSQL, RustFS and Mailpit in the release. |
| `deps.postgres.image`, `.user`, `.password`, `.db` | `postgres:16`, `egret`, `""`, `egret` | Bundled PostgreSQL. The data volume is a 1 GiB claim. See [Database password](#database-password) for `password`. |
| `deps.postgres.networkPolicy.enabled`, `.extraFrom` | `true`, `[]` | Admit only the backend and the `egret-init` job, plus these NetworkPolicy peers. |
| `deps.rustfs.networkPolicy.enabled`, `.extraFrom` | `true`, `[]` | The same for the object store. |
| `sharedStore.networkPolicy.enabled`, `.extraFrom` | `true`, `[]` | The same for the in-chart Valkey (`sharedStore.enabled` without `sharedStore.url`). |
| `deps.rustfs.image`, `.rootUser`, `.rootPassword`, `.bucket` | `rustfs/rustfs:1.0.1`, `egret`, `egretsecret`, `warehouse` | Bundled object store. |
| `storage.region`, `storage.pathStyle` | `us-east-1`, `true` | Passed to `EGRET_STORAGE__*`. |

### Database password {#database-password}

The bundled PostgreSQL password is kept in `Secret/egret-secrets` and read from there by PostgreSQL and Egret.

- Leave `deps.postgres.password` empty on a fresh install and the chart generates one, kept over upgrades.
- A release that is already running keeps the password it has (`egret` when it was installed with the defaults).
- `helm template`, `helm install --dry-run` and Argo CD render without reading the cluster, so they require
  `deps.postgres.password` and stop with a message without it. For a release installed with the defaults, set `egret`.
- It may hold any characters. The chart keeps a percent-encoded copy in the same Secret (`postgres-password-url`) for the
  connection URL.
- If `egret-secrets` is gone but the database's volume is not, an upgrade keeps the password only of a release whose
  Deployment `postgres` still holds it (one made before the password moved to the Secret). Otherwise it stops until you set
  `deps.postgres.password` to the password the database was created with.

PostgreSQL reads the password only when it creates the database. To change it later:

```bash
kubectl -n egret-system exec deploy/postgres -- psql -U egret -c "ALTER USER egret PASSWORD 'NEW'"
helm upgrade egret deploy/helm/egret -n egret-system --reset-then-reuse-values --set deps.postgres.password=NEW
kubectl -n egret-system rollout restart deploy/egret deploy/postgres
```

### Network policy of the bundled database and stores {#bundled-network-policy}

| Policy | Port | Admitted |
|---|---|---|
| `egret-postgres-ingress` | 5432 | the backend (`app: egret`) and the `egret-init` job of the release |
| `egret-rustfs-ingress` | 9000 | the backend, the `egret-init` and bucket jobs, every pod of `engineNamespace`, and the task namespace when `workflow.containerRunner=kubernetes` |
| `egret-valkey-ingress` | 6379 | the backend |

Each takes more peers in `...networkPolicy.extraFrom` (the object store's extra peers also reach its console on 9001),
for example an engine you run outside `engineNamespace`:

```yaml
deps:
  rustfs:
    networkPolicy:
      extraFrom:
        - namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: trino-prod } }
```

`kubectl exec` and `kubectl port-forward` are not affected, so database dumps work as before. The policies need a network
plugin that enforces NetworkPolicy. Measured on kind 0.33 (Kubernetes 1.37): the admitted pods connected, and other pods
of the release namespace, pods of other namespaces and task pods were refused, except where the table admits them.

### External PostgreSQL and S3

| Value | Default | Meaning |
|---|---|---|
| `postgresql.enabled` | `true` | Deploy the bundled PostgreSQL (when `deps.enabled` is also true). Set `false` to use `externalDatabase`. |
| `externalDatabase.host`, `.port`, `.database`, `.user`, `.sslmode` | `""`, `5432`, `egret`, `egret`, `require` | The external server. |
| `externalDatabase.existingSecret`, `.existingSecretPasswordKey` | `""`, `password` | The Secret (in the release namespace) holding the password, read through `secretKeyRef`. |
| `externalDatabase.existingSecretUrlKey` | `""` | Key holding the whole `postgres://` URL; the host, user and database values are then ignored. Use it when the password needs URL-encoding. |
| `externalDatabase.networkPolicy.cidrs` | `[]` | IPv4 CIDRs of the database, added to the script-task NetworkPolicy's `except` list so task pods cannot reach it. **While empty, task pods can reach the external database.** A DNS-named database (RDS, Cloud SQL) can change IP, so re-check the list after a failover. A database running in-cluster in another namespace is covered with `workflow.tasks.networkPolicy.deniedNamespaces` instead. |
| `rustfs.enabled` | `true` | Deploy the bundled RustFS and its bucket Job. Set `false` to use `externalS3`. |
| `externalS3.endpoint`, `.region`, `.bucket`, `.pathStyle` | `""`, `""` (`storage.region`), `""`, `false` | The external store. The bucket must already exist. |
| `externalS3.existingSecret`, `.accessKeyKey`, `.secretKeyKey` | `""`, `access-key`, `secret-key` | The Secret holding the access and secret keys. |

Credentials of an external dependency are never written into the ConfigMap or the chart's `egret-secrets`. The render fails
with a message naming the missing value when an external dependency is chosen without its required values.

```bash
kubectl -n egret create secret generic egret-pg --from-literal=password='<db password>'
kubectl -n egret create secret generic egret-s3 --from-literal=access-key='<key id>' --from-literal=secret-key='<secret>'

helm upgrade --install egret deploy/helm/egret -n egret \
  --set postgresql.enabled=false \
  --set externalDatabase.host=db.internal.example.com \
  --set externalDatabase.existingSecret=egret-pg \
  --set rustfs.enabled=false \
  --set externalS3.endpoint=https://s3.eu-west-1.amazonaws.com \
  --set externalS3.region=eu-west-1 \
  --set externalS3.bucket=my-warehouse \
  --set externalS3.existingSecret=egret-s3
```

Either dependency can be external on its own. The chart does not create the bucket. The embedded catalog vends credentials
through STS `AssumeRole`, so check that your S3 provider supports it. This was checked by rendering the chart (`helm lint`,
`helm template`) only; it was not installed on a cluster.

### Workflow engine

| Value | Default | Meaning |
|---|---|---|
| `workflow.workerEnabled` | `false` | Run the claim loop. **Without it executions never advance.** |
| `workflow.schedulerEnabled` | `false` | Fire `cron:` triggers. Needs the worker. |
| `workflow.containerRunner` | `none` | `none` or `kubernetes`. `docker` is refused by the chart, because a Docker socket in the server is root on the node. |
| `workflow.pluginConfigurations` | empty | Allowed images, for example `'[{type="io.kestra.plugin.ee.kubernetes.runner.Kubernetes",values={allowed-images=["python:3.13-slim"]}}]'`. Empty allows no image. |
| `workflow.tasks.namespace`, `.helperImage`, `.runAsUser`, `.imagePullSecrets` | `egret-tasks`, `egret-task-helper:dev`, `1000`, `[]` | Where task pods run and how. |
| `workflow.tasks.defaultResources`, `.maxResources` | `{}` | Override the defaults (request 100m / 128Mi, limit 1 / 512Mi; maximum limit 2 / 2Gi, ephemeral storage 10Gi). |
| `workflow.tasks.networkPolicy.podCidr`, `.serviceCidr`, `.apiServerCidrs` | empty (required) | The cluster's pod and service ranges and API server addresses. **The chart fails to render without them** when the runner is `kubernetes`: wrong values silently re-open PostgreSQL to task pods on some network plugins. |
| `workflow.tasks.networkPolicy.deniedCidrs`, `.deniedNamespaces` | `["169.254.169.254/32"]`, `[]` | Addresses and namespaces task pods must not reach. The default blocks the cloud metadata service. |

Running a script task also needs the workspace feature `workflow_containers` (off by default) and an image allowed by
`pluginConfigurations`.

### Ranger, apps, engines

| Value | Default | Meaning |
|---|---|---|
| `ranger.enabled` | `false` | Sets `EGRET_RANGER__ENABLED`. The chart sets `EGRET_RANGER__AUTH_TOKEN` to empty, so stock plugins can download policies. |
| `engineNamespace` | `egret-engines` | Where Egret provisions engines. Normally pre-created by `just k8s-up`; set `createEngineNamespace=true` on a bare cluster. |
| `engineNetworkPolicy.enabled` | `true` | Render `NetworkPolicy/egret-engine-isolation` in `engineNamespace` and `NetworkPolicy/egret-ingress` in the release namespace. |
| `engineNetworkPolicy.egretExtraPorts` | `[]` | Extra TCP ports Egret's own pods may reach on the engines, beyond 8030, 9030, 8080 and 8443. |
| `engineNetworkPolicy.operatorNamespaces` | `[starrocks]` | Namespaces of the StarRocks operator, let in on the front end's 8030 and 9030. |
| `engineNetworkPolicy.ingressFrom` | `[]` | NetworkPolicy peers an engine Ingress forwards from (your ingress controller), let in on 8030 (StarRocks front end) and 8080 and 8443 (Trino). **Required when an engine has an Ingress**, or the Ingress gets no traffic. |
| `engineNetworkPolicy.extraFrom` | `[]` | Other NetworkPolicy peers, let in on every port, for example a metrics scraper. |
| `opa.enabled` | `true` | Always sets `EGRET_GOVERNANCE__OPA__ENABLED` from this value. Only when `ranger.enabled` is also true, the chart also sets `EGRET_GOVERNANCE__OPA__LISTEN=0.0.0.0:<opa.port>`, adds the `opa` port to the Deployment and the `Service/egret`, and renders the OPA rule of the NetworkPolicy. Profiles stay on Ranger until an operator switches them. It needs `ranger.enabled`, which is off by default: with the defaults the chart opens no OPA port, and Egret logs an info line at start (*OPA surface idle: ranger.enabled is off*), not an error. Without it nothing binds the OPA port. Set `opa.enabled=false` to turn OPA off. See [Trino on OPA](../data-governance/engines-and-policy/trino-on-opa.md). |
| `opa.port` | `8082` | The port of Egret's OPA listener, used only when `opa.enabled` and `ranger.enabled` are both true. Egret derives the URL engines use from `catalog.public_url` with this port, so no other value is needed while that URL is Egret's in-cluster address. |
| `opa.extraFrom` | `[]` | NetworkPolicy peers beyond `engineNamespace` that may reach the OPA port (rendered only when `opa.enabled` and `ranger.enabled` are both true), for example the namespace of an external Trino on OPA. |
| `apps.origin`, `apps.egretOrigin` | empty | The Data Apps origin (a sibling subdomain such as `apps.<host>`) and Egret's own origin. Empty turns the apps iframe and its listener off. |
| `apps.pod.launcher` | `none` | `kubernetes` starts one hardened pod per author per workspace in `apps.pod.namespace` (`egret-apps`). Also `image`, `imagePullPolicy`, `resources`, `readyTimeoutSecs`, `idleSecs`, `networkPolicy.enabled` and `run.*`. |

## Engines on Kubernetes

For Egret to provision an engine, its service account needs the rights the chart's `egret-engine-provisioner` Role grants in
`engineNamespace`: deployments and stateful sets, services, config maps, secrets, pods, volume claims, jobs, and the
`StarRocksCluster` resource. StarRocks additionally needs the kube-starrocks operator installed (the manifests are vendored in
`deploy/starrocks-operator/`). Trino is provisioned as plain Deployments with no operator. See [Engines and Ranger
setup](./engines-and-ranger) and [Query engines](../control-plane/query-engines).

### Task runner permissions

With `workflow.containerRunner=kubernetes`, a script task that puts `secret('NAME')` in its `env:` gets the value through a per-task Kubernetes `Secret` that the pod references with `secretKeyRef`, so the value never appears in the pod spec. For that, Egret's service account must be allowed to **`create` Secrets** in the task namespace (`workflow.tasks.namespace`, `egret-tasks` by default). Only `create` is needed: no update, patch or delete, because the `Secret` is owned by the pod and is garbage-collected with it. The chart's `egret-task-runner` Role carries this right; if you manage the RBAC yourself, add it.

### Engine network policy

An engine answers anyone who can reach its ports and has a login: StarRocks also serves an HTTP SQL API on 8030 and Trino
its HTTP port, and only Egret needs either. `NetworkPolicy/egret-engine-isolation` (on by default since platform
#828) therefore admits, into `engineNamespace`:

| From | Ports |
|---|---|
| pods of `engineNamespace` itself (StarRocks front end and compute nodes, Trino coordinator and workers, the StarRocks password Job) | all |
| Egret's pods (`app: egret` in the release namespace) | 8030, 9030, 8080, 8443, plus `engineNetworkPolicy.egretExtraPorts`. Not the StarRocks brpc (8060), front end thrift (9020) or edit-log (9010) ports, which answer without authentication |
| `engineNetworkPolicy.operatorNamespaces` (the StarRocks operator runs SQL and HTTP calls against the front end) | 8030, 9030 |
| `engineNetworkPolicy.ingressFrom` (the ingress controller of an engine Ingress) | 8030, 8080, 8443 |
| `engineNetworkPolicy.extraFrom` | all |

Everything else is refused, including workflow task pods and app pods (they query through Egret) and Egret's other pods
(PostgreSQL, RustFS). Egress is not restricted: engines still reach Egret's policy API, the catalog and object storage.
Measured on kind 0.29 with a listener on 8030, 9030, 8080 and 9010: before the policy every client connected to every port;
after it, a task pod and a non-Egret pod of the release namespace were refused on all four, the operator's namespace got
8030 and 9030 only, and an `ingressFrom` peer got 8030 and 8080 only.

`NetworkPolicy/egret-ingress` protects Egret's own pods the other way round. It selects the backend pods (`app: egret`) and admits 8080 from every peer (the frontend, ingresses, app and task pods and the kubelet use it), 8083 when `apps.origin` is set, and, when `opa.enabled` and `ranger.enabled` are both true, the OPA port, 8082 by default, **only** from `engineNamespace` and `opa.extraFrom`. The OPA surface reads a request body before it can authenticate it, so a pod that could reach that port could hold stalled requests and exhaust the budget engines need. The policy renders whenever `engineNetworkPolicy.enabled` is set, with or without `opa.enabled`. This describes what the chart renders; it has not been run on a live cluster.

An external engine on OPA lives outside `engineNamespace`: add its namespace to `opa.extraFrom`, for example `- namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: trino-prod } }`. Any firewall between the engines and Egret must allow the OPA port too. When `catalog.public_url` is not Egret's in-cluster address, set `[governance.opa] engine_url` (see [Trino on OPA](../data-governance/engines-and-policy/trino-on-opa.md#network-exposure)).

The policy needs a network plugin that enforces NetworkPolicy (kind 0.24 and later, Calico, Cilium and most managed
clusters do). An external engine is outside it: put it behind your own firewall.

## Verify

```bash
kubectl get pods -n egret-system
kubectl get job -n egret-system egret-init          # completed once the administrator exists
kubectl logs -n egret-system deploy/egret | head
curl -s http://<host>/readyz                        # {"status":"ok","db":"up"}
```

## Troubleshooting the install

| Symptom | Cause and fix |
|---|---|
| `helm` fails with *backend.replicas is 2, but no shared store is configured* | Set `sharedStore.enabled=true`, or `backend.replicas=1`. |
| `helm` fails with *workflow.tasks.networkPolicy.podCidr and serviceCidr must be set* | Set the cluster's CIDRs; on kind they are `10.244.0.0/16` and `10.96.0.0/12`. |
| `helm` fails with *workflow.containerRunner=docker is for local development only* | Use `kubernetes`. |
| The web app is unreachable on `localhost:30080` | kind port mappings apply only when the cluster is created. Recreate the cluster, or `kubectl port-forward -n egret-system svc/egret-frontend 8090:80`. |
| *Invalid email or password* on a fresh install | The `egret-init` job has not finished; `kubectl get job -n egret-system egret-init -w`, or `kubectl exec -n egret-system deploy/egret -- egret init`. |
| The backend restarts once on first boot | Expected: it races PostgreSQL becoming ready and reconnects. |

## Further reading

- [Upgrades and migrations](./upgrade)
- [Security hardening checklist](./security-hardening)
