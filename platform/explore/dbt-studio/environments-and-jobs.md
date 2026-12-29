---
sidebar_position: 5
---

# Environments and jobs

An **environment** says where a dbt project is deployed: which git ref, which catalog and schema, which dbt version and which variables. A **job** is an ordered list of dbt commands that runs in one environment, on a schedule or on demand.

Runs and their logs are described in [Runs](./runs).

Both tabs are on the project page, next to **Overview**. A tab is shown only to people who can read what it lists:

| Tab | Shown with |
| --- | --- |
| **Environments** | `dbt:environment:read` |
| **Jobs** | `dbt:job:read` |
| **Runs** | `dbt:run:read` |

## Environments

![The Environments tab, light](/img/platform/dbt-studio/environments-light.png)
![The Environments tab, dark](/img/platform/dbt-studio/environments-dark.png)

The table shows each environment's name, type (**staging** or **production**), git ref, target (`catalog.schema`), the service account it **Runs as**, the number of jobs that run in it, and the last successful run. The row actions are pinned to the right edge on a narrow screen, and the **Release** cell wraps so the table fits at 1440 px.

To create or edit one you need `dbt:environment:manage`. Press **+ Environment** (or the pencil on a row):

- **Name**: lowercase letters, digits and `_`, starting with a letter, up to 32 characters.
- **Type**: a project has at most one **production** environment. A second one is refused with "This project already has a production environment."
- **Git ref**: a branch, tag or commit. Empty means the project's default branch.
- **Target catalog / Target schema**.
- **dbt version**: defaults to the project's dbt version. The supported choices are `1.10` (always) plus `1.11` and `1.12` when the operator configured their image (`dbt.pod.image_1_11`, `dbt.pod.image_1_12`); anything else is refused. Job runs (scheduled, manual, CI, deployments, pipeline steps and backfills) start the image for the environment's dbt version; when the environment's dbt version is empty the project's is used. If the stored version has no image configured (an operator removed it), a manual job start answers `409 dbt_version_unavailable` naming the version and the config key, and no pod is created (a scheduled or pipeline run ends in error before any pod is created) — Egret never silently runs the `1.10` image. The development `dbt.job_executor = "process"` runs `1.10` only, even when `dbt.launcher = "kubernetes"` offers `1.11`/`1.12` to sessions: a manual job start on another version answers `409 dbt_version_unavailable`, and a pipeline or scheduled run on another version ends in error (`dbt_version_unavailable`) before any process starts.
- **Environment variables**: name and value rows. Names ending in `_TOKEN`, `_SECRET` or `_PASSWORD`, and names starting with `EGRET_`, are refused, because variables are stored and shown in plain text. Keep secrets in workspace secrets.
- **Secrets**: rows of a variable name and a workspace secret picked from a list. A run reads the secret as `DBT_ENV_SECRET_<NAME>` (for example `DBT_ENV_SECRET_WAREHOUSE_PASS`). Names are capital letters, digits and `_`, up to 64 characters, without the `DBT_ENV_SECRET_` prefix; an environment holds at most 20. Only the secret's *name* is stored with the environment: the form never shows or asks for a value, the value is replaced with `***` in the log lines and error messages of a run when it appears as one text on one line, and it is not written to the audit log. The scrubbing does not cover everything: a value printed over several lines, encoded (for example base64) or written into an artifact is not scrubbed, so do not let a model or macro print it. CI runs and freshness runs get no secrets. Binding a secret needs the `secret:use` permission in the workspace, and so does **every later change** to an environment that has a secret attached (its git ref, variables, target, and creating or editing a job that runs in it): without it the server answers `403 secret_bind_forbidden`. Someone without the permission can still change environments that have no secret. Without it the form says "You need the secret:use permission in this workspace to attach secrets to an environment." If a secret no longer exists, the line of that variable is marked "There is no secret called … in this workspace. Choose another." If it is deleted after the environment was saved, a run of that environment fails when it starts instead of running without it.
- **Run as**: the service principal the environment's jobs run as. By default it is `svc_dbt_<workspace>_<environment>`, and creating the environment also creates it as a workspace service account (provider `service`) whose engine username is exactly that name. It starts with no rights. Changing it needs the separate `dbt:environment:set_run_as` permission; without it the field is shown read-only, and only principals Egret manages can be chosen.
- If a run is refused by the engine ("access denied"), its error names the run-as principal and quotes the engine's own line (for example `Cannot create schema default.analytics`), so you know which right to grant. A principal name that is already used by another account is refused with `409`; deleting an environment keeps its service account. An environment created before the account existed gets it at its first run (with no rights); until then it is not listed.

