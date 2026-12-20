---
sidebar_position: 9
---

# Security hardening checklist

What to change before an Egret deployment is reachable by anyone you do not fully trust. The repository's compose file, its
`.env.example` and its Helm chart are development tooling with public default credentials, and this checklist lists what
that means. Each item says how to check it. Tick them in order.

## 1. Secrets and keys

- [ ] **Generate your own `EGRET_SECURITY__SECRET_KEY`.** The value in `.env.example` is public. It encrypts the OIDC state
  cookie and must be base64 of at least 64 bytes.

  ```bash
  head -c 64 /dev/urandom | base64
  ```

- [ ] **Set `EGRET_SECRETS__MASTER_KEY`** to base64 of at least 32 bytes and store it in a secret manager, apart from your
  database backups. It encrypts every stored connection and storage credential (AES-256-GCM). If it is empty, sealing is off
  and saving a connection with a secret fails. A changed key makes existing secrets unreadable, so do not rotate it casually.
  This page does not describe a rotation procedure because the product does not document one.
- [ ] **Set a long random `EGRET_CATALOG__AUTH_TOKEN`** if the catalog is on. The Helm chart generates one and keeps it on
  upgrade.
- [ ] **Do not put secrets in `egret.toml` or in a values file in version control.** Use the environment, populated from
  your secret store.
- [ ] **Replace every dev credential**: PostgreSQL `egret`/`egret`, RustFS `egret`/`egretsecret`, Keycloak `admin`/`admin`
  and the Keycloak client secret `egret-secret`. Give the object-store account access to the Egret bucket only.

## 2. The break-glass administrator

- [ ] **Set the password yourself** with `EGRET_ADMIN_PASSWORD` at `egret init`; `init` does not print a supplied password
  (or let `init` generate one, printed once, and store it in a vault). Never keep the Helm default `Admin12345!` (`admin.password`).
- [ ] **Move day-to-day administration to IdP groups.** Grant `platform_admin` to a group in **Control Plane → Groups**, and
  keep the local account for recovery.
- [ ] **Keep the local sign-in rate limit.** Five failed attempts per five minutes, then a five-minute lockout
  (`rate_limit.login_*`), is what stands in front of password guessing. Only failures count.
- [ ] **Know that local sign-in cannot be switched off.** With SSO on, the local form is only hidden behind **Admin sign-in
  (break-glass)**; the `POST /api/auth/login` route still answers. Restrict who can reach it at the network layer if that
  matters to you.
- [ ] **Watch it.** Every authorization decision and governance change is in **Control Plane → Audit log**; keep `audit.enabled`
  on and set `audit.retention_days` to your policy (default 90; `0` disables pruning).

## 3. TLS

Egret speaks plain HTTP; terminate TLS in front of it.

- [ ] **Serve the app over HTTPS** at an ingress or load balancer, and set `EGRET_SESSION__SECURE=true` so the session and
  OIDC cookies are `Secure`. The Helm chart does this when `ingress.tls.enabled` is true.
  With `Secure` cookies Egret issues and reads only `__Host-egret_session` / `__Host-egret_csrf`, which a page on a sibling
  domain (such as the Data Apps origin) cannot overwrite. Over plain http (the demo stack) that prefix does not exist, so
  Egret instead refuses any request that carries two `egret_session` or two `egret_csrf` cookies (401 / 403): that is how
  a cookie set with `Domain=` from a sibling host shows up. Names are compared after percent-decoding, the way the cookie
  jar reads them, so `egret%5Fsession` counts as `egret_session`. The refusal also carries `Set-Cookie` headers that
  expire both cookies for the request host, its parent domains and the request path, and an `x-egret-cookie-conflict: 1`
  header, so reloading the page and signing in again recovers. If a cookie set for another path survives, delete this
  site's cookies in the browser or use a private window.
- [ ] **Make the proxy overwrite `X-Forwarded-For`, not append to it.** The login and token rate limiters key on the first
  hop of that header. A proxy that appends hands the caller the limiter's key: a spoofed header gets a fresh budget on
  demand. The chart's nginx and ingress-nginx overwrite it. The price is that clients behind a second proxy share one bucket,
  which is the safe direction.
- [ ] **Use HTTPS to the identity provider**, and register only the exact redirect URI. The development realm uses
  `sslRequired: none` and `*` as a redirect URI.
- [ ] **Do not set `oidc.devRealm=true` in the Helm chart** outside a cluster only you can reach. It is the opt-in that lets
  `oidc.enabled=true` install the bundled Keycloak with the development realm; without it the chart refuses to render.
- [ ] **Enable TLS on the engines.** Trino enforces JWT only over HTTPS (over HTTP it accepts a valid token but also trusts a
  bare `X-Trino-User`). StarRocks' per-user JWT login sends the token in clear text with `mysql_clear_password` unless the
  front end has TLS.
- [ ] **Do not set `EGRET_ENGINE_TLS_INSECURE`** (`1`, `true`, `yes`). It turns off certificate verification when Egret
  connects to engines.
