---
sidebar_position: 13
---

# Safe publish (write–audit–publish)

Safe publish changes how a deployment reaches readers. Without it, a deployment builds straight into the environment's schema, so a query that runs mid-build can see half-built data. With it, the new release is **built into its own schema, audited, and only then do the views that readers query switch to it**. A failed audit leaves the current release in place.

:::note
This page describes the behaviour the UI and the API contract expect. What is not verified yet is listed under **TODO** at the end.
:::

## Turn it on

Open the project, then **Environments**. Each row has a **Safe publish** column with a switch and its state:

| State | Meaning |
| --- | --- |
| Off | Deployments build straight into the environment's schema |
| On, not adopted yet | The switch is on, but the first deployment has not moved the existing tables |
| On | The environment is adopted; every deployment is built, audited and then published |

The switch calls `PUT /environments/{env}/wap` and needs `dbt:policy:manage`. Without that permission you see the state but no switch.

Turning it on does not delete jobs. The answer lists `wap_stopped_jobs`, the enabled jobs that build models and will be stopped while safe publish is on. A job that builds models cannot be created or switched on there (`409 wap_build_refused`); an existing job stays and can be edited, and its runs are refused until it is disabled or stops building models.

On a **StarRocks** project the switch is disabled and the reason is shown under it: "Write-audit-publish (safe publish) is not available on StarRocks projects: StarRocks cannot move a table into another schema." The API still answers `422 wap_unsupported_engine` if the switch is called directly. See [StarRocks as the dbt engine](./starrocks-engine).

![Safe publish on the Environments tab, light](/img/platform/dbt-studio/safe-publish-toggle-light.png)
![Safe publish on the Environments tab, dark](/img/platform/dbt-studio/safe-publish-toggle-dark.png)
![Safe publish on the Environments tab, narrow](/img/platform/dbt-studio/safe-publish-toggle-narrow.png)