![The Secrets rows of the environment form, light](/img/platform/dbt-studio/environment-secrets-light.png)

![A secret that does not exist, marked on its line, light](/img/platform/dbt-studio/environment-secret-not-found-light.png)

![The environment form with the link to Grants, light](/img/platform/dbt-studio/environment-grant-link-light.png)
![The environment form with the link to Grants, dark](/img/platform/dbt-studio/environment-grant-link-dark.png)

### Give the run-as account access to data

A job reads and writes through its run-as account (`svc_dbt_<workspace>_<environment>`), and a new account has no data access. If you have `policy:read` and `policy:update` (or the platform role `platform_admin`), the **Runs as** column shows a **Grant access** link under the account name. It opens that account's page in **Governance → People** with the **New grant** dialog already filled in with it and the **dbt / Build** level selected (Read, Write, Create and Build). Build covers dropping and altering tables and views, but not granting or revoking access, so the service account cannot widen its own access. Without `policy:update` the column shows "Data access needs policy:update" instead of the link.

You can also pick the account yourself: in the principal picker of a grant or a policy, the user search lists service accounts too, marked **Service account**. The pick stores the account's engine username, which for a run-as account is the account name itself.

Press **dbt / Build** in the dialog at any time to select the same four actions. Choose the catalog (and narrower scope if you want one) before you save: the grant is not applied until you do.

#### Grant the rights by hand

A new environment can read and write nothing, so its first run fails with "access denied" until an administrator grants it rights, in the same place as for any person:

1. Open **Governance → Grants** and press **New grant**.
2. Under **Principals**, search for the account's name (`svc_dbt_…`). Service accounts are listed in this picker; they are marked as such.
3. Pick the **catalog** the environment builds into (its **Target catalog**) and, to keep the account to one schema, the **schema** (its **Target schema**).
4. Choose the actions **Read**, **Write**, **Create** and **Build** (the dbt build level) and save. Do not tick **Manage**.

![The Grants dialog with the dbt Build level, light](/img/platform/dbt-studio/grant-build-light.png)
![The Grants dialog with the dbt Build level, dark](/img/platform/dbt-studio/grant-build-dark.png)

The **Build** action is what dbt-trino needs on top of Read, Write and Create to drop and rebuild its own tables and views. On Trino the four give these access types: `select` (Read), `insert` and `delete` (Write), `create` (Create), `drop` and `alter` (Build). **Build** deliberately has no `grant` or `revoke`: that is **Manage**, and a job's account that could grant rights could hand them to anyone, so keep **Manage** off service accounts. The Iceberg connector does not support `GRANT` and `REVOKE` statements at all, so a job that runs one is refused because the connector has no such statement, not because a right is missing. Scope the grant to the target schema rather than the whole catalog: a grant on one schema also lets the account read the catalog's `information_schema`, which dbt queries to list schemas, but Trino then shows it only the schemas and tables it already has rights on, so the other schemas stay hidden. If the environment reads sources from other catalogs or schemas, give the account **Read** on them.

> **Note:** a schema-scoped grant limits only that account. When a catalog is assigned to a workspace, Egret also grants **Read** on the whole catalog to the workspace's default members group. A person who is a member of the workspace therefore still sees and reads every schema in the catalog, whatever their own schema grants say. Service accounts are not workspace members, so their grant stays scoped. To keep people to one schema as well, remove or narrow that workspace grant under **Governance → Grants**.

![A service account in the principal picker, light](/img/platform/dbt-studio/picker-service-account-light.png)
![A service account in the principal picker, dark](/img/platform/dbt-studio/picker-service-account-dark.png)

