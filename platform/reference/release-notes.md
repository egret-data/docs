---
sidebar_position: 6
---

# Release notes

Changes in the platform that clients, pipeline authors and operators may need to react to, newest first.

## 2027-01-01 — Egret writes nothing to a repository made again under the same name

- **Check before every write.** Egret now asks GitHub which repository is under the project's name in every regular
  sync and before each write: pull requests, branches, merges, commit statuses, **Push** in Studio and policy reload.
  Another repository answers `409`; a GitHub that does not answer gives `502`, a refused token `422`. See
  [A repository made again under the same name](../explore/dbt-studio/git-connection#a-repository-made-again-under-the-same-name).
- **API.** `GET .../dbt/projects/{id}/git-host` has a new field, `problem`.
- **Limits.** Each of these writes, and each sync of a project, is one more call to the GitHub API.
- **Upgrade.** Apply migration `0331`.

## 2027-01-01 — A cancelled run also stops its query in the warehouse

- **Cancel and time limit.** Cancelling a job or pipeline run, or a run reaching its time limit, now also cancels its
  query on Trino and StarRocks, in job pods too. It can take up to 10 seconds. Temporary objects can stay in the
  warehouse. See [Cancel a run](../explore/dbt-studio/runs#cancel-a-run).
- **Shutdown.** A server that shuts down interrupts the dbt commands it runs itself and takes no new queued run.
- **Upgrade.** Upgrade the dbt job image together with the server. There is no migration and no new permission.

## 2027-01-01 — A dbt project follows its renamed repository

- **Rename or transfer.** A project with pull requests can now take the new address of the same GitHub repository. See
  [Git connection](../explore/dbt-studio/git-connection). Another repository is still refused.
- **Git host.** While a project has pull requests, the host and port of its Git API cannot change:
  `409 project_repository_in_use`.
- **Inbox.** An `override_used` item shows the title of the pull request only to readers with `dbt:cr:read`.
- **Limits.** Links, labels, milestones and the board's name count as issue writes (60 a minute per person), and the
  search for reviewers allows 60 a minute. Beyond that the API answers 429.
- **Upgrade.** Apply migration `0330`.

## 2027-01-01 — See where a merged pull request is running

- **Delivery stage.** A merged pull request now says **Live in production**, **In staging** or **Reverted by #N**, on
  issues and on its own page. Without safe publish, **Live in production** means the environment runs the release; the
  tables change with the next job run. See
  [See where a change is running](../explore/dbt-studio/plan-work-with-issues#see-where-a-change-is-running).
- **Issues in this deployment.** The page of a deployment lists the issues it delivers and takes back, for a reader
  with `dbt:plan:read`. New route `GET .../dbt/projects/{id}/deployments/{dep}/issues`. See
  [Issues in this deployment](../explore/dbt-studio/releases-and-deployments#issues-in-this-deployment).
- **Git access.** Egret now reads the commit history of a connected repository with the project's Git credential.
- **API.** `delivery` and `reverted_by` on a pull request's details and on the pull requests of an issue are filled for
  a reader with `dbt:environment:read`. `delivery` is `production`, `staging`, `merged`, `reverted` or `pending`: a client
  must accept all five.
- **Upgrade.** Apply migration `0327`. Just after the upgrade a release can read as ready while a stored revert is not
  linked to the change it reverts yet; this lasts seconds, longer while releases are being read. A revert merged through
  a server of the old version during a rolling update is neither linked nor marked.

## 2027-01-01 — Workflows are removed

- **Workflows are gone.** The **Workflows** pages, their API and their webhooks are removed, together with Kestra plugin
  tasks. Schedules run through [dbt pipelines](../explore/dbt-studio/pipelines) and jobs.
- **Switches and permissions.** The workflow workspace switches and the `workflow:read` and `workflow:manage`
  permissions are removed. dbt schedules follow the **dbt Studio** switch. **Workflow containers** is now
  **Script steps**, and an environment's switch is now **Run scheduled pipelines step by step**.
- **Missed times.** A schedule that was off, or whose server was down, does not catch up: the next run is the next time
  of its cron.
- **Upgrade.** Migrations `0326` and `0329` delete the workflows and their data. This cannot be undone: read
  [Upgrade](../deploy-operate/upgrade) first.

## 2026-12-31 — Mention people in issues and pull requests

- **Mentions.** Type `@` in an issue, an issue comment or a pull request comment. Mentions and assignments show in the
  Home inbox. See [Mention a person](../explore/dbt-studio/plan-work-with-issues#mention-a-person).
- **Mail.** A workspace with SMTP settings now mails a person about an unread mention, assignment or review request.
- **Existing text.** `@[<user id>]` already in a text notifies nobody.
- **API.** New routes `POST .../dbt/plan/issues/{n}/read`, `POST .../change-requests/{n}/read` and
  `GET .../change-requests/{n}/comments/people`. Issue details and timeline entries fill `mentions`. The inbox has the
  kind `plan_notice`: a client that lists inbox kinds must accept it.
- **Repository of a dbt project.** Once a project has pull requests, it cannot be pointed at another repository
  (409 `project_repository_in_use`). See [Git connection](../explore/dbt-studio/git-connection).
- **Upgrade.** Apply migration `0325`.

## 2026-12-31 — Ask for a review on a pull request

- **Reviewers.** Ask up to 10 people to review a pull request. They see it in the Home inbox. Asking does not change the
  merge gate. See [Ask for a review](../explore/dbt-studio/change-requests#ask-for-a-review).
- **On the page.** A draft has **Ready for review**, and the title and description are edited in place.
- **API.** New routes under `.../change-requests/{n}/reviewers`. Updating a pull request takes the optional
  `expected_title` and `expected_description` and answers 409 `change_request_text_stale` when the host's text differs.
- **Upgrade.** Apply migrations `0323` and `0324`.


## 2026-12-31 — Plan dbt and Airflow work with issues

- **Issues, a board and milestones.** The Pipelines app has a **Plan** group: **Issues** with sub-issues, labels,
  assignees and comments, a board under **Projects**, and **Milestones**. It is meant for dbt and Airflow work. See
  [Plan work with issues](../explore/dbt-studio/plan-work-with-issues).
- **Pull requests close issues.** Link a pull request to an issue, or write `Closes EG-9` in its description. Merging it
  into the default branch closes the issue. **Changes** is now called **Pull requests** and moved from **Build** to
  **Plan**; the old address still works.
- **The pull request page has new tabs.** **Conversation** (description, timeline with reviews and comments, then the
  merge box), **Commits**, **Checks**, **Files changed**, then **Impact**, **Plan** and **Preview**. You can comment on a
  pull request; comments stay in Egret and do not affect the merge gate. Old links to a tab still open the matching one.
  See [Pull requests](../explore/dbt-studio/change-requests#the-pull-request-page).
- **Create a branch.** **Development** on an issue creates a branch on GitHub; you push to it and open the pull request
  from the issue. A branch can be removed from the issue, which keeps it on GitHub. Both need
  `dbt:plan:write`, `dbt:cr:read` and `dbt:develop`.
- **Permissions.** `dbt:plan:read` and `dbt:plan:write` are new. Roles that hold `dbt:read` get read, roles that hold
  `dbt:develop` get write, and workspace admins get both. Viewers read nothing until an administrator grants it.
- **Upgrade.** Migration `0322` adds the planning tables and these permissions.
- **Sheet functions.** `IFERROR` and `IF` now work around `GAMMA.INV` and `CHISQ.INV` with a typed shape above the limit;
  before, the whole formula showed `#NUM!`.

## 2026-12-30 — Fixes for editing together and sheet functions

- **Undo when several people edit.** Undoing one of your steps now leaves other people's later changes to the same
  chart, object, merge or sheet in place, and an object someone else moved stays on the sheet they moved it to.
- **Sheet functions and number formats.** A number format whose last section is `@` now formats numbers with the
  sections before it (`0;@` shows -1235 for -1234.56). `TEXT` with a fraction format taken from another cell shows the
  same sentence as a typed one. `GAMMA.INV` and `CHISQ.INV` now solve a shape up to 1,000,000 (2,000,000 degrees of
  freedom) instead of 100,000,000, and show `#NUM!` above that. Their cells also count towards the workbook's
  calculation limit: about 750 cells with a computed shape, more with a typed one; further cells show `#NUM!` with a
  sentence.

## 2026-12-30 — Egret Sheets: people edit a workbook together

- **Editing together.** A workspace with **Edit together** on lets up to 20 people edit the same workbook at once. Nobody
  waits for control or presses **Done editing**: every change is sent as it is made, each person undoes only their own
  changes, and the people on the workbook appear next to the menus as initials in their colour (at most 5, then **+N**). A
  person's selection has a 2 px outline in their colour with their name: solid while they read and dashed while they type in
  a cell; a dot on a sheet tab means someone is on that sheet. There is no edit control bar. `GET …/edit` answers with
  `"mode": "coedit"`, and the single-editor lease calls answer `409 coedit_off`. See
  [Edit together](../explore/sheets/edit-together) and
  [Editing and comments API](../explore/sheets/collaboration-api#editing-together).
- **Undo leaves other people's work alone.** Undo never removes or replaces what somebody else has touched since: the
  text and formatting of cells, merges, conditional formatting rules, bands, objects and a chart's own sheet, the rows and
  columns of an inserted block, and a whole sheet (added, deleted, renamed or moved). That work stays as they left it, and
  the status bar names who changed it; a step that would remove or replace a whole thing someone else changed is refused and
  leaves your history. See [Edit together](../explore/sheets/edit-together#undo).
- **Limit of 20 editors.** At most 20 people may save a change in the same minute: the server counts the people who changed
  the workbook in the last 60 seconds, and reading never counts. When 20 others are already editing, a change waits and the
  page says *20 people are editing. You can read along; editing opens when someone stops.*; the page retries by itself (at
  most every 30 seconds) and sends the change when a place frees, with the sheet read-only until then.
- **Turn it on per workspace.** **Edit together** is **Off** by default. A workspace admin with `sheet:manage` opens
  **Manage → Workspace settings → Egret Sheets**, sets **Edit together** to **On** and presses **Save limits**. Saving needs
  `workspace:manage_members` and sends `coedit` set to `"on"` with the limits to `PUT /api/v1/ws/{ws}/sheets/settings`. The
  server refuses **On** while workbook documents are kept at format 1 (`sheets.doc_schema = 1`) and shows *invalid input:
  Editing together needs document schema 2 (sheets.doc_schema)*.
- **Order of an upgrade with several replicas.** Upgrade every API server process first, with **Edit together** still
  **Off**: while it is **Off**, workbooks and streams behave as with one editor at a time and an old server answers as
  before. Once every replica runs the new version, set **On** in each workspace. Open pages hear the new mode at their next
  stream check (within 30 seconds) and switch without a reload; text waiting in the one-editor queue is handed to the
  edited-together queue with the same write id, on the revision it was typed on, and text whose revision is too old or not
  known, or that was refused, goes to the kept list to copy.
- **Turn it off.** Set **Off**. Open pages return to one-editor mode at the next stream check (within 30 seconds), where
  **Ask to edit**, **Take over** and **Done editing** are back. Changes waiting in the edited-together queue go to the
  one-editor kept list with **Copy all** and **Discard** (*Editing together was turned off. Changes that were not saved are
  listed below.*). A write that reaches the server after the change answers `409 coedit_off`: the page shows *Editing
  together is off. Reload the page to continue.* with **Reload** and lists the changes that did not reach the workbook to
  copy.

## 2026-12-30 — dbt safe publish: rerun the current release, direct model builds refused

- **Run the current release again.** An environment with safe publish (write–audit–publish) on now has **Run again** on the Deploy page and `POST /projects/{id}/environments/{env}/redeploy`. It runs the environment's current release again through the audit into a fresh `<schema>__r<n>_<k>` schema (`kind: redeploy`, shown as **Rerun of rN**), with the same permission, gate, approvals and audit record as a deployment; readers keep the current data until the audit passes. No new release or commit is needed. See [Safe publish](../explore/dbt-studio/safe-publish#run-the-current-release-again).
- **Run again on a schedule.** Beside **Run again**, an environment with safe publish on has a **Schedule** section: daily, weekly or hourly at a local time in a time zone, on or off, next run, last result, approval state and the cost sentence before saving. `GET`/`PUT .../environments/{env}/redeploy-schedule`, `POST .../redeploy-schedule/approve` and `POST .../redeploy-schedule/take-over`. It starts the same redeploy with every phase and audit. Where approval is needed the schedule is approved once; it holds for the release and timing shown to the approver and lapses on a release change (deployment or rollback), an edit of the timing or a stricter policy, and runs wait with **Needs approval again**. Each run checks the other gate rules; a refused, skipped or late run is recorded and the schedule stays on. The owner is checked at each run (paused with a plain reason when they cannot deploy; somebody who may deploy can take over a paused schedule or one whose owner can no longer deploy, and their own approval stops counting). One open deployment is kept (no queue); a run over 30 minutes late is skipped; two replicas start it once. A failed build or audit mails the owner once and keeps the next run; after 3 failures in a row the section says so without switching off. See [Safe publish](../explore/dbt-studio/safe-publish#run-again-on-a-schedule).
- **Behaviour change.** In a safe-publish environment, job runs and pipeline steps that build models or run a macro (`run-operation`) are refused with `409 wap_build_refused` before anything runs (also when a job is created or switched on, and for a run queued before the switch at the claim). Runs that build nothing (tests, docs, source freshness) stay allowed. Existing jobs are kept; turning safe publish on returns the jobs it will stop in `wap_stopped_jobs` and the notice names **Run again** or its schedule. A scheduled job that builds models in a safe-publish environment ends as a failed run with that sentence and sends its failure notice instead of ending as a successful skip. See [Environments and jobs](../explore/dbt-studio/environments-and-jobs#jobs-in-a-safe-publish-environment).
- **Rerun keeps history.** An incremental model's table and a snapshot's table are copied into the rerun's fresh schema before the build, so their rows and snapshot versions continue instead of starting empty. The schema that was live before is kept until the next successful deployment, and a rerun can be taken back through the API. Safe publish cannot be turned on while a run that builds models is running (`409 wap_build_running`). A rerun does not auto-promote environments that follow this one. See [Safe publish](../explore/dbt-studio/safe-publish#run-the-current-release-again).

## 2026-12-29 — Alerts and reports: fixed times once per local day across clock changes

- **One run per local day for fixed times.** A **Daily**, **Weekly** or **Monthly** schedule, or a custom expression with fixed hour and minute values (including lists and ranges), runs once per matching local day in its time zone. When clocks spring forward, a time that does not exist runs at the first local time after the gap (02:30 in `Europe/Berlin` runs at 03:00); when clocks fall back, a time that comes twice runs once, at the first one. Two listed times that fall in the same gap share one run. See [Schedules and limits](../explore/alerts-and-reports/schedules#timezone).
- **Every N minutes, hourly and every N hours run in real time.** The repeated hour runs twice and the skipped hour does not run, so an hourly item runs 23 times on the spring day and 25 times on the fall-back day.
- **The next run is the next matching whole minute after now.** At 09:22:38, **Every 5 minutes** next runs at 09:25 and **Every minute** at 09:23.

## 2026-12-29 — Egret Sheets scheduled refreshes without the workflow engine

- **Schedules run from `[automation] enabled`.** The workflow worker and scheduler settings no longer affect Sheets schedules; that setting is true by default. **Schedules that never ran because the workflow scheduler was off now start to run after the upgrade.** See [Scheduled refreshes](../explore/sheets/refresh) and [Configuration keys](configuration-keys.md#automation).
- **One run per local day across clock changes.** A daily or weekly schedule runs once on the spring-gap day and once on the repeated autumn hour (before, the gap day could be skipped and the repeated hour ran twice); an hourly schedule runs every real hour.
- **A late start after a restart.** A firing missed while the server was down may start up to 30 minutes late, once; a later one is skipped.
- **Retry without sleeping.** A timeout-only first attempt asks for one retry after 5 minutes and the first timeout sends no email; the retry checks the owner's access again.
- **Paused when the owner loses access.** An owner demoted to viewer, or denied the workbook or its folder, pauses the schedule with `owner_no_access` (audited `sheet.refresh_paused`), runs no query and sends no email. The banner says to restore access or duplicate the workbook.
- **Upgrade note.** The hidden `egret.sheets` workflow flows are removed and unfinished ones end as `KILLED`. The first repair pass at start creates the new schedule rows; a firing due between the migration and that pass is missed.

## 2026-12-29 — Folders: write access is named in the error

- **`403 folder_write_required`.** Creating an object in a folder, or moving one into it, without write access to that folder answers `403` with the code `folder_write_required` and *You need write access to this folder.* This now holds for Sheets, apps, alerts, Data API endpoints and flows too; charts, dashboards, datasets and saved queries already did so. A client that reads the general permission code should accept this one as well.

## 2026-12-16 — dbt pipelines: external assets and asset conditions (G2)

- **External assets and AND/OR asset conditions.** A project can declare `ext.` assets that no Egret step produces, publish their partitions through the API, use them in `wait_asset` with `all` / `any` conditions, and start pipelines from an `asset` trigger with `all` / `any` conditions. Publishing needs the new workspace permission `dbt:asset:publish` (`ws_admin` and `ws_editor` by default; a service account gets it only by explicit grant; the grant covers every environment of every project, production included). See [External assets and conditions](../explore/dbt-studio/pipelines#external-assets-and-conditions).
- **`kind: asset` trigger API change.** In `DbtPipelineTrigger`, `asset` is now optional (nullable) and a new optional `condition` holds an `AssetCondition` (a leaf, `all` or `any`). Existing requests and pipeline files that send `asset: <name>` stay valid: it is the single-leaf sugar form. A client reading a trigger must handle a missing or `null` `asset`: a `condition:` trigger has `asset: null` (or absent) and `condition` set; the two are mutually exclusive.
- **One run per partition.** Every asset trigger — a single `asset:` trigger included — starts a given pipeline at most once per partition, even if that run failed. Republishing a partition does not start downstream again; rerun or backfill the downstream pipeline for that partition. See [Start a pipeline from an asset condition](../explore/dbt-studio/pipelines#start-a-pipeline-from-an-asset-condition).
