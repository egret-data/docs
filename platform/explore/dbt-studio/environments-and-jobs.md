---
sidebar_position: 5
---

# Environments and jobs

An **environment** says where a dbt project is deployed: which git ref, which catalog and schema, which dbt version and which variables. A **job** is an ordered list of dbt commands that runs in one environment, on a schedule or on demand.

:::warning Draft: depends on the server side
These tabs need the environments and jobs API from platform PR #1016. Until it is merged and deployed, the server answers `501` and the tabs say that environments or jobs are not available yet. Running a job and the **Runs** tab are not part of this page yet.
:::

Both tabs are on the project page, next to **Overview**. A tab is shown only to people who can read what it lists:

| Tab | Shown with |
| --- | --- |
| **Environments** | `dbt:environment:read` |
| **Jobs** | `dbt:job:read` |
| **Runs** | `dbt:run:read` |

## Environments

![The Environments tab, light](/img/platform/dbt-studio/environments-light.png)
![The Environments tab, dark](/img/platform/dbt-studio/environments-dark.png)

The table shows each environment's name, type (**staging** or **production**), git ref, target (`catalog.schema`), the service account it **Runs as**, the number of jobs that run in it, and the last successful run.

### Give the run-as account access to data

A job reads and writes through its run-as account (`svc_dbt_<workspace>_<environment>`), and a new account has no data access. If you have `policy:read` and `policy:update` (or the platform role `platform_admin`), the **Runs as** column shows a **Grant access** link under the account name. It opens that account's page in **Governance → People** with the **New grant** dialog already filled in with it and the **dbt / Build** level selected (Read, Write, Create and Build). Build covers dropping and altering tables and views, but not granting or revoking access, so the service account cannot widen its own access. Without `policy:update` the column shows "Data access needs policy:update" instead of the link.

You can also pick the account yourself: in the principal picker of a grant or a policy, the user search lists service accounts too, marked **Service account**. The pick stores the account's engine username, which for a run-as account is the account name itself.

![The New grant dialog opened from Grant access, on dbt / Build](/img/platform/dbt-studio/grant-build-light.png)
![The principal picker listing the service account](/img/platform/dbt-studio/picker-service-account-light.png)

Press **dbt / Build** in the dialog at any time to select the same four actions. Choose the catalog (and narrower scope if you want one) before you save: the grant is not applied until you do.

To create or edit one you need `dbt:environment:manage`. Press **+ Environment** (or the pencil on a row):

- **Name**: lowercase letters, digits and `_`, starting with a letter, up to 32 characters.
- **Type**: a project has at most one **production** environment. A second one is refused with "This project already has a production environment."
- **Git ref**: a branch, tag or commit. Empty means the project's default branch.
- **Target catalog / Target schema** and **dbt version**.
- **Environment variables**: name and value rows. Names ending in `_TOKEN`, `_SECRET` or `_PASSWORD`, and names starting with `EGRET_`, are refused, because variables are stored and shown in plain text. Keep secrets in workspace secrets.
- **Run as**: the service principal the environment's jobs run as. Changing it needs the separate `dbt:environment:set_run_as` permission; without it the field is shown read-only.

![The environment form with Run as](/img/platform/dbt-studio/environment-form-light.png)

### Delete an environment

Press the trash icon and type the environment's name. An environment that still has jobs cannot be deleted: the dialog says how many, and asks you to delete or move them first. The server enforces the same rule (`409`, code `environment_has_jobs`).

## Jobs

![The Jobs tab, light](/img/platform/dbt-studio/jobs-light.png)
![The Jobs tab, dark](/img/platform/dbt-studio/jobs-dark.png)

The table shows each job's environment, schedule (or **Manual or API**), last run (or **Never run**), next run and an enable switch. **+ Job** is disabled until the project has an environment. Creating, editing, deleting and the switch need `dbt:job:manage`; with only `dbt:job:read` the tab is read-only.

![The job form with a schedule](/img/platform/dbt-studio/job-form-light.png)

- **Steps**: one dbt command per line, without the leading `dbt`: `build`, `run`, `test`, `seed`, `snapshot`, `source freshness` or `compile`, optionally with arguments (`run --select tag:daily`). One to 20 steps.
- **Generate docs after the run**. Docs are made by this switch, not by a step: a `docs generate` or `docs serve` step is refused with a message that says so.
- **Defer to**: another environment or job whose latest successful state fills in the models this job does not build (`dbt --defer`).
- **Run on a schedule**: the same picker as alerts and reports, or a cron expression through **Write the cron expression instead**. The server checks the schedule as you type and shows the next five runs; a schedule that starts a job more often than every 5 minutes is refused and the form cannot be saved until it is fixed.
- **Timeout** in minutes, 1 to 1440.
- **If a run is still going**: skip the new run or queue it.
- **API trigger** and **Enabled**.

- **Email notifications**: addresses, separated by commas or spaces, to tell **When a run fails** and **When a run succeeds** (at most 10 per list). The form does not edit webhook targets; saving a job keeps the ones it already has.

![The notification fields of the job form](/img/platform/dbt-studio/job-notifications-light.png)

The form saves the addresses with the job. Sending the mail is up to the server; the screenshots come from the mock, not from a live stack.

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