Grants are tied to the account's engine username (`svc_dbt_<workspace>_<environment>`), not to a row: if the account is deleted and created again, or backfilled by the first run, with the same name, it keeps the rights granted to that name. Revoke them under **Governance → Grants** if they are no longer wanted.

You do not grant access to `system.metadata`: every Trino user can read that schema (it is how dbt lists relations), and the engine still returns only the rows the user may already see.

Nothing is inserted by hand: the first run creates the target schema and builds into it. With **Generate docs after the run** the run ends with `dbt docs generate`, so a successful run also has `catalog.json` and `index.html`.

![The environment form with Run as](/img/platform/dbt-studio/environment-form-light.png)

### Delete an environment

Press the trash icon and type the environment's name. An environment that still has jobs cannot be deleted: the dialog says how many, and asks you to delete or move them first. The server enforces the same rule (`409`, code `environment_has_jobs`).

## Jobs

### Jobs in a safe-publish environment

When safe publish is on for an environment, a job that builds models (`build`, `run`, `seed`, `snapshot`) is stopped there. Its row and edit form show the sentence: "This environment audits dbt data before publishing it, so a run that builds models or runs a macro is stopped here; use Run the current release again or its schedule to refresh its data." Creating such a job, switching it on, moving it there, or running it (with or without a step override) answers `409 wap_build_refused` before anything is queued. Jobs that build nothing (`test`, `compile`, `docs`, `source freshness`) still run. Existing jobs are not deleted; turning safe publish on returns their names in `wap_stopped_jobs` (the same list the switch shows). A run that was queued before the switch ends in `error` with `wap_build_refused` at the claim, before any pod is created; a scheduled job fires, ends as a failed run with that sentence and sends its failure notice instead of ending as a successful skip. To refresh data without a new commit, use **Run the current release again** or **Schedule** on the Deploy page (see [Safe publish](./safe-publish)).

Pipeline steps that build models (`dbt.build`, `dbt.run`, `dbt.seed`, `dbt.snapshot`) are refused the same way on Run now, rerun and backfill, and at the claim for queued runs; pipelines with only tests, freshness, waits or notifications still run.

![A job stopped by safe publish, with the sentence under its name](/img/platform/dbt-studio/safe-publish-job-stopped.png)

![The Jobs tab, light](/img/platform/dbt-studio/jobs-light.png)
![The Jobs tab, dark](/img/platform/dbt-studio/jobs-dark.png)

The table shows each job's environment, schedule (or **Manual or API**), last run (or **Never run**), next run and an enable switch. **+ Job** is disabled until the project has an environment. Creating, editing, deleting and the switch need `dbt:job:manage`; with only `dbt:job:read` the tab is read-only. At 768 and 390 px the row actions stay pinned to the right edge.

![The Jobs tab at 390 px: the row actions stay pinned to the right edge](/img/platform/dbt-studio/jobs-390.png)

![The job form with a schedule](/img/platform/dbt-studio/job-form-light.png)

- **Steps**: one dbt command per line, without the leading `dbt`: `build`, `run`, `test`, `seed`, `snapshot`, `source freshness` or `compile`, optionally with arguments (`run --select tag:daily`). One to 20 steps.
- **Generate docs after the run**: after the steps, Egret runs `dbt docs generate` (not as one of your steps; a `docs generate` or `docs serve` step you write yourself is refused) and keeps `catalog.json` and the self-contained docs page as `index.html` among the run's artifacts. A failed step skips it.
- **Defer to**: another environment or job whose latest successful state fills in the models this job does not build (`dbt --defer`).
- **Run on a schedule**: the same picker as alerts and reports, or a cron expression through **Write the cron expression instead**. The server checks the schedule as you type and shows the next five runs; a schedule that starts a job more often than every 5 minutes is refused and the form cannot be saved until it is fixed.
- **Timeout** in minutes, 1 to 1440.
- **If a run is still going**: skip the new run or queue it.
- **API trigger** and **Enabled**.

- **Email notifications**: addresses, separated by commas or spaces, to tell **When a run fails** and **When a run succeeds** (at most 10 per list). The form does not edit webhook targets; saving a job keeps the ones it already has.