- [ ] **Keep mTLS to the dbt session pods on** (`dbt.pod.tls.mode: required`, the chart default) when dbt Studio runs on
  Kubernetes. Turn it off only when a service mesh already encrypts that namespace. Guard the CA Secret (`egret-dbt-ca`) like
  any signing key and know the limits: [Encrypted traffic to the pods](../explore/dbt-studio/index.md#encrypted-traffic-to-the-pods-mtls).

## 4. Network exposure

Expose only what clients need.

| Path | Audience | Note |
|---|---|---|
| `/` and `/api/*` | People | Behind TLS. |
| `/data-api/*`, `/oauth/token`, `/.well-known/*` | Data API consumers and clients of Egret's machine identity provider | Rate limited (`rate_limit.token_*`). |
| `/catalog/*` | Engines and Iceberg clients | Authenticated with Egret-issued tokens. |
| `/ranger/*` | **Engines only** | Read-only policy API, authenticated with each engine's own credential; see below. |
| `/metrics`, `/healthz`, `/readyz` | **Your monitoring only** | **Unauthenticated.** `/metrics` answers `200` with Prometheus metrics to anyone who can reach it. The chart's ingress does not route them. |

- [ ] **Do not route `/ranger`, `/metrics`, `/healthz` or `/readyz` to the internet.**
- [ ] **Keep the policy API authenticated.** `ranger.auth_mode` is `required` by default: each engine presents its own
  credential, and `ranger.auth_token` is only an operator token (leave it empty unless tooling needs it). Never run
  `anonymous` outside a throwaway stack: it lets anyone who can reach `/ranger` download every profile's policies. Serve
  `/ranger` over TLS or keep it inside the cluster, because the engine credential travels as HTTP Basic. See [Engines and
  Ranger setup](./engines-and-ranger#authentication-of-the-plugin).
- [ ] **Keep PostgreSQL and the object store off the public network.** In Kubernetes, the chart's task and app pod network
  policies exist to keep user code away from the metadata database: set `workflow.tasks.networkPolicy.podCidr`,
  `serviceCidr` and `apiServerCidrs` correctly, because wrong values silently re-open PostgreSQL on some network plugins.
- [ ] **Keep the engines reachable from Egret only.** Leave `engineNetworkPolicy.enabled` on (the default since platform
  #828): a person who reaches an engine's port with a login skips Egret entirely, and StarRocks serves SQL over HTTP
  too. Add your ingress controller to `engineNetworkPolicy.ingressFrom` only for engines that need an Ingress, and keep an
  external engine behind your own firewall. See [Engine network policy](./kubernetes#engine-network-policy).

## 5. Features that widen the attack surface

- [ ] **Leave workflow webhooks off** (`workflow.webhooks_enabled = false`, the default). The routes are anonymous and the
  key in the URL is the only credential; the surface's own security review says it is not approved for exposure, and its
  bounds are per replica. If you turn on the Helm value `workflow.webhooksEnabled`, the chart routes only `/workflows/v1/`
  through the ingress and frontend nginx (never `/workflows/` broadly); the route adds no authentication, and the backend
  still bounds attempts (60 per 60 s per target) and concurrency (16).
- [ ] **Do not use `workflow.container_runner = docker` outside development.** A Docker socket in the server is root on the
  node; the Helm chart refuses it. With `kubernetes`, task pods run as a non-root user in a Pod Security `restricted`
  namespace; restrict `allowed-images` and the metadata-service range.
- [ ] **Treat the workspace features `workflow_containers` and `workflow_kestra_plugins` as privileges.** They are off by
  default.
- [ ] **Restrict `workflow:use_secrets`.** Anyone who may save a flow that calls `secret()` can read any secret of the
  workspace; the permission is held by `ws_admin` only by default.
- [ ] **Set `automation.webhook_allow_hosts` narrowly.** Alert webhooks refuse private address space unless the host is
  listed.
- [ ] **For Data Apps, serve the apps origin on a sibling subdomain** (`apps.origin`), never another port of the same host,
  and never the same origin as Egret: the server refuses that, because author JavaScript on Egret's origin would run as Egret.

## 6. Engines and data policy

- [ ] **Pin engine images** to the measured versions. Floating tags are not modelled, and Explain refuses for them.
- [ ] **Turn on governance for connections whose data is sensitive** (**Governed data**) and use per-user delegation where
  the engine supports it, so row filters and masks apply per person. A shared service account bypasses them.
- [ ] **Know what a service account can never do.** It never holds `platform_admin` and never signs in interactively, and its Catalog credentials bypass engine masks, so grant those narrowly. See [Service accounts: security guarantees](../control-plane/access-control/service-accounts.md#security-guarantees).
- [ ] **Remember StarRocks' Ranger plugin enforces resource-based policies only.** Egret's rules and clearances by
  classification reach it as resource policies; hand-written tag policies do not.
- [ ] **Re-check `access_control = ranger` after StarRocks container recreation.** It is lost silently.
- [ ] **Grant `engine:audit` sparingly.** It reveals the statement and error text of a StarRocks engine's [Query log](../control-plane/query-engines/engine-detail.md#query-log), which can include the values people filtered on and the mask and row filter expressions that applied to them. Only roles that hold `engine:update` get it by default.

## 7. Single sign-on

- [ ] **Do not import the development realm** into a shared Keycloak.
- [ ] **Register one redirect URI** and set `oidc.redirect_url` to it exactly.
- [ ] **Grant access to groups, not to individual users**, and review the group-to-role grants after every identity provider
  change. A group name the provider invents becomes a group in Egret: grant roles only to names you control.

## What to verify after hardening

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://egret.example.com/metrics                 # 404 or 403 from the proxy, not 200
curl -s -o /dev/null -w '%{http_code}\n' https://egret.example.com/ranger/service/plugins/services # not reachable from the internet
curl -sI https://egret.example.com/api/auth/config | grep -i set-cookie                     # no cookie yet; sign in and check Secure
```

Sign in, then check in the browser's developer tools that the `egret_session` cookie has `HttpOnly` and `Secure`.

## Further reading

- [Authentication setup](./authentication)
- [Configuration](./configuration)
- [Engines and Ranger setup](./engines-and-ranger)
- [Audit log](../control-plane/audit-log)
