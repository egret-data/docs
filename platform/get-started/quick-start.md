---
sidebar_position: 4
---

# Quick start

Run the whole platform on your machine with two commands: Egret, PostgreSQL, an S3-compatible object store, Keycloak for single sign-on, a Trino engine with sample data, Data Apps, dbt Studio with a sample project, a renderer for PNG and PDF reports and a mail catcher. You need Docker and `just`; no Rust toolchain, Node.js or Kubernetes. About 10 minutes, most of it pulling images.

:::warning Demo only: never expose it to a network
Every secret in the stack is a public value committed to the repository. Run it on your own machine, with sample data only. See [Security](./run-the-demo-stack#security).
:::

## Prerequisites

| You need | Why |
|---|---|
| Docker with Compose v2, able to use at least 5.5 GiB of memory | Runs every service. On Docker Desktop, raise the limit under Settings → Resources. |
| 15 GiB of free disk on Docker's data root | The images and data volumes. |
| [`just`](https://github.com/casey/just), `curl` and `python3` | The repository's recipes, and the readiness and seed scripts. |
| Port 8080 free | The stack's one public address. [Use another port](./run-the-demo-stack#use-another-port) if it is taken. |

`just demo-up` checks all of this first and prints one line per failed check, with the fix.

## Start it

```bash
git clone https://github.com/egret-data/platform.git
cd platform
just demo-up
```

`just demo-up` pulls the published images (the tag in `deploy/demo/DEMO_TAG`; `just demo-up edge` picks another), starts the stack with dbt Studio, waits until Egret answers and seeds a sample workspace and a sample dbt project. To build the images from your checkout instead, run `just demo-up-build`; the first Rust build takes 20 to 40 minutes.

## Sign in

Open [http://egret.localtest.me:8080](http://egret.localtest.me:8080), choose **Admin sign-in (break-glass)** and use `admin@egret.local` / `Admin12345!`.

<!-- TODO(screenshot): the sign-in page with "Admin sign-in (break-glass)" and the filled form, taken on a fresh `just demo-up` stack. -->

![The sign-in page with single sign-on enabled](/img/platform/ops/get-started/sign-in.png)

The local administrator sees the `default` workspace and everything seeded. The SSO users `admin-sso` and `member-sso` have no workspace until an administrator adds them; the [First login tour](./first-login-tour) explains both kinds of sign-in. Every mail the demo sends lands in Mailpit at [http://localhost:8025](http://localhost:8025).

## Stop it

```bash
just demo-down     # stops the stack and keeps your data
just demo-reset    # stops it and deletes the data volumes
```

## Next

- [Take a tour of the app](./first-login-tour)
- [Build your first dashboard](./first-dashboard)
- [Run your first dbt build](./first-dbt-run)
- [Run the demo stack](./run-the-demo-stack): ports, engines, Data Apps and troubleshooting in detail
- Working on Egret itself? Set up a [development environment](https://egret-data.github.io/docs/platform/contribute/dev-environment): the server and web app from source.