![The notification fields of the job form](/img/platform/dbt-studio/job-notifications-light.png)

The form saves the addresses with the job. Sending the mail is up to the server; the screenshots come from the mock, not from a live stack.

Addresses on **When a run fails** are told after an `error` or a timeout, those on **When a run succeeds** after a `success`; a cancelled run notifies nobody. Webhook targets can be set through the API only: a webhook must be `https` and receives a JSON body with the run, job, status and error. An email goes through the workspace's SMTP settings (a workspace without SMTP records a failed notification). A failed notification never changes the run's result: it is logged and audited as `dbt.run.notify_failed`, with the kind of target but not the address.

### How a schedule runs

A job with a schedule is run by the workflow engine: Egret keeps one hidden flow for it (namespace `egret.dbt`, id `job-<job id>`) with a single task, `io.egret.dbt.RunJob`, started by a schedule trigger. You do not create or edit this flow. It is left out of the flow list and of exports (by query and by id), and it follows the job: saving the job, changing the schedule or the timezone, switching **Enabled** and deleting the job all update or remove it. Changing it through the workflow API (edit, delete, restore, publish, delete revisions, switching or backfilling its trigger, starting it by hand, replaying or restarting an execution) is refused with `409` and the code `flow_system_managed`; start the job from the dbt screen or the dbt API instead. Replacing its source, the bulk operations that name it by id, and imports are refused as a `400` that lists the flow in `invalids`, not as a `409`. The reason differs: replace says "managed by egret: change it from its dbt job", a bulk operation says "managed by egret", and only an import carries `flow_system_managed`. The namespace `egret.dbt` is reserved: creating, renaming or importing a flow into it is refused. Only this hidden flow may hold the `io.egret.dbt.RunJob` task, so a flow you write cannot run a dbt job (needing `workflow:manage` is not enough: running a job takes `dbt:job:run`): creating, editing, importing or publishing a flow with that task, or with a `Subflow` into the `egret.dbt` namespace, is refused with a `400` whose message ends `flow_system_managed`, and a `Subflow` aimed at a managed flow at run time fails as `unable to find flow`. Every 5 minutes Egret compares each scheduled job with its flow, including whether its trigger is switched on, and fixes any difference; if one job cannot be fixed, the others are still checked and it is tried again on the next pass.

- A scheduled start is recorded as a run with the trigger **Schedule** and no user. It runs as the job's run-as principal, so it keeps working after the person who created the job leaves the workspace.
- A schedule that was missed (Egret was down) is not run afterwards, and enabling a job does not start the runs it missed while it was off.
- **If a run is still going** is **Skip**: a manual start is refused with `409` `job_overlap_skipped`; a scheduled start is recorded as a cancelled run marked `overlap_skipped` (error `job_overlap_skipped`) and nothing starts. The run that is going is not touched.
- At most `dbt.max_concurrent_runs_per_workspace` runs execute at once in a workspace (default 4). More wait as **Queued** and start when a run finishes. Other workspaces are not held back.
- **Next run** is empty for a disabled job.

## Run jobs on Kubernetes

With `dbt.job_executor = "kubernetes"`, Egret runs **each job run in its own pod** and deletes the pod when the run ends. The pod uses the same image, pull secret and cpu/memory sizes as dbt Studio sessions (`dbt.pod.*`), but runs in **its own namespace**, `dbt.job_namespace`, never the session namespace. `dbt.launcher` does not have to be on. Set at least:

```toml
[dbt]
job_executor = "kubernetes"
instance_id = "egret-prod"     # labels this install's job pods; keep it stable
job_namespace = "egret-dbt-jobs"   # default; must differ from dbt.pod.namespace
job_service_account = "egret-dbt-job"   # default; must have no permissions

[dbt.pod]
image = "ghcr.io/egret-data/egret-dbt:<version>"
```

If `dbt.pod.image` or `dbt.instance_id` is missing, or `dbt.job_namespace` equals `dbt.pod.namespace` or is not a valid namespace name, Egret refuses to start and names the key. Outside a cluster Egret also refuses to start, unless `dbt.allow_dev_launcher` is set (then a local kubeconfig is used).