A merged change whose pull request reads **Live in production** has its data published at that point only in an environment with safe publish on; see [See where a change is running](./plan-work-with-issues#see-where-a-change-is-running).

## The first deployment: adopt

The first deployment into an environment that has the switch on but is not adopted answers `409 wap_adoption_required`. **Deploy** then asks you to confirm, and says what will happen:

- For about **1 second per model**, anyone reading that model gets a "table does not exist" error while its table is swapped for a view. The swap is not atomic across models.
- The tables in the environment's schema are **moved into `<schema>__r<n>`** and a view takes their place under the same name, so queries keep working. Only tables move: views, materialized views and tables in other schemas stay where they are. A model cannot take the name of an existing materialized view: publishing it fails.

Confirming sends the deployment again with `confirm_adopt: true`. Cancel changes nothing. It happens once: an adopted environment never asks again.

![The adopt confirmation, light](/img/platform/dbt-studio/safe-publish-adopt-light.png)
![The adopt confirmation, dark](/img/platform/dbt-studio/safe-publish-adopt-dark.png)
![The adopt confirmation, narrow](/img/platform/dbt-studio/safe-publish-adopt-narrow.png)

If the schema that readers query does not exist yet, publishing creates it before the first view, so the environment's run-as account then needs the right to create schemas in the target catalog (or create the schema yourself first); without it the deployment fails in publishing and no view is switched.

### When the first deployment fails

Egret records which tables it is moving before it moves the first one. A failure can leave some tables moved and some not: the others are still in the environment's schema.

Deploy again. Until the move is complete, each deployment first puts back any missing view, then finishes the move:

- A new table in the environment's schema is added to the move.
- A recorded table that no longer exists, because you dropped or renamed it, is removed from the move. The deployment log names it. A renamed table is moved under its new name.
- A view that already exists is never replaced.

Cleanup keeps a release schema that holds a table with no view or table of the same name in the published schema.

### Why a first deployment is refused

| The message says | What to do |
| --- | --- |
| `rename the table … safe publish only takes names of a-z, 0-9 and _` | Rename the table (at most 63 characters) and deploy again |
| `the published table … collides with the table …` | Two tables have the same name. Keep the data you need: rename or drop one of each pair, after checking that no view reads the one you change, then deploy again. A later attempt may name further pairs |
| `… sits in more than one release schema` | Rename or drop the duplicate table in one of the named schemas. Check first that no view reads it |
| `another environment publishes to the same schema …` | Give each environment its own schema, then deploy again |
| `could not read the tables of …` | The engine did not list the schema. Nothing was removed from the move; deploy again when the engine answers |
| An error from the engine, for example a missing right | Fix the cause and deploy again. When a published name is missing, the message names it |

A refusal can happen after an earlier attempt already moved some tables. Those keep their views where Egret could put them back.

## Run the current release again

Safe publish also lets you refresh an environment without a new commit or release. On the **Deploy** page, an environment with safe publish on has **Run again** beside **Roll back** (label **Run the current release again**). Pressing it asks for confirmation, then creates a `redeploy` deployment of the environment's current release; the deployment says **Rerun of rN**.

The rerun is a deployment like any other: it needs `dbt:deploy`, the environment's deploy access, the promotion policy's approvals and wait, avoids a freeze window, and is refused with `409 deploy_in_progress` while another deployment is open in the environment.

What a rerun does:

- It builds into a fresh schema `<schema>__r<n>_<k>`, where `<n>` is the release number and `<k>` a unique build number. It does **not** write into the tables readers see (`<schema>__r<n>`).
- It audits every test against the fresh schema. Readers keep seeing the previous data until the audit passes; a failed audit leaves the views and the running tables untouched, and the fresh schema is cleaned up like any failed deployment's.
- On success the published views switch to the fresh schema, the environment stays on the same release. The schema that was live before is kept until the next successful deployment; after that, cleanup removes it, and never while a view still reads it.
- Incremental models and snapshots keep their history: their tables are carried into the fresh schema before the build (partitioning, sort order and properties kept), so only what is new is added — an incremental model starts from its rows and a snapshot continues its versions. Views and tables are built again, so a rerun costs less than a full rebuild. A table that cannot be copied faithfully fails the run by name before anything is built. A model set to `full_refresh` starts again from empty, and the deployment's card warns about it before approval. An ordinary deployment that builds again carries these tables over the same way, and dbt's own `on_schema_change` and full-refresh rules apply. The copy takes its models from the build's own manifest, so a deployment whose manifest cannot be read fails. Each copy costs a read and a write of the whole table and may take as long as the build itself.

**Taking a rerun back.** While a rerun is the latest deployment of the environment, `POST /api/ws/{workspace}/dbt/projects/{id}/environments/{env}/deployments` with a `rollback` to the running release points the views back where they were before it. This is available in the API only.

API: `POST /api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy` with `{"note": "..."}` (both optional; send `confirm_adopt: true` when the environment has not adopted its tables yet, as for the first deployment). The response is the deployment (`kind: redeploy`, `release_id` of the release it reran). It answers `409 wap_not_enabled` when the environment does not use safe publish and `409 wap_no_current_release` when it has no release pinned. The deploy gate answers the same rules for `kind=redeploy`.

![The confirmation to run the current release again, light](/img/platform/dbt-studio/safe-publish-rerun-light.png)
![The confirmation to run the current release again, dark](/img/platform/dbt-studio/safe-publish-rerun-dark.png)
![The confirmation to run the current release again, narrow](/img/platform/dbt-studio/safe-publish-rerun-narrow.png)

## Run again on a schedule

Beside **Run again**, an environment with safe publish on has **Schedule**; the button stays on an environment that already has a schedule after safe publish is switched off, so it can still be turned off. It opens a compact section for that environment: daily, weekly or hourly at a local time in a time zone, **On** or off, next run, last result, and the cost of a run before it is saved. The screen's states are **No schedule**, **Waiting for approval** (or **Needs approval again**), **Paused**, **Running** and **Failed**; all controls are keyboard-reachable, the section fits a 390 px screen, and it follows light and dark.

What a scheduled run does:

- It starts exactly the existing redeploy: every phase (`granting → writing → auditing → publishing → gc`), the audit, and the same views switch only after the audit passes. Nothing else gets a schedule here.
- **Approval once.** Where a deployment to the environment needs approval, a person who may approve deployments in the environment approves the schedule once; the runs after that start by themselves. The approval holds for one release and one form of the schedule. It lapses — and the page and its notice say **Needs approval again** — when the environment's current release changes (a deployment or a rollback), when the schedule is edited, or when the approval policy gets stricter. Runs wait until it is approved again. Nobody approves their own schedule where the policy forbids that for deployments. Where no approval is needed, the schedule runs at its first firing.
- **Every other gate rule is checked at each run** as for a deployment by hand: environment access and the owner's deploy right, freeze windows, safe publish still on with an adopted environment, one open deployment, no late run. A refused run is recorded with its plain reason and does not switch the schedule off.
- **Whose right.** The person who set the schedule is checked at each run: active, a member of the workspace, and may deploy to the environment. If not, the schedule is **Paused** with a plain reason. Somebody who may deploy can **Take over**, which makes them the owner and clears the pause.
- **One open deployment** per environment stays: when a run is due while another deployment is open, the run is skipped and says so; there is no queue. A run more than **30 minutes** late after downtime is skipped. Two replicas claim a due run once (`FOR UPDATE SKIP LOCKED`).
- **Failures.** A failed audit or build leaves readers on the old data, sends one email to the owner of the schedule, and the next run still comes at its time. After **3 failures in a row** the section says so; it is not switched off. A build may take hours: the loop never treats a long build as lost; the run stays **Running** and the next due runs are skipped while it is open.
- **dbt Studio switched off.** While the workspace has **dbt Studio** turned off, the schedule starts nothing. A due run is dropped, not made up later, and the schedule moves to its next time.
- **Cost.** Before saving, the section says **Views and tables are built again; snapshots and incremental models add what is new**, with how long the last build took.
- Audit records are written for **create**, **change**, **approve**, **lapse**, **pause** and **take over**.

API:

| Call | What it does |
| --- | --- |
| `GET .../environments/{env}/redeploy-schedule` | The schedule (or `null`) and `last_build_seconds`; needs `dbt:release:read` |
| `PUT .../environments/{env}/redeploy-schedule` | Create or change it (`cadence`, `hour`, `minute`, `weekday`, `timezone`, `enabled`); needs `dbt:deploy` and deploy access. Only the owner may change it (`403 schedule_not_owner`); editing the timing lapses the approval; switching it off works even without safe publish or a current release |
| `POST .../environments/{env}/redeploy-schedule/approve` | Approve the release and timing you were shown (`release_id`, `cadence`, `hour`, `minute`, `weekday`, `timezone`; `409 schedule_changed` when they moved); needs `dbt:deploy` and **Can approve** access; `403 self_approval` for the owner or a commit author; `409 schedule_not_waiting_approval` when none is needed or it is already approved |
| `POST .../environments/{env}/redeploy-schedule/take-over` | Become the owner of a paused schedule or one whose owner can no longer deploy (`409 schedule_not_paused` otherwise), clear the pause and recompute the next run; needs `dbt:deploy` and deploy access |

The table is `dbt.redeploy_schedules` (migration 0321). It is an internal job of Egret: one table and one small loop, using the same local-calendar next-run calculation as workbook refresh schedules. It is not a second scheduler and has no job types; when Airflow comes, it may move.

![The scheduled rerun section with a lapsed approval, light](/img/platform/dbt-studio/safe-publish-schedule-light.png)
![The scheduled rerun section with a lapsed approval, dark](/img/platform/dbt-studio/safe-publish-schedule-dark.png)
![The scheduled rerun section on a 390 px screen](/img/platform/dbt-studio/safe-publish-schedule-390.png)
![A failed scheduled rerun after three failures, light](/img/platform/dbt-studio/safe-publish-schedule-failed-light.png)

## Release schemas and who can read them

Each release is built into `<schema>__r<release number>`, for example `marts__r12`. Those schemas are **denied to everyone except the environment's service account and `platform_admin`**: readers use the published views, which run with the owner's rights (`SECURITY DEFINER`).

Because of that, a **mask or row filter on a release schema is refused** with `422 wap_schema_rule_forbidden` when you save a rule (`POST` or `PATCH /api/control-plane/perm/rules`). The rule dialog says: put masks and row filters on the published table instead.

The same refusal applies to the temporary CI schemas (`422 ci_schema_rule_forbidden`). Both show up when you press **Preview** in the rule dialog, so you see them before saving; **Save changes** stays off until the scope is changed. The dialog gives the reason in plain words and does not repeat the server's technical text.

![A rule on a release schema is refused in Preview, light](/img/platform/dbt-studio/safe-publish-rule-refused-wap-light.png)
![A rule on a release schema is refused in Preview, narrow](/img/platform/dbt-studio/safe-publish-rule-refused-wap-narrow.png)
![A rule on a CI schema is refused in Preview, light](/img/platform/dbt-studio/safe-publish-rule-refused-ci-light.png)
![A rule on a CI schema is refused in Preview, narrow](/img/platform/dbt-studio/safe-publish-rule-refused-ci-narrow.png)

## Cleanup (GC)

Old release schemas are removed by reference. Egret keeps the **active release and the 2 previous ones** per environment. The schemas of a failed run are removed after 24 hours.

Collection is on by default. The per-environment field `wap.gc_enabled` (default `true`, stored in `dbt.environments.wap`) turns it off for one environment. It is **not a configuration key** and cannot be set through the API.

## Steps of a deployment

On the [release page](./releases-and-deployments#the-release-page), the card of a safe-publish environment shows the steps as a row, from the deployment's `phase` and `failed_phase`:

| Step | What happens |
| --- | --- |
| Granting | The build account is given access to the release schema; the deployment waits until the engine has loaded it |
| Writing | The models are built into `<schema>__r<n>` |
| Auditing | The build's tests run against the release schema |
| Publishing | The views in `<schema>` switch to the new release (about 1 second per model) |
| Cleanup (`gc`) | Old release schemas beyond the active one and the 2 before it are removed |

A finished step is filled, the running one is marked, the next ones are empty. A deployment of an environment without safe publish shows no steps.

![The steps of a deployment that went through, light](/img/platform/dbt-studio/safe-publish-steps-light.png)
![The steps of a deployment that went through, dark](/img/platform/dbt-studio/safe-publish-steps-dark.png)
![The steps of a deployment that went through, narrow](/img/platform/dbt-studio/safe-publish-steps-narrow.png)

### When a step fails

The failed step is red, with a sentence and the server's one-line detail (for an audit, the failing tests):

| Failed step | What you see | What it means for readers |
| --- | --- | --- |
| Granting | The engine did not load the access rules; nothing was built | Previous release stays |
| Writing | A model could not be built into the release schema | Previous release stays |
| Auditing | "Audit failed: tests did not pass, readers still see the previous release." | Previous release stays |
| Publishing | Switching the views stopped part-way | A few views may already show the new release: deploy again, or roll back |
| Cleanup | The new release is live; old schemas are collected on the next run | New release is live |

A rerun uses the same five steps and failure messages; its **Writing** step builds into `<schema>__r<n>_<k>`.

![A deployment that failed its audit, light](/img/platform/dbt-studio/safe-publish-audit-failed-light.png)
![A deployment that failed its audit, dark](/img/platform/dbt-studio/safe-publish-audit-failed-dark.png)
![A deployment that failed its audit, narrow](/img/platform/dbt-studio/safe-publish-audit-failed-narrow.png)

## Errors

| Code | Where | What you see |
| --- | --- | --- |
| `wap_macro_conflict` (422) | Turning the switch on | This project overrides `generate_schema_name`; safe publish can't be enabled. Remove the macro from the repository |
| `wap_catalog_mismatch` (422) | Turning the switch on or deploying | The environment's catalog is not attached to the engine under that name; safe publish needs the same catalog name on every engine |
| `wap_unsupported_engine` (422) | Turning the switch on or deploying | Safe publish is not available on StarRocks projects: StarRocks cannot move a table into another schema. See [StarRocks as the dbt engine](./starrocks-engine.md) |
| `grant_not_effective` | A deployment that failed in Granting | The engine has not loaded the access rules for the new release yet, so the build did not start. Try again in a minute |
| `release_data_gone` (409) | Rolling back | The data of that release was already removed (only the active release and the 2 before it are kept). Deploy it again instead |
| `wap_not_enabled` (409) | Run again | This environment does not use safe publish; there is nothing to audit |
| `wap_no_current_release` (409) | Run again | The environment has no current release to run again; deploy a release first |
| `wap_adoption_required` (409) | The first deployment or rerun of an environment not adopted yet | Send `confirm_adopt: true`; the UI asks in the dialog |
| `wap_build_refused` (409) | Creating or enabling a job, Run now, a pipeline Run now / rerun / backfill, at the claim | "This environment audits dbt data before publishing it, so a run that builds models or runs a macro is stopped here; use Run the current release again or its schedule to refresh its data." Jobs and pipeline steps that build nothing (`test`, `compile`, `docs`, `source freshness`) stay allowed |
| `wap_build_running` (409) | Turning safe publish on | A run that builds models is still running in this environment. Wait for it to end, then turn the switch on |
| `schedule_not_owner` (403) | Changing the scheduled rerun | Only the person who set the schedule may change it; take it over first |
| `schedule_not_waiting_approval` (409) | Approving the scheduled rerun | The schedule is not waiting for approval (none is needed, or it is already approved) |
| `schedule_changed` (409) | Approving the scheduled rerun | The release or the timing changed since you opened the section; check them and approve again |
| `schedule_not_paused` (409) | Taking over the scheduled rerun | The schedule is not paused and its owner can still deploy |

## Permissions

| Action | Permission |
| --- | --- |
| See the state | `dbt:environment:read` |
| Turn Safe publish on or off | `dbt:policy:manage` |
| Deploy (and confirm the adoption) | `dbt:deploy` |
| Read the scheduled rerun | `dbt:release:read` |
| Create, change, approve or take over the scheduled rerun | `dbt:deploy` and the environment's access list (approve needs **Can approve**) |

## TODO

- The scheduled rerun's approval, lapse, refusal, owner-rights, open-deployment, two-replica and failure-mail rules are covered by the server's database tests; the screenshots come from the in-memory mock, not a live cluster. The exact wording of `timeline.error` for each failed step is the server's; the page shows a bare code as the step's sentence instead. No real Trino/dbt run was made.