What a run gets:

- **One pod per run**, named `dbt-j-<run id>`, hardened like a session pod (non-root, read-only root filesystem, no capabilities, no volume that outlives the run). It runs as `dbt.job_service_account`, an account with no permissions, and no service-account token is mounted. The checkout and the staged deferral state live in a scratch volume beside each other, so a project cannot ship its own state.
- **A second container, `gate`, with its own user and its own volumes.** It is the only place in the pod that holds the run-as principal's engine token and the repository credential. The container that runs dbt never gets either: not in its environment, a file, a command line or its memory, and `/proc/<pid>/environ` of the gate cannot be read from it. Nothing secret is in the pod spec, a Secret, a label or an annotation; Egret hands the secrets to the gate over the exec request, after the gate reports ready.
- **The engine token** is minted for each step. dbt connects to a proxy inside the pod on `127.0.0.1` with no credential; the proxy adds the token and forwards to the one engine of the run (it only forwards `/v1/` requests and never to another host). The token is cleared from the proxy when the step ends.
- **Private repositories** work with the credential of the project's git secret, the same one a session uses (the project's git credential, see [dbt Studio](index.md)). The gate clones with it into a mirror that dbt can only read, and dbt clones from the mirror, so the credential is never in a place dbt can read. The host is checked like a session's (no internal addresses) and the address is pinned. Only `https` is accepted: `file:`, `ssh` and `ext::` addresses are refused.
- **A timeout or a cancel deletes the pod**, and with it anything dbt started. The pod also carries a Kubernetes deadline slightly above the run's timeout, in case Egret stops while it runs.
- **Cleanup**: the reaper deletes a job pod only when no queued or running run names it, the pod is at least a minute old, and it carries this install's `dbt.instance_id`. Egret writes the pod's name on the run **before** it creates the pod, so every Egret replica sees the pod as owned from the moment it exists, however long the clone takes, and no replica's reaper deletes the pod of a run that is still starting. If Egret stops during a start, the run's heartbeat goes stale and the next reaper that notices ends the run and deletes its pod.

Limits:

- A job run can check out a **branch, a tag or a commit**. If a branch and a tag have the same name, the branch is used.
- **The dbt profile name does not matter.** Egret writes the connection profile itself and runs every step with `--profile egret --target dev`, so the `profile:` named in the project's `dbt_project.yml` (for example `jaffle_shop`) is ignored and needs no change. The same is true in sessions.
- Repositories that need an SSH key are not supported for job runs; use an `https` address with an access token.
- The step's own code (the project's models and macros) runs as dbt in the pod and can use the engine through the proxy while the step runs; it cannot read the token and cannot reach any other engine with it.

### RBAC to grant

The service account Egret runs as needs this **in the namespace `dbt.job_namespace`** and nowhere else (the Helm chart creates it):

| Resource | Verbs |
|---|---|
| `pods` | `create`, `get`, `list`, `delete` |
| `pods/exec` | `get`, `create` |

`pods/exec` needs **both** `get` and `create`: Kubernetes authorizes the WebSocket that carries an exec as `get` and the request that opens it as `create`, so with `create` alone every step fails. Do not grant exec in the session namespace: sessions do not use it, and that namespace holds the working-copy volumes and session secrets. The job namespace needs no access to secrets or volumes.

With the Helm chart, set `dbt.jobExecutor: kubernetes`. The chart then creates the job namespace (Pod Security `restricted`), the empty service account (`dbt.job.serviceAccount`), the Role and binding above, a network policy that allows no ingress and the same egress as the session policy, and the engine ingress rule for the job namespace. It sets `dbt.job_executor`, `dbt.job_namespace` and `dbt.job_service_account` for you, and renders `dbt.pod.startTimeoutSecs` (default `120`) as `dbt.start_timeout_secs`, so the chart value wins over the configuration default of `60`. The chart refuses a job namespace equal to the release namespace or to `dbt.pod.namespace`. Job pods carry `app=egret-dbt`, so the network policy applies to them.
