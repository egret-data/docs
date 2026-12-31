---
sidebar_position: 37
sidebar_label: dbt
description: REST endpoints in the dbt group.
---

# dbt API

dbt Studio: projects, per-user sessions, files, git, preview, runs, lineage.

This page lists 217 endpoints (OpenAPI tag `dbt`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| POST | `/api/hooks/dbt/{workspace_slug}/{project_id}/github` | `github_webhook` | Git host webhook (GitHub) |
| GET | `/api/ws/{workspace}/dbt/change-requests` | `list_pull_requests` | List the pull requests of the workspace |
| GET | `/api/ws/{workspace}/dbt/designs` | `list_designs` | List designs of the workspace |
| GET | `/api/ws/{workspace}/dbt/git-secrets` | `list_git_secrets` | List git credentials a project can use |
| POST | `/api/ws/{workspace}/dbt/git-secrets` | `create_git_secret` | Create a git credential |
| DELETE | `/api/ws/{workspace}/dbt/git-secrets/{id}` | `delete_git_secret` | Delete a git credential |
| GET | `/api/ws/{workspace}/dbt/health/summary` | `health_summary` | Health cards for the dbt Home |
| GET | `/api/ws/{workspace}/dbt/host-identities` | `list_host_identities` | Host logins mapped to egret users |
| PUT | `/api/ws/{workspace}/dbt/host-identities` | `put_host_identity` | Map a host login to an egret user |
| DELETE | `/api/ws/{workspace}/dbt/host-identities/{login}` | `delete_host_identity` | Remove a host login mapping |
| GET | `/api/ws/{workspace}/dbt/inbox` | `inbox` | Home inbox |
| GET | `/api/ws/{workspace}/dbt/plan/board` | `get_board` | Get the board |
| PATCH | `/api/ws/{workspace}/dbt/plan/board` | `update_board` | Rename the board |
| PATCH | `/api/ws/{workspace}/dbt/plan/comments/{comment}` | `update_comment` | Edit a comment |
| DELETE | `/api/ws/{workspace}/dbt/plan/comments/{comment}` | `delete_comment` | Delete a comment |
| GET | `/api/ws/{workspace}/dbt/plan/issues` | `list_issues` | List issues by search text |
| POST | `/api/ws/{workspace}/dbt/plan/issues` | `create_issue` | Create an issue |
| GET | `/api/ws/{workspace}/dbt/plan/issues/{n}` | `get_issue` | Get an issue |
| PATCH | `/api/ws/{workspace}/dbt/plan/issues/{n}` | `update_issue` | Update an issue |
| DELETE | `/api/ws/{workspace}/dbt/plan/issues/{n}` | `delete_issue` | Delete an issue |
| POST | `/api/ws/{workspace}/dbt/plan/issues/{n}/branches` | `create_branch` | Create a branch for an issue |
| DELETE | `/api/ws/{workspace}/dbt/plan/issues/{n}/branches` | `remove_branch` | Remove a branch from an issue |
| POST | `/api/ws/{workspace}/dbt/plan/issues/{n}/comments` | `create_comment` | Comment on an issue |
| PUT | `/api/ws/{workspace}/dbt/plan/issues/{n}/pull-requests/{project}/{cr}` | `link_pull_request` | Link a pull request to an issue |
| DELETE | `/api/ws/{workspace}/dbt/plan/issues/{n}/pull-requests/{project}/{cr}` | `unlink_pull_request` | Unlink a pull request from an issue |
| POST | `/api/ws/{workspace}/dbt/plan/issues/{n}/read` | `read_issue` | Mark an issue as read |
| GET | `/api/ws/{workspace}/dbt/plan/issues/{n}/timeline` | `issue_timeline` | List an issue's timeline |
| GET | `/api/ws/{workspace}/dbt/plan/labels` | `list_labels` | List labels |
| POST | `/api/ws/{workspace}/dbt/plan/labels` | `create_label` | Create a label |
| PATCH | `/api/ws/{workspace}/dbt/plan/labels/{label}` | `update_label` | Edit a label |
| DELETE | `/api/ws/{workspace}/dbt/plan/labels/{label}` | `delete_label` | Delete a label |
| GET | `/api/ws/{workspace}/dbt/plan/milestones` | `list_milestones` | List milestones |
| POST | `/api/ws/{workspace}/dbt/plan/milestones` | `create_milestone` | Create a milestone |
| PATCH | `/api/ws/{workspace}/dbt/plan/milestones/{milestone}` | `update_milestone` | Edit a milestone |
| DELETE | `/api/ws/{workspace}/dbt/plan/milestones/{milestone}` | `delete_milestone` | Delete a milestone |
| GET | `/api/ws/{workspace}/dbt/plan/people` | `list_people` | Search people to assign or mention |
| GET | `/api/ws/{workspace}/dbt/policy-floor` | `get_policy_floor` | Workspace floor of the review and merge policy |
| PUT | `/api/ws/{workspace}/dbt/policy-floor` | `put_policy_floor` | Set the workspace floor |
| GET | `/api/ws/{workspace}/dbt/pools` | `list_pools` | List pools |
| POST | `/api/ws/{workspace}/dbt/pools` | `create_pool` | Create a pool |
| GET | `/api/ws/{workspace}/dbt/pools/{name}` | `get_pool` | Get a pool |
| PATCH | `/api/ws/{workspace}/dbt/pools/{name}` | `update_pool` | Change a pool |
| DELETE | `/api/ws/{workspace}/dbt/pools/{name}` | `delete_pool` | Delete a pool |
| GET | `/api/ws/{workspace}/dbt/projects` | `list_projects` | List dbt projects |
| POST | `/api/ws/{workspace}/dbt/projects` | `create_project` | Create dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}` | `get_project` | Get dbt project |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}` | `update_project` | Update dbt project |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}` | `delete_project` | Delete dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/backfills` | `list_backfills` | List backfills of a project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}` | `get_backfill` | Get a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/approve` | `approve_backfill` | Approve a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/cancel` | `cancel_backfill` | Cancel a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/partitions/{key}/rerun` | `rerun_backfill_partition` | Rerun one partition of a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/pause` | `pause_backfill` | Pause a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/reject` | `reject_backfill` | Reject a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/rerun-failed` | `rerun_backfill_failed` | Rerun every failed partition of a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/resume` | `resume_backfill` | Resume a backfill |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/branches` | `list_branches` | List branches of the repository |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog` | `list_catalog` | List the nodes of the catalog |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog/lineage` | `catalog_lineage` | Lineage of a release around a node |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}` | `get_catalog_node` | One node of the catalog |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/freshness` | `get_catalog_node_freshness` | Freshness of a node |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/history` | `get_catalog_node_history` | Runs and cost of a node |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/tests` | `get_catalog_node_tests` | Tests of a node |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests` | `list_change_requests` | List pull requests |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests` | `create_change_request` | Open a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{cr}/issues` | `issues_of_pull_request` | List the issues a pull request links |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}` | `get_change_request` | Get a pull request |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}` | `update_change_request` | Edit a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs` | `list_ci_runs` | List CI runs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs` | `create_ci_run` | Run CI again |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}` | `get_ci_run` | Get a CI run |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}/cancel` | `cancel_ci_run` | Cancel a CI run |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}/checks/{check}/log` | `ci_check_log` | Log of a CI check |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/classification` | `raise_classification` | Raise the class of a pull request |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/close` | `close_change_request` | Close a pull request |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments` | `create_cr_comment` | Comment on a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/people` | `list_cr_mention_people` | Search people to mention in a pull request |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/{comment}` | `update_cr_comment` | Edit a pull request comment |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/{comment}` | `delete_cr_comment` | Delete a pull request comment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/commits` | `list_cr_commits` | List the commits of a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/data-diff` | `get_data_diff` | Data diff of a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/diff` | `get_cr_diff` | Unified diff of one file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/files` | `list_cr_files` | Files changed by a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/gate` | `get_gate` | Merge gate of a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/manifest-diff` | `get_manifest_diff` | dbt-level diff of a pull request |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/merge` | `merge_change_request` | Merge a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/plan` | `change_request_plan` | Plan of a pull request |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/preview` | `preview_change_request` | Preview a model's data |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/read` | `read_cr` | Mark a pull request as read |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reopen` | `reopen_change_request` | Reopen a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers` | `list_cr_reviewers` | Reviewers of a pull request |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers` | `set_cr_reviewers` | Ask people to review a pull request |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers/candidates` | `list_cr_reviewer_candidates` | Who can be asked to review |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews` | `list_reviews` | List reviews of a pull request |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews` | `submit_review` | Approve, request changes or comment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews/{review}/dismiss` | `dismiss_review` | Dismiss a review |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/sync` | `sync_change_request` | Sync a pull request now |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/timeline` | `change_request_timeline` | Pull request timeline |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/ci-settings` | `get_ci_settings` | Get the project's CI settings |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/ci-settings` | `put_ci_settings` | Update the project's CI settings |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/deployments` | `list_deployments` | List dbt deployments |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}` | `get_deployment` | Get a dbt deployment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/approve` | `approve_deployment` | Approve a dbt deployment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/cancel` | `cancel_deployment` | Cancel a dbt deployment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/reject` | `reject_deployment` | Reject a dbt deployment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/designs` | `list_project_designs` | List designs of a project |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs` | `create_design` | Create a design |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}` | `get_design` | Get a design |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}` | `update_design` | Edit a design |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}` | `delete_design` | Delete a design |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/approve` | `approve_design` | Approve a design |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/comments` | `list_design_comments` | List the comments of a design |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/comments` | `create_design_comment` | Comment on a design |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/export` | `export_design` | Export a design as a file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/history` | `list_design_history` | History of a design |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/reject` | `reject_design` | Ask for changes on a design |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/reopen` | `reopen_design` | Reopen an approved design |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/submit` | `submit_design` | Submit a design for review |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/withdraw` | `withdraw_design` | Withdraw a design from review |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments` | `list_environments` | List dbt environments |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments` | `create_environment` | Create dbt environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `get_environment` | Get dbt environment |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `update_environment` | Update dbt environment |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `delete_environment` | Delete dbt environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/access` | `get_env_access` | Who may deploy to an environment |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/access` | `put_env_access` | Replace the access list of an environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/assets/{name}/partitions` | `asset_partitions` | Publish history of an asset |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/assets/{name}/publish` | `publish_external_asset` | Publish a partition of an external asset |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/deployments` | `create_deployment` | Deploy a release to an environment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/freshness/check` | `check_freshness` | Check freshness now |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/pause` | `pause_pipeline` | Pause a pipeline's triggers in an environment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/resume` | `resume_pipeline` | Resume a pipeline's triggers in an environment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/runs` | `run_pipeline` | Run a pipeline now |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/promotion-policy` | `update_promotion_policy` | Change an environment's promotion policy |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy` | `create_redeploy` | Run the current release again through write-audit-publish |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule` | `get_schedule` | Read the scheduled rerun of an environment |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule` | `put_schedule` | Create or change the scheduled rerun of an environment |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule/approve` | `approve_schedule` | Approve the scheduled rerun for the release and timing shown |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule/take-over` | `take_over` | Take over the scheduled rerun of an environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/state` | `environment_state` | Get the state environments defer to |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/wap` | `set_wap` | Turn write-audit-publish on or off for an environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/external-assets` | `list_external_assets` | List the external assets of a project |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/external-assets` | `create_external_asset` | Declare an external asset |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/external-assets/{name}` | `delete_external_asset` | Delete an external asset |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/freshness` | `list_freshness` | Freshness of every source and model with a policy |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/freshness/snippet` | `freshness_snippet` | YAML snippet for a freshness rule |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/git-host` | `get_git_host` | Get the git host connection |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/git-host` | `put_git_host` | Connect the git host |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/git-host` | `delete_git_host` | Disconnect the git host |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/git-host/webhook-secret` | `rotate_webhook_secret` | Create or rotate the webhook secret |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/health` | `project_health` | Health of a project in an environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/health/failures` | `health_failures` | Failing nodes of a day |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs` | `list_jobs` | List dbt jobs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs` | `create_job` | Create dbt job |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs/validate-schedule` | `validate_schedule` | Validate a job schedule |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `get_job` | Get dbt job |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `update_job` | Update dbt job |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `delete_job` | Delete dbt job |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/run` | `run_job` | Run a dbt job now |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/runs` | `list_job_runs` | List runs of a job |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines` | `list_pipelines` | List pipelines of a project |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/convert` | `convert_pipeline` | Convert a pipeline between spec and yaml |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/legacy-flows` | `legacy_flow_report` | Report the workspace's own workflows against pipelines |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/legacy-flows/{flow}/export` | `legacy_flow_export` | Export a workflow as a draft pipeline |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/selector-preview` | `selector_preview` | Count the models a selector matches |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/step-types` | `list_step_types` | List pipeline step types |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/validate` | `validate_pipeline` | Validate a pipeline |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}` | `get_pipeline` | Get a pipeline |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/backfills` | `create_backfill` | Start a backfill |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/backfills/plan` | `plan_backfill` | Preview a backfill |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/partitions` | `list_pipeline_partitions` | Partition grid of a pipeline |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/policy` | `get_policy` | Effective review and merge policy of a project |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/policy/reload` | `reload_policy` | Reload `egret.yml` from the default branch |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/releases` | `list_releases` | List dbt releases |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/releases` | `create_release` | Create a dbt release |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/releases/{release}` | `get_release` | Get a dbt release |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/releases/{release}/deploy-gate` | `get_deploy_gate` | Why a release cannot go to an environment yet |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs` | `list_runs` | List dbt runs of a project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}` | `get_run` | Get a dbt run |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/artifacts/{name}` | `run_artifact` | Download a run artifact |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/cancel` | `cancel_run` | Cancel a dbt run |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/rerun` | `rerun_run` | Rerun a pipeline run |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/steps/{step}/logs` | `run_step_logs` | Read the log of a run step |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session` | `get_session` | Get dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session` | `start_session` | Start or resume dbt session |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/session` | `stop_session` | Stop dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/build-upstream` | `build_upstream` | Build the upstream models a preview needs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/compile` | `compile` | Compile a model or SQL |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/defer` | `session_defer` | Defer the session to an environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `read_file` | Read dbt project file |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `save_file` | Save dbt project file |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `delete_file` | Delete dbt project file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/file/move` | `move_file` | Rename or move dbt project file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/files` | `list_files` | List dbt project files |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/format` | `format` | Format a SQL file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/branch` | `git_create_branch` | Create and check out a git branch |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/branches` | `git_branches` | List git branches |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/checkout` | `git_checkout` | Check out a git branch |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/commit` | `git_commit` | Commit changes |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/diff` | `git_diff` | Get git diff of a file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/prune` | `git_prune` | Prune merged and stale git branches |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/pull` | `git_pull` | Pull from the git remote |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/push` | `git_push` | Push the current branch |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/revert` | `git_revert` | Discard working-tree changes |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/status` | `git_status` | Get git status |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations` | `list_invocations` | List dbt invocations |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations` | `start_invocation` | Run a dbt command |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}` | `get_invocation` | Get dbt invocation |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/cancel` | `cancel_invocation` | Cancel a dbt invocation |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/logs` | `invocation_logs` | Stream dbt invocation logs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/lint` | `lint` | Lint a SQL file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/index` | `manifest_index` | Get dbt manifest index |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/lineage` | `manifest_lineage` | Get dbt lineage graph |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/preview` | `preview` | Preview a model or SQL |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/test-connection` | `test_project_connection` | Test dbt project connection |
| GET | `/api/ws/{workspace}/dbt/runs` | `list_workspace_runs` | List runs of every project in the workspace |

## POST `/api/hooks/dbt/{workspace_slug}/{project_id}/github`

Operation id: `github_webhook`. Auth: Session cookie and `X-Egret-CSRF` header.

Git host webhook (GitHub)

Public. Authenticated by `X-Hub-Signature-256` (HMAC-SHA256 of the raw body); a bad signature, an unknown project or a project without a webhook all answer the same 404. Idempotent by `X-GitHub-Delivery`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace_slug` | path | string | yes | Workspace slug |
| `project_id` | path | string (uuid) | yes | Project id |

**Request body (application/json)**: `string`

**Response 200 (application/json)**: `DbtWebhookAck`

| Field | Type | Required | Description |
|---|---|---|---|
| `outcome` | string | yes | `accepted`, `duplicate` or `ignored`. |

| Status | Meaning |
|---|---|
| 200 | Handled |
| 202 | Accepted; CI queued |
| 404 | Unknown project, webhook not configured, bad signature or no `X-GitHub-Delivery` |
| 413 | Body over 1 MiB |
| 429 | Too many deliveries for this project, or too many failed authentications (separate budgets of 300 per minute); the host retries |

## GET `/api/ws/{workspace}/dbt/change-requests`

Operation id: `list_pull_requests`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List the pull requests of the workspace

All dbt projects of the workspace, newest first. `q` takes `is:open`, `is:closed` (includes merged), `is:merged`, `is:draft`, `author:`, `review:required\|approved\|changes-requested`, `project:`, `head:` and words; `#50` finds that pull request. `open` and `closed` count the search without its `is:` terms. Needs `dbt:cr:read`; `issues` is `null` without `dbt:plan:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `q` | query | string | no | Search text |
| `cursor` | query | string | no | `next_cursor` of the page before |
| `limit` | query | integer (int64) | no | 1 to 100, default 25 |

**Response 200 (application/json)**: `DbtPullRequestPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPullRequest[] | yes |  |
| `next_cursor` | string, nullable | yes |  |
| `open` | integer (int32) | yes |  |
| `closed` | integer (int32) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `plan_search_invalid` (`details.term`), `invalid_cursor` or `invalid_input` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |
| 503 | `plan_search_timeout` |

## GET `/api/ws/{workspace}/dbt/designs`

Operation id: `list_designs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

List designs of the workspace

Most recently updated first, cursor pagination. `counts` ignore the `state` filter and honour the others.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `project` | query | string (uuid) | no | Only this project |
| `state` | query | string | no | Comma list of `draft`, `in_review`, `approved`, `rejected` |
| `owner` | query | string (uuid) | no | Only designs this user owns |
| `mine` | query | boolean | no | Only designs the caller wrote or owns |
| `needs_my_decision` | query | boolean | no | Only designs in review that the caller may approve or reject |
| `q` | query | string | no | Up to 100 characters; case-insensitive part of the name or title |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtDesignListItemDto[] | yes |  |
| `next_cursor` | string, nullable | yes |  |
| `counts` | DbtDesignCounts | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor`, or a malformed filter |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/git-secrets`

Operation id: `list_git_secrets`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List git credentials a project can use

Workspace secrets of type basic-auth (token) or ssh-auth (deploy key): id, name and kind only, never a value. Needs dbt:develop (not secret:use) so the editor can show a picker; attaching one to a project needs secret:use in this workspace (or the Platform secret:read).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `DbtGitSecretDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | `token` (basic-auth: username + PAT) or `deploy_key` (ssh-auth). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/git-secrets`

Operation id: `create_git_secret`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing.

Create a git credential

Seals a token (username + personal access token) or an ssh deploy key as a workspace secret a project can then use. The value is write-only: no response, list or audit line carries it. Needs dbt:manage and the bind right (secret:use in this workspace, or the Platform secret:read).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtCreateGitSecretRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Unique among the workspace's secrets. |
| `kind` | string | yes | `token` (username + personal access token) or `deploy_key` (ssh private key). |
| `username` | string, nullable | no | Required for `token`; ignored for `deploy_key`. |
| `value` | string | yes | The token, or the private key. |

**Response 201 (application/json)**: `DbtGitSecretDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | `token` (basic-auth: username + PAT) or `deploy_key` (ssh-auth). |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field (unknown kind, missing username or value, bad name) |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing |
| 409 | A secret with this name exists (`code: secret_name_taken`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/git-secrets/{id}`

Operation id: `delete_git_secret`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing.

Delete a git credential

Only a git credential of this workspace; anything else is 404. Blocked while a project uses it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Secret id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing |
| 404 | No such git credential in this workspace |
| 409 | Still attached to a project (`code: secret_in_use`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/health/summary`

Operation id: `health_summary`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Health cards for the dbt Home

Pipelines, tests, freshness and build time over every project the caller can read, for one environment kind and one day.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `env_kind` | query | string | no | `production` (default) or `staging` |
| `day` | query | string (date) | no | `YYYY-MM-DD` in the workspace time zone; default today |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtHealthSummary`

| Field | Type | Required | Description |
|---|---|---|---|
| `env_kind` | string | yes | `production` or the `env_kind` that was asked for. |
| `day` | string (date) | yes |  |
| `timezone` | string | yes | The workspace time zone `day` is counted in. |
| `pipelines` | DbtHealthPipelines | yes |  |
| `tests` | DbtHealthTests | yes |  |
| `freshness` | DbtHealthFreshnessCounts | yes |  |
| `build_time` | DbtHealthBuildTime | yes |  |
| `projects` | DbtHealthProjectRow[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 422 | `day_invalid` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/host-identities`

Operation id: `list_host_identities`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Host logins mapped to egret users

Reviews from a login that is not listed here do not count toward the gate.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtHostIdentityList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtHostIdentity[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/host-identities`

Operation id: `put_host_identity`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Map a host login to an egret user

An admin confirms that the host login belongs to the user; self-declared mappings are not accepted. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPutHostIdentityRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `host_kind` | DbtGitHostKind | yes |  |
| `login` | string | yes |  |
| `user_id` | string (uuid) | yes |  |

**Response 200 (application/json)**: `DbtHostIdentity`

| Field | Type | Required | Description |
|---|---|---|---|
| `host_kind` | DbtGitHostKind | yes |  |
| `login` | string | yes |  |
| `user` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `confirmed_by` | DbtUserRef | no |  |
| `confirmed_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | User not found |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/host-identities/{login}`

Operation id: `delete_host_identity`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Remove a host login mapping

Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `login` | path | string | yes | Host login |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Removed |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Mapping not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/inbox`

Operation id: `inbox`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Home inbox

What needs the caller: deployments waiting for their approval and failed runs of jobs they own (both need `dbt:release:read`), and pull requests (`dbt:read`; `kind: change_request`, `status`: `changes_requested`, `approved`, `merge_blocked_by_host`, `needs_review`, `override_used`, `policy_invalid`), and the caller's unread mentions and assignments (`kind: plan_notice`, `status`: `mentioned` or `assigned`; one item per issue or pull request).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtInboxPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtInboxItem[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/board`

Operation id: `get_board`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

Get the board

The workspace's board: its name (the workspace's name until changed) and four columns in status order, each with its total and the 50 cards by last change. `is:` in `q` is ignored here. At most 20 different search words and terms after removing duplicates; a search that runs over 5 s answers 503 `plan_search_timeout`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `q` | query | string | no | Search text; `is:` is ignored |

**Response 200 (application/json)**: `DbtPlanningBoard`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `columns` | DbtPlanningBoardColumn[] | yes | Four columns, in status order. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` or `plan_search_invalid` (`details.term`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |
| 503 | `plan_search_timeout`: the search took too long; try again |

## PATCH `/api/ws/{workspace}/dbt/plan/board`

Operation id: `update_board`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Rename the board

`name: null` resets the board's name to the workspace's name. 1 to 80 characters.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtPlanningUpdateBoard`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | yes |  |

**Response 200 (application/json)**: `DbtPlanningBoardName`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 422 | `plan_text_too_long` (`details.field`, `details.max`) |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/plan/comments/{comment}`

Operation id: `update_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or 403 `plan_not_author`.

Edit a comment

Only the author may edit a comment; anyone else is 403 `plan_not_author`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `comment` | path | string (uuid) | yes | Comment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningUpdateComment`

| Field | Type | Required | Description |
|---|---|---|---|
| `body_md` | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningTimelineEntry`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtPlanningTimelineKind | yes |  |
| `actor` | DbtPlanningPerson | yes |  |
| `event` | DbtPlanningTimelineEvent | yes |  |
| `data` | DbtPlanningEventData | yes |  |
| `pull_request` | DbtPlanningPullRef | yes |  |
| `body_md` | string, nullable | yes |  |
| `mentions` | DbtPlanningPerson[] | yes | People named in the comment, in order, as in the description of an issue. |
| `created_at` | string (date-time) | yes |  |
| `edited_at` | string (date-time), nullable | yes |  |
| `deleted` | boolean | yes | A deleted comment keeps its place without text. |
| `can_edit` | boolean | yes |  |
| `can_delete` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body (`invalid_input`) or comment id |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or 403 `plan_not_author` |
| 404 | No such comment in this workspace |
| 422 | `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`), or `plan_person_not_allowed` |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/plan/comments/{comment}`

Operation id: `delete_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or 403 `plan_not_author`.

Delete a comment

The author or someone with `dbt:manage`; anyone else is 403 `plan_not_author`. The comment keeps its place without text.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `comment` | path | string (uuid) | yes | Comment id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 400 | Invalid comment id (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or 403 `plan_not_author` |
| 404 | No such comment in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/issues`

Operation id: `list_issues`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

List issues by search text

`q` is the search text of spec 9.3 (at most 500 characters): plain words match title or key (`EG-9`, any case); qualifiers `is:`, `label:`, `assignee:`, `author:`, `milestone:`, `type:`, `status:`, `reason:`, `parent:`, `no:` and `sort:` filter, and the last of a single-value qualifier counts. At most 20 different words and terms after removing duplicates. An empty `q` means every issue. `open` and `closed` ignore `is:`, `status:` and `reason:`. Pages of 25 by default (`limit` 1 to 100). A search that runs over 5 s answers 503 `plan_search_timeout`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `q` | query | string | no | Search text (at most 500 characters); empty means every issue |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `limit` | query | integer (int64) | no | Page size, 1 to 100 (default 25) |

**Response 200 (application/json)**: `DbtPlanningIssuePage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPlanningIssue[] | yes |  |
| `next_cursor` | string, nullable | yes |  |
| `open` | integer (int32) | yes |  |
| `closed` | integer (int32) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input`, `invalid_cursor` or `plan_search_invalid` (`details.term`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |
| 503 | `plan_search_timeout`: the search took too long; try again |

## POST `/api/ws/{workspace}/dbt/plan/issues`

Operation id: `create_issue`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Create an issue

Creates an issue numbered `EG-&lt;n>`; the title is the only required field. `status: "done"` creates a closed issue (as "Add item" in the Done column does). A sub-issue starts at level 1 below its parent; the parent keeps its status.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtPlanningCreateIssue`

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `type` | DbtPlanningIssueType | no |  |
| `status` | DbtPlanningStatus | no |  |
| `parent` | integer (int32), nullable | no | The number of the parent issue. |
| `milestone` | string (uuid), nullable | no |  |
| `assignees` | string (uuid)[], nullable | no |  |
| `labels` | string (uuid)[], nullable | no |  |

**Response 201 (application/json)**: `DbtPlanningIssueDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string | yes |  |
| `text_version` | integer (int32) | yes | The `title` and `description` version; a save with an older one is `plan_issue_stale`. |
| `parent` | DbtPlanningParentRef | yes |  |
| `children` | DbtPlanningIssue[] | yes | By number, at most 100. |
| `branches` | DbtPlanningBranch[] | yes | The branches no pull request has been opened from yet; empty for a reader without `dbt:cr:read`. |
| `mentions` | DbtPlanningPerson[] | yes | People named in the description, in order. Somebody who is not a member of the workspace any more reads "Former member". |
| `viewer` | DbtPlanningViewer | yes | What the caller may do with an issue right now; `false` means the control is not shown. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid body (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 409 | `plan_parent_cycle`, `plan_depth_limit`, `plan_children_limit` or `plan_limit_reached` |
| 422 | `plan_parent_not_found`, `plan_label_not_found`, `plan_milestone_not_found`, `plan_person_not_allowed`, `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`) |
| 429 | More than 60 issue writes a minute by this person |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/issues/{n}`

Operation id: `get_issue`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

Get an issue

The issue, its description, parent, children and viewer flags. Unknown, deleted and in another workspace are the same 404. `pull_requests` is `null` for a reader without `dbt:cr:read` (`pull_requests_count` stays); `branches` lists the branches created here that no pull request has been opened from and pull request events are left out.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningIssueDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string | yes |  |
| `text_version` | integer (int32) | yes | The `title` and `description` version; a save with an older one is `plan_issue_stale`. |
| `parent` | DbtPlanningParentRef | yes |  |
| `children` | DbtPlanningIssue[] | yes | By number, at most 100. |
| `branches` | DbtPlanningBranch[] | yes | The branches no pull request has been opened from yet; empty for a reader without `dbt:cr:read`. |
| `mentions` | DbtPlanningPerson[] | yes | People named in the description, in order. Somebody who is not a member of the workspace any more reads "Former member". |
| `viewer` | DbtPlanningViewer | yes | What the caller may do with an issue right now; `false` means the control is not shown. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid issue number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 404 | No such issue in this workspace |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/plan/issues/{n}`

Operation id: `update_issue`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Update an issue

Fields that are absent stay unchanged; `type`, `parent` and `milestone` given as `null` are cleared. `assignees` and `labels` replace the whole set. `text_version` is required with `title` or `description`; an old one is 409 `plan_issue_stale` with `details.current`. `status: "done"` without `close_reason` closes as completed; a status other than done on a closed issue reopens it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningUpdateIssue`

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string, nullable | no | `text_version` is required with `title` or `description`. |
| `description` | string, nullable | no |  |
| `text_version` | integer (int32), nullable | no |  |
| `type` | DbtPlanningIssueType | no |  |
| `status` | DbtPlanningStatus | no |  |
| `close_reason` | DbtPlanningCloseReason | no |  |
| `parent` | integer (int32), nullable | no | The number of the new parent; `null` removes the parent. |
| `milestone` | string (uuid), nullable | no |  |
| `assignees` | string (uuid)[], nullable | no | Replaces the whole set, at most 10. |
| `labels` | string (uuid)[], nullable | no | Replaces the whole set, at most 20. |

**Response 200 (application/json)**: `DbtPlanningIssueDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string | yes |  |
| `text_version` | integer (int32) | yes | The `title` and `description` version; a save with an older one is `plan_issue_stale`. |
| `parent` | DbtPlanningParentRef | yes |  |
| `children` | DbtPlanningIssue[] | yes | By number, at most 100. |
| `branches` | DbtPlanningBranch[] | yes | The branches no pull request has been opened from yet; empty for a reader without `dbt:cr:read`. |
| `mentions` | DbtPlanningPerson[] | yes | People named in the description, in order. Somebody who is not a member of the workspace any more reads "Former member". |
| `viewer` | DbtPlanningViewer | yes | What the caller may do with an issue right now; `false` means the control is not shown. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body (`invalid_input`) or issue number |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such issue in this workspace |
| 409 | `plan_issue_stale` (`details.current` has title, description and version), `plan_parent_cycle`, `plan_depth_limit`, `plan_children_limit` or `plan_limit_reached` |
| 422 | `plan_parent_not_found`, `plan_label_not_found`, `plan_milestone_not_found`, `plan_person_not_allowed`, `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`) |
| 429 | More than 60 issue writes a minute by this person |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/plan/issues/{n}`

Operation id: `delete_issue`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or 403 `plan_not_author`.

Delete an issue

Soft delete; the sub-issues become top issues, with an event on each. Only the creator or someone with `dbt:manage`. A deleted issue answers 404 on every route and its number is not used again.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 400 | Invalid issue number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or 403 `plan_not_author` |
| 404 | No such issue in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/plan/issues/{n}/branches`

Operation id: `create_branch`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:plan:write, dbt:develop or dbt:cr:read, or the dbt module is disabled for this workspace.

Create a branch for an issue

Creates a branch at the head of the project's default branch on GitHub and ties it to the issue: the first pull request opened from it is linked to the issue. `project_id` may be left out when exactly one dbt project has a GitHub connection; a name left out is `&lt;number>-&lt;title>` in lower-case ASCII. Needs `dbt:plan:write`, `dbt:develop` and `dbt:cr:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningCreateBranch`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid), nullable | no | May be left out when exactly one dbt project has a GitHub connection. |
| `name` | string, nullable | no | Left out: `&lt;number>-&lt;title>` in lower-case ASCII, at most 60 characters. |

**Response 201 (application/json)**: `DbtPlanningBranch`

| Field | Type | Required | Description |
|---|---|---|---|
| `project` | DbtPlanningProjectRef | yes |  |
| `name` | string | yes |  |
| `git_command` | string | yes |  |
| `studio_href` | string, nullable | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid body or name, or several projects and no `project_id` (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:plan:write, dbt:develop or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | No such issue or project in this workspace |
| 409 | `plan_branch_exists` |
| 422 | `plan_no_git_host`, `git_host_not_connected` or `git_host_unauthorized` |
| 429 | More than 60 issue writes a minute by this person |
| 500 | Internal error |
| 502 | `git_host_error` or `git_host_unreachable`; no branch was created |
| 503 | `git_host_unreachable`: GitHub did not say whether the branch was created |

## DELETE `/api/ws/{workspace}/dbt/plan/issues/{n}/branches`

Operation id: `remove_branch`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:plan:write, dbt:develop or dbt:cr:read, or the dbt module is disabled for this workspace.

Remove a branch from an issue

Removes Egret's record that ties a listed branch to the issue, so a pull request opened from it is no longer linked. The branch on GitHub is not touched. Needs `dbt:plan:write`, `dbt:develop` and `dbt:cr:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningRemoveBranch`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Removed from the issue |
| 400 | Invalid body (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:plan:write, dbt:develop or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | No such issue, or the issue lists no such branch |
| 429 | More than 60 issue writes a minute by this person |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/plan/issues/{n}/comments`

Operation id: `create_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Comment on an issue

Adds a comment; at most 10,000 characters, at most 2,000 comments per issue and 30 comments a minute by this person. Allowed on a closed issue.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningCreateComment`

| Field | Type | Required | Description |
|---|---|---|---|
| `body_md` | string | yes |  |

**Response 201 (application/json)**: `DbtPlanningTimelineEntry`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtPlanningTimelineKind | yes |  |
| `actor` | DbtPlanningPerson | yes |  |
| `event` | DbtPlanningTimelineEvent | yes |  |
| `data` | DbtPlanningEventData | yes |  |
| `pull_request` | DbtPlanningPullRef | yes |  |
| `body_md` | string, nullable | yes |  |
| `mentions` | DbtPlanningPerson[] | yes | People named in the comment, in order, as in the description of an issue. |
| `created_at` | string (date-time) | yes |  |
| `edited_at` | string (date-time), nullable | yes |  |
| `deleted` | boolean | yes | A deleted comment keeps its place without text. |
| `can_edit` | boolean | yes |  |
| `can_delete` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid body (`invalid_input`) or issue number |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such issue in this workspace |
| 409 | `plan_limit_reached` (2,000 comments on the issue) |
| 422 | `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`), or `plan_person_not_allowed` |
| 429 | More than 30 comments a minute by this person |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/plan/issues/{n}/pull-requests/{project}/{cr}`

Operation id: `link_pull_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:plan:write or dbt:cr:read, or the dbt module is disabled for this workspace.

Link a pull request to an issue

Links a pull request of a dbt project of this workspace to an issue; merging the pull request into its default branch then closes the issue. Needs `dbt:plan:write` and `dbt:cr:read`. A link made by a keyword in the description stays and cannot be removed here.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `project` | path | string (uuid) | yes | dbt project id |
| `cr` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningIssueDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string | yes |  |
| `text_version` | integer (int32) | yes | The `title` and `description` version; a save with an older one is `plan_issue_stale`. |
| `parent` | DbtPlanningParentRef | yes |  |
| `children` | DbtPlanningIssue[] | yes | By number, at most 100. |
| `branches` | DbtPlanningBranch[] | yes | The branches no pull request has been opened from yet; empty for a reader without `dbt:cr:read`. |
| `mentions` | DbtPlanningPerson[] | yes | People named in the description, in order. Somebody who is not a member of the workspace any more reads "Former member". |
| `viewer` | DbtPlanningViewer | yes | What the caller may do with an issue right now; `false` means the control is not shown. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid issue number, project id or pull request number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:plan:write or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | No such issue or pull request in this workspace |
| 409 | `plan_limit_reached` (10 pull requests per issue) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/plan/issues/{n}/pull-requests/{project}/{cr}`

Operation id: `unlink_pull_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:plan:write or dbt:cr:read, or the dbt module is disabled for this workspace.

Unlink a pull request from an issue

Removes a link made by a person or a branch. A link that the description makes is 409 `plan_link_from_description` and changes nothing; edit the description instead.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `project` | path | string (uuid) | yes | dbt project id |
| `cr` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Unlinked |
| 400 | Invalid issue number, project id or pull request number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:plan:write or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | No such issue, pull request or link in this workspace |
| 409 | `plan_link_from_description` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/plan/issues/{n}/read`

Operation id: `read_issue`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

Mark an issue as read

Marks the caller's own notices of this issue (mentions and assignments) as read, so that no mail follows for them. Changes nothing anybody else sees.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Marked |
| 400 | Invalid issue number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 404 | No such issue in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/issues/{n}/timeline`

Operation id: `issue_timeline`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

List an issue's timeline

Comments and events, oldest first. For a reader without `dbt:cr:read` the events naming a pull request or branch are left out and `closed` carries `reason` only. A deleted comment keeps its place without text; a deleted user shows as `actor: null`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `n` | path | integer (int32) | yes | Issue number (shown as EG-&lt;n>) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `limit` | query | integer (int64) | no | Page size, 1 to 100 (default 25) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningTimelinePage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPlanningTimelineEntry[] | yes |  |
| `next_cursor` | string, nullable | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` or `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 404 | No such issue in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/labels`

Operation id: `list_labels`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

List labels

Labels of the workspace, by name.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: `DbtPlanningLabelList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPlanningLabel[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/plan/labels`

Operation id: `create_label`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Create a label

A label name of 1 to 50 characters, unique in the workspace (any case); the default colour is `gray`. Hidden characters anywhere in the name are refused. At most 200 labels per workspace.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtPlanningCreateLabel`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | 1 to 50 characters after trimming; no control or bidirectional override characters; `,` and `"` are refused (they would break the search terms). |
| `color` | DbtPlanningLabelColor | no |  |

**Response 201 (application/json)**: `DbtPlanningLabel`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes | Trimmed, 1 to 50 characters, no control or bidirectional override characters. A label name refuses `,` and `"` because they would break the search terms (`label:"a,b"`). |
| `color` | DbtPlanningLabelColor | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid body (`invalid_input`), including an unknown colour |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 409 | `plan_label_exists` or `plan_limit_reached` |
| 422 | `plan_text_too_long` (`details.field`, `details.max`) |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/plan/labels/{label}`

Operation id: `update_label`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Edit a label

Renames or recolours a label; a name equal to another label's in any case is 409 `plan_label_exists`, its own name in another case passes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `label` | path | string (uuid) | yes | Label id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningUpdateLabel`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no | 1 to 50 characters after trimming; no control or bidirectional override characters; `,` and `"` are refused (they would break the search terms). |
| `color` | DbtPlanningLabelColor | no |  |

**Response 200 (application/json)**: `DbtPlanningLabel`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes | Trimmed, 1 to 50 characters, no control or bidirectional override characters. A label name refuses `,` and `"` because they would break the search terms (`label:"a,b"`). |
| `color` | DbtPlanningLabelColor | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body (`invalid_input`) or label id |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such label in this workspace |
| 409 | `plan_label_exists` |
| 422 | `plan_text_too_long` (`details.field`, `details.max`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/plan/labels/{label}`

Operation id: `delete_label`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Delete a label

Removes the label from every issue, with an event on each.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `label` | path | string (uuid) | yes | Label id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 400 | Invalid label id (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such label in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/milestones`

Operation id: `list_milestones`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

List milestones

Ordered by due date, those without one last, then by title. `state` is `open` (default), `closed` or `all`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `state` | query | DbtPlanningMilestoneState | no | open (default), closed or all |

**Response 200 (application/json)**: `DbtPlanningMilestoneList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPlanningMilestone[] | yes |  |
| `open` | integer (int32) | yes |  |
| `closed` | integer (int32) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` (state) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/plan/milestones`

Operation id: `create_milestone`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Create a milestone

A title of 1 to 100 characters, unique in the workspace (any case). A due date in the past passes. At most 200 milestones per workspace.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtPlanningCreateMilestone`

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | yes | 1 to 100 characters after trimming; no control or bidirectional override characters; `,` and `"` are refused (they would break the search terms). |
| `description` | string, nullable | no |  |
| `due_date` | string (date), nullable | no |  |

**Response 201 (application/json)**: `DbtPlanningMilestone`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `title` | string | yes | Trimmed, 1 to 100 characters, no control or bidirectional override characters. A milestone title refuses `,` and `"` because they would break the search terms. |
| `due_date` | string (date), nullable | yes |  |
| `description` | string | yes |  |
| `closed` | boolean | yes |  |
| `open_issues` | integer (int32) | yes |  |
| `closed_issues` | integer (int32) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid body (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 409 | `plan_milestone_exists` or `plan_limit_reached` |
| 422 | `plan_text_too_long` (`details.field`, `details.max`) |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/plan/milestones/{milestone}`

Operation id: `update_milestone`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Edit a milestone

Fields that are absent stay unchanged; `due_date: null` clears it. Closing a milestone keeps its issues and takes it out of the picker.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `milestone` | path | string (uuid) | yes | Milestone id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPlanningUpdateMilestone`

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string, nullable | no | 1 to 100 characters after trimming; no control or bidirectional override characters; `,` and `"` are refused (they would break the search terms). |
| `description` | string, nullable | no |  |
| `due_date` | string (date), nullable | no |  |
| `closed` | boolean, nullable | no |  |

**Response 200 (application/json)**: `DbtPlanningMilestone`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `title` | string | yes | Trimmed, 1 to 100 characters, no control or bidirectional override characters. A milestone title refuses `,` and `"` because they would break the search terms. |
| `due_date` | string (date), nullable | yes |  |
| `description` | string | yes |  |
| `closed` | boolean | yes |  |
| `open_issues` | integer (int32) | yes |  |
| `closed_issues` | integer (int32) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body (`invalid_input`) or milestone id |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such milestone in this workspace |
| 409 | `plan_milestone_exists` |
| 422 | `plan_text_too_long` (`details.field`, `details.max`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/plan/milestones/{milestone}`

Operation id: `delete_milestone`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace.

Delete a milestone

Its issues stay, without a milestone, with an event on each.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `milestone` | path | string (uuid) | yes | Milestone id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 400 | Invalid milestone id (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:write, or the dbt module is disabled for this workspace |
| 404 | No such milestone in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/plan/people`

Operation id: `list_people`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace.

Search people to assign or mention

People who can read plans of the workspace: members through a group, not inactive or service accounts. A name matches everybody called that; at most 10 people. `q` is at most 100 characters. An equal display name gets a `hint`, never the email.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `q` | query | string | no | Search text (at most 100 characters) |

**Response 200 (application/json)**: `DbtPlanningPersonList`

| Field | Type | Required | Description |
|---|---|---|---|
| `people` | DbtPlanningPerson[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` (search text over 100 characters) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:plan:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/policy-floor`

Operation id: `get_policy_floor`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Workspace floor of the review and merge policy

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPolicyFloor`

| Field | Type | Required | Description |
|---|---|---|---|
| `min_approvals` | integer (int32) | yes |  |
| `forbid_self_approval` | boolean | yes |  |
| `required_checks` | string[] | yes |  |
| `allow_override` | boolean | yes | Whether `platform_admin` may override a merge gate. Off by default. |
| `require_design_gate` | boolean, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/policy-floor`

Operation id: `put_policy_floor`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:gate:floor, or the dbt module is disabled for this workspace.

Set the workspace floor

Applies at once to every project of the workspace, never to a pull request that is already merged. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPolicyFloor`

| Field | Type | Required | Description |
|---|---|---|---|
| `min_approvals` | integer (int32) | yes |  |
| `forbid_self_approval` | boolean | yes |  |
| `required_checks` | string[] | yes |  |
| `allow_override` | boolean | yes | Whether `platform_admin` may override a merge gate. Off by default. |
| `require_design_gate` | boolean, nullable | no |  |

**Response 200 (application/json)**: `DbtPolicyFloor`

| Field | Type | Required | Description |
|---|---|---|---|
| `min_approvals` | integer (int32) | yes |  |
| `forbid_self_approval` | boolean | yes |  |
| `required_checks` | string[] | yes |  |
| `allow_override` | boolean | yes | Whether `platform_admin` may override a merge gate. Off by default. |
| `require_design_gate` | boolean, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:gate:floor, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/pools`

Operation id: `list_pools`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List pools

Workspace pools by name with their slots, runs in use and runs waiting, by environment type (`production`, `staging`). Needs `dbt:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPoolList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPoolDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/pools`

Operation id: `create_pool`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace.

Create a pool

Needs `dbt:manage`. Audited as `dbt.pool.create`. `slots` is 1 to 256 for each type (`slots_invalid`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreatePoolRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `description` | string, nullable | no |  |
| `slots` | DbtPoolSlots | yes | Slots by environment type: `deployment_type` has only two values, environment names are free. |

**Response 201 (application/json)**: `DbtPoolDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | `^[a-z][a-z0-9_]\{0,40\}$`. |
| `description` | string, nullable | no |  |
| `slots` | DbtPoolSlots | yes | 1 to 256 for each type; outside it is `slots_invalid`. |
| `used` | DbtPoolSlots | yes | Runs holding a slot now. |
| `waiting` | DbtPoolSlots | yes | Runs waiting for a slot of this pool (status `waiting`). |
| `pipelines` | DbtPoolPipelineRef[] | yes | From the releases the environments pin. |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace |
| 409 | `pool_exists` |
| 422 | `slots_invalid` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/pools/{name}`

Operation id: `get_pool`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Get a pool

The pool with its slots, the runs in use and the runs waiting (counts). Needs `dbt:read`. `holders` (the runs that hold its slots) and `queue` (the runs waiting, in queue order) name runs, so they are sent only to a caller who also has `dbt:run:read`, like `GET /dbt/runs`; without it they are absent and only the counts are returned.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `name` | path | string | yes | Pool name |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPoolDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | `^[a-z][a-z0-9_]\{0,40\}$`. |
| `description` | string, nullable | no |  |
| `slots` | DbtPoolSlots | yes | 1 to 256 for each type; outside it is `slots_invalid`. |
| `used` | DbtPoolSlots | yes | Runs holding a slot now. |
| `waiting` | DbtPoolSlots | yes | Runs waiting for a slot of this pool (status `waiting`). |
| `pipelines` | DbtPoolPipelineRef[] | yes | From the releases the environments pin. |
| `updated_at` | string (date-time) | yes |  |
| `holders` | DbtPoolQueueItem[], nullable | no | Runs holding a slot now (`used`), oldest first. Left out unless the caller also has `dbt:run:read`. |
| `queue` | DbtPoolQueueItem[], nullable | no | Runs waiting for a slot, in queue order. Left out unless the caller also has `dbt:run:read`. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | `pool_not_found` |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/pools/{name}`

Operation id: `update_pool`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace.

Change a pool

Needs `dbt:manage`. Lowering slots below the runs in use is allowed: they finish, new ones wait. Raising them lets waiting runs start at the next scheduler tick. A pipeline that names the pool keeps validating only while its `max_parallel` fits the new slots of each environment type that runs it (`max_parallel_exceeds_pool` is then raised when it is next saved or run, never on this call). Audited as `dbt.pool.update`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `name` | path | string | yes | Pool name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdatePoolRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string, nullable | no |  |
| `slots` | DbtPoolSlots | no |  |

**Response 200 (application/json)**: `DbtPoolDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | `^[a-z][a-z0-9_]\{0,40\}$`. |
| `description` | string, nullable | no |  |
| `slots` | DbtPoolSlots | yes | 1 to 256 for each type; outside it is `slots_invalid`. |
| `used` | DbtPoolSlots | yes | Runs holding a slot now. |
| `waiting` | DbtPoolSlots | yes | Runs waiting for a slot of this pool (status `waiting`). |
| `pipelines` | DbtPoolPipelineRef[] | yes | From the releases the environments pin. |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace |
| 404 | `pool_not_found` |
| 422 | `slots_invalid` |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/pools/{name}`

Operation id: `delete_pool`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace.

Delete a pool

Needs `dbt:manage`. Audited as `dbt.pool.delete`. A pool that a pipeline of the pinned releases still names is refused with 409 `pool_in_use`, and the body lists those pipelines in `pipelines` (`project_id`, `name`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `name` | path | string | yes | Pool name |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace |
| 404 | `pool_not_found` |
| 409 | `pool_in_use`: pipelines still name it |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects`

Operation id: `list_projects`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List dbt projects

Projects of the workspace, newest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection the project runs against. |
| `engine_kind` | DbtEngineKind | yes | Engine family of `engine_database_id` (`trino` or `starrocks`). |
| `capabilities` | DbtAdapterCapabilities | yes | What the dbt adapter supports for this project's engine and connection profile, derived by the same function as `test-connection`. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects`

Operation id: `create_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential, `git_host_change_requires_bind` when moving a credentialed repository to another host, port or transport.

Create dbt project

A project with this name exists.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtCreateProjectRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `repo_url` | string | yes |  |
| `default_branch` | string, nullable | no | Defaults to `main`. |
| `subdirectory` | string, nullable | no |  |
| `git_secret_id` | string (uuid), nullable | no |  |
| `engine_database_id` | string (uuid) | yes |  |
| `dev_catalog` | string | yes |  |
| `dbt_version` | string, nullable | no | Defaults to the newest supported minor. |

**Response 201 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection the project runs against. |
| `engine_kind` | DbtEngineKind | yes | Engine family of `engine_database_id` (`trino` or `starrocks`). |
| `capabilities` | DbtAdapterCapabilities | yes | What the dbt adapter supports for this project's engine and connection profile, derived by the same function as `test-connection`. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential,... |
| 404 | Project not found |
| 409 | A project with this name already exists |
| 422 | The engine cannot enforce a personal schema (`personal_schema_unsupported`), the repository host is internal address space (`repo_host_blocked`), the default branch is not on the remote (`default_branch_not_found`), or the subdirectory is... |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `get_project`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Get dbt project

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection the project runs against. |
| `engine_kind` | DbtEngineKind | yes | Engine family of `engine_database_id` (`trino` or `starrocks`). |
| `capabilities` | DbtAdapterCapabilities | yes | What the dbt adapter supports for this project's engine and connection profile, derived by the same function as `test-connection`. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `update_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential, `git_host_change_requires_bind` when moving a credentialed repository to another host, port or transport.

Update dbt project

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateProjectRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `repo_url` | string, nullable | no |  |
| `default_branch` | string, nullable | no |  |
| `subdirectory` | string, nullable | no |  |
| `git_secret_id` | string (uuid), nullable | no | Replace the credential; to detach it send `clear_git_secret: true`. |
| `clear_git_secret` | boolean, nullable | no |  |
| `engine_database_id` | string (uuid), nullable | no |  |
| `dev_catalog` | string, nullable | no |  |
| `dbt_version` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection the project runs against. |
| `engine_kind` | DbtEngineKind | yes | Engine family of `engine_database_id` (`trino` or `starrocks`). |
| `capabilities` | DbtAdapterCapabilities | yes | What the dbt adapter supports for this project's engine and connection profile, derived by the same function as `test-connection`. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential,... |
| 404 | Project, session or path not found |
| 409 | A project with this name already exists |
| 422 | The engine cannot enforce a personal schema (`personal_schema_unsupported`), the repository host is internal address space (`repo_host_blocked`), the default branch is not on the remote (`default_branch_not_found`), or the subdirectory is... |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `delete_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace.

Delete dbt project

Sessions of the project are stopped first; working copies are removed.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/backfills`

Operation id: `list_backfills`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

List backfills of a project

Newest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `pipeline` | query | string | no | Pipeline name |
| `env` | query | string (uuid) | no | Environment id |
| `status` | query | DbtBackfillStatus[] | no | Repeat |
| `include` | query | string | no | `partitions` to embed the partition list |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtBackfillDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}`

Operation id: `get_backfill`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Get a backfill

With all its partitions. There is no stream: poll it every 3 seconds while it is active.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/approve`

Operation id: `approve_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:deploy, or the dbt module is disabled for this workspace; `self_approval`.

Approve a backfill

Same rule as a production deployment: not the requester, and the approver must be allowed to approve in the environment. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:deploy, or the dbt module is disabled for this workspace; `self_approval` |
| 404 | Project or object not found |
| 409 | `backfill_not_awaiting_approval` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/cancel`

Operation id: `cancel_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and pipeline:backfill, the environment's access list leaves the caller out, or the dbt module is disabled for this workspace.

Cancel a backfill

Needs the same permission and the same place in the environment's access list as starting a backfill. Cancels the partitions not started. `include_running` also cancels the running ones. Also withdraws one that waits for approval.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCancelBackfillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `include_running` | boolean, nullable | no | Also cancel the runs that are running now (default: let them finish). |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and pipeline:backfill, the environment's access list leaves the caller out, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `backfill_not_active` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/partitions/{key}/rerun`

Operation id: `rerun_backfill_partition`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, pipeline:backfill or dbt:job:run; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Rerun one partition of a backfill

Queues the partition again (also one that was cancelled before it started); a finished backfill goes back to `running`. The new run is made as the person who pressed rerun, not the backfill's creator; the audit entry names both (`run_as`, `backfill_created_by`). If the environment moved to another release since the plan, 409 `backfill_release_changed` and nothing is reopened. A partition whose run is going is 409 `partition_running`; a skipped or blocked one is 400 `validation`. Needs `pipeline:backfill`, `dbt:job:run` and the right to request in the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `key` | path | string | yes | Partition key |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation`: a skipped or blocked partition has no run to repeat |
| 401 | Not authenticated |
| 403 | Missing dbt:read, pipeline:backfill or dbt:job:run; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `partition_running`, `backfill_awaiting_approval`, `backfill_not_active` or `backfill_release_changed` (the environment moved to another release since the plan) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/pause`

Operation id: `pause_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or pipeline:backfill; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Pause a backfill

Stops starting partitions; runs that are running finish. Pausing a paused backfill changes nothing. Needs `pipeline:backfill` and the right to request in the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or pipeline:backfill; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `backfill_not_active` or `backfill_awaiting_approval` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/reject`

Operation id: `reject_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:deploy, or the dbt module is disabled for this workspace.

Reject a backfill

A reason of 1 to 1000 characters is required. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRejectBackfillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `reason` | string | yes | 1 to 1000 characters. |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation`: reason missing |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:deploy, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `backfill_not_awaiting_approval` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/rerun-failed`

Operation id: `rerun_backfill_failed`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, pipeline:backfill or dbt:job:run; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Rerun every failed partition of a backfill

Queues again every partition whose run failed and answers how many. The new runs are made as the person who pressed rerun, not the backfill's creator; the audit entry names both (`run_as`, `backfill_created_by`). If the environment moved to another release since the plan, 409 `backfill_release_changed` and nothing is reopened. Needs `pipeline:backfill`, `dbt:job:run` and the right to request in the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRerunFailedResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `queued` | integer (int32) | yes | Partitions queued again. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, pipeline:backfill or dbt:job:run; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `backfill_awaiting_approval`, `backfill_not_active` or `backfill_release_changed` (the environment moved to another release since the plan) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/backfills/{backfill}/resume`

Operation id: `resume_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or pipeline:backfill; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Resume a backfill

Starts handing out partitions again. Resuming one that is not paused changes nothing. Needs `pipeline:backfill` and the right to request in the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `backfill` | path | string (uuid) | yes | Backfill id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or pipeline:backfill; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `backfill_not_active` or `backfill_awaiting_approval` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/branches`

Operation id: `list_branches`. Auth: Session cookie. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace.

List branches of the repository

At most 100 branch names from the git host, the default branch first. `q` is a prefix, matched as written; without it at most 300 branches are read. Needs `dbt:cr:read` and `dbt:cr:create`. 60 requests a minute per person.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `q` | query | string | no | Start of the branch name |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtBranchList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | string[] | yes | At most 100, the default branch first. |
| `truncated` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 409 | `git_host_not_connected` |
| 422 | `git_host_unauthorized` |
| 429 | Too many requests |
| 502 | `git_host_error` or `git_host_unreachable` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog`

Operation id: `list_catalog`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List the nodes of the catalog

Nodes of the release pinned in `env`, with their health. Keyset order is `(name, unique_id)`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | yes | Environment id |
| `q` | query | string | no | Name contains |
| `type` | query | DbtResourceType[] | no | Repeat |
| `status` | query | DbtNodeHealth[] | no | Repeat |
| `owner` | query | string | no | Owner text equals |
| `layer` | query | string | no | First folder under `models/` |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 50) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCatalogPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCatalogItem[] | yes |  |
| `next_cursor` | string, nullable | no |  |
| `release_id` | string (uuid), nullable | no |  |
| `env` | DbtEnvRef | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 409 | `manifest_unavailable` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog/lineage`

Operation id: `catalog_lineage`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Lineage of a release around a node

Same shape as the session lineage, taken from the release pinned in `env`, with the health of each node.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | yes | Environment id |
| `node` | query | string | yes | dbt `unique_id` |
| `up` | query | integer (int32) | no | Levels upstream (default 2) |
| `down` | query | integer (int32) | no | Levels downstream (default 2) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCatalogLineage`

| Field | Type | Required | Description |
|---|---|---|---|
| `lineage` | DbtLineageDto | yes |  |
| `health` | object | yes | By `unique_id`. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 409 | `manifest_unavailable` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}`

Operation id: `get_catalog_node`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

One node of the catalog

Metadata and current state. `\{node\}` is the dbt `unique_id`, URL-encoded. A node outside the release but with history answers 200 with `in_release=false`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `node` | path | string | yes | dbt `unique_id`, URL-encoded |
| `env` | query | string (uuid) | yes | Environment id |
| `release` | query | string (uuid) | no | Look at this release instead of the pinned one |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCatalogNode`

| Field | Type | Required | Description |
|---|---|---|---|
| `unique_id` | string | yes |  |
| `name` | string | yes |  |
| `resource_type` | DbtResourceType | yes |  |
| `package` | string | yes |  |
| `path` | string, nullable | no |  |
| `schema` | string, nullable | no | The published schema, never `__r&lt;n>`. |
| `materialized` | string, nullable | no |  |
| `owner` | string, nullable | no | `meta.owner` or `group.owner.email`, as text. |
| `group` | string, nullable | no |  |
| `tags` | string[] | yes |  |
| `layer` | string, nullable | no | The first folder under `models/`. |
| `has_contract` | boolean | yes |  |
| `access` | string, nullable | no |  |
| `health` | DbtNodeHealth | yes | Where a node stands in an environment, from its latest build, its tests and its freshness. |
| `last_build` | DbtCatalogLastBuild | no |  |
| `tests` | DbtCatalogTestCounts | yes |  |
| `freshness` | DbtFreshnessStatus | yes |  |
| `trend_7d` | number (double)[] | yes | Duration per day, the last 7 days; `null` for a day without a build. |
| `description` | string, nullable | no |  |
| `grain` | string, nullable | no |  |
| `unique_key` | string[], nullable | no |  |
| `partition` | string, nullable | no |  |
| `original_file_path` | string, nullable | no |  |
| `raw_sql_path` | string, nullable | no |  |
| `columns` | DbtCatalogColumn[] | yes |  |
| `published_table` | DbtPublishedTable | no |  |
| `last_7d` | DbtCatalogLast7d | yes |  |
| `in_release` | boolean | yes | `false`: the node is not in the release being looked at; only its history is left. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 409 | `manifest_unavailable` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/freshness`

Operation id: `get_catalog_node_freshness`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Freshness of a node

The current freshness and the lag over the last `days`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `node` | path | string | yes | dbt `unique_id`, URL-encoded |
| `env` | query | string (uuid) | yes | Environment id |
| `days` | query | integer (int32) | no | 1 to 180 (default 7) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtNodeFreshness`

| Field | Type | Required | Description |
|---|---|---|---|
| `current` | DbtFreshnessDto | yes |  |
| `points` | DbtFreshnessPoint[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 422 | `days_out_of_range` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/history`

Operation id: `get_catalog_node_history`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Runs and cost of a node

Per-day points for the Cost chart (cost is build time) and the runs of the node, newest first. History is kept 180 days.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `node` | path | string | yes | dbt `unique_id`, URL-encoded |
| `env` | query | string (uuid) | yes | Environment id |
| `days` | query | integer (int32) | no | 1 to 180 (default 30) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtNodeHistory`

| Field | Type | Required | Description |
|---|---|---|---|
| `points` | DbtTrendPoint[] | yes | Per day, for the Cost chart (cost is build time). |
| `runs` | DbtRunModel[] | yes | Per run, newest first. |
| `next_cursor` | string, nullable | no |  |
| `releases` | DbtHistoryRelease[] | yes | The vertical lines of the chart. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 422 | `days_out_of_range` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/catalog/nodes/{node}/tests`

Operation id: `get_catalog_node_tests`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Tests of a node

The tests attached to the node with their last result and history.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `node` | path | string | yes | dbt `unique_id`, URL-encoded |
| `env` | query | string (uuid) | yes | Environment id |
| `days` | query | integer (int32) | no | 1 to 180 (default 30) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtNodeTests`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtNodeTest[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 422 | `days_out_of_range` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests`

Operation id: `list_change_requests`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List pull requests

Most recently updated first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `status` | query | DbtChangeRequestStatus | no | Only this status |
| `branch` | query | string | no | Only this head branch |
| `mine` | query | boolean | no | Only the caller's own |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtChangeRequestPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtChangeRequestDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 409 | `git_host_not_connected` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests`

Operation id: `create_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Open a pull request

Opens a pull request on the git host from a branch that is already on the remote, stores the pull request and queues CI.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateChangeRequestRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `branch` | string | yes |  |
| `base` | string, nullable | no | Defaults to the project's default branch. |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `draft` | boolean, nullable | no |  |

**Response 201 (application/json)**: `DbtChangeRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |

| Status | Meaning |
|---|---|
| 201 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 409 | `git_host_not_connected` or `change_request_exists` |
| 422 | `branch_not_on_remote`, `base_equals_head`, `branch_without_commits` or `protected_branch` |
| 500 | Internal error |
| 502 | `git_host_error` or `git_host_unreachable` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{cr}/issues`

Operation id: `issues_of_pull_request`. Auth: Session cookie. Forbidden (403): Missing dbt:read, dbt:plan:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List the issues a pull request links

The issues linked to a pull request of this dbt project, each with whether its link comes from the description (which cannot be unticked). `can_edit` says whether the caller may link or unlink from here. Needs `dbt:plan:read` and `dbt:cr:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | dbt project id |
| `cr` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningIssueLinkList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPlanningIssueLink[] | yes |  |
| `can_edit` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid project id or pull request number (`invalid_input`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:plan:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | No such pull request in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}`

Operation id: `get_change_request`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Get a pull request

The pull request with the newest page of its timeline.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtChangeRequestDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |
| `timeline` | DbtCrEventPage | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}`

Operation id: `update_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Edit a pull request

Title, description and draft flag; the change goes to the host too. Its author, or `dbt:manage`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateChangeRequestRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string, nullable | no |  |
| `description` | string, nullable | no |  |
| `draft` | boolean, nullable | no |  |
| `expected_title` | string, nullable | no | The title the caller edited from. Sent with a change, a different current title on the host refuses it with `change_request_text_stale`. |
| `expected_description` | string, nullable | no | The same for the description. |
| `design` | string, nullable | no | The `name` of the design to link; `null` unlinks; absent leaves it as it is. |

**Response 200 (application/json)**: `DbtChangeRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `change_request_merged` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs`

Operation id: `list_ci_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List CI runs

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCiRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCiRunDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs`

Operation id: `create_ci_run`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:ci:run, or the dbt module is disabled for this workspace.

Run CI again

Queues a run on the current head. 409 `ci_in_progress` when one is queued or running on it, `ci_not_configured` without a CI environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 202 (application/json)**: `DbtCiRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `change_request` | integer (int32) | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `trigger` | DbtCiTrigger | yes |  |
| `status` | DbtCiRunStatus | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `schema` | string | yes | `ci_&lt;project8>_&lt;n>`. |
| `baseline` | DbtCiBaseline | no |  |
| `checks` | DbtCiCheckDto[] | yes |  |
| `status_publish` | DbtStatusPublishState | yes | Whether the commit statuses reached the host. |
| `error` | string, nullable | no | Why the run ended `errored`, one line. |

| Status | Meaning |
|---|---|
| 202 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:ci:run, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `ci_in_progress` or `ci_not_configured` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}`

Operation id: `get_ci_run`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Get a CI run

The run with its checks.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `run` | path | string (uuid) | yes | CI run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCiRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `change_request` | integer (int32) | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `trigger` | DbtCiTrigger | yes |  |
| `status` | DbtCiRunStatus | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `schema` | string | yes | `ci_&lt;project8>_&lt;n>`. |
| `baseline` | DbtCiBaseline | no |  |
| `checks` | DbtCiCheckDto[] | yes |  |
| `status_publish` | DbtStatusPublishState | yes | Whether the commit statuses reached the host. |
| `error` | string, nullable | no | Why the run ended `errored`, one line. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request or run not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}/cancel`

Operation id: `cancel_ci_run`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:ci:run, or the dbt module is disabled for this workspace.

Cancel a CI run

Cancels a queued or running run.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `run` | path | string (uuid) | yes | CI run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCiRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `change_request` | integer (int32) | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `trigger` | DbtCiTrigger | yes |  |
| `status` | DbtCiRunStatus | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `schema` | string | yes | `ci_&lt;project8>_&lt;n>`. |
| `baseline` | DbtCiBaseline | no |  |
| `checks` | DbtCiCheckDto[] | yes |  |
| `status_publish` | DbtStatusPublishState | yes | Whether the commit statuses reached the host. |
| `error` | string, nullable | no | Why the run ended `errored`, one line. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:ci:run, or the dbt module is disabled for this workspace |
| 404 | Pull request or run not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/ci-runs/{run}/checks/{check}/log`

Operation id: `ci_check_log`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Log of a CI check

The check's log, redacted.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `run` | path | string (uuid) | yes | CI run id |
| `check` | path | string | yes | Check name: parse, lint, impact, slim-build or tests |
| `workspace` | path | string | yes |  |

**Response 200 (text/plain)**: `string`

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request, run, check or log not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/classification`

Operation id: `raise_classification`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Raise the class of a pull request

Needs `dbt:policy:manage`. Only `model_extending` is accepted: a class is raised, never lowered (422 `classification_downgrade`). Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRaiseClassificationRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `class` | DbtChangeClass | yes |  |
| `reason` | string | yes |  |

**Response 200 (application/json)**: `DbtCrClassification`

| Field | Type | Required | Description |
|---|---|---|---|
| `class` | DbtChangeClass | yes |  |
| `reasons` | string[] | yes | `public_model_added:&lt;name>`, `source_added:&lt;s>`, `grain_changed:&lt;m>`, `contract_changed:&lt;m>`. |
| `computed_for_head` | string | yes |  |
| `overridden_to` | DbtChangeClass | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 422 | `classification_downgrade` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/close`

Operation id: `close_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Close a pull request

Closes the pull request on the host. Its author, or `dbt:manage`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtChangeRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `change_request_merged` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments`

Operation id: `create_cr_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Comment on a pull request

A plain comment, kept in Egret; it is not sent to the git host, does not count for the merge gate and changes no review. At most 10,000 characters, 2,000 comments per pull request and 30 comments a minute by this person (shared with issue comments). Allowed after merging and closing.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCrCommentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `body_md` | string | yes | Markdown, at most 10,000 characters. |

**Response 201 (application/json)**: `DbtCrEvent`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | string | yes |  |
| `actor` | DbtUserRef | no |  |
| `data` | object | yes | Kind-specific details (a sha, a check name, a reason); never a secret. |
| `at` | string (date-time) | yes |  |
| `comment` | DbtCrComment | no |  |
| `review` | DbtCrTimelineReview | no |  |
| `mentions` | DbtPlanningPerson[] | no | People named in the comment; empty for every other kind. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `plan_limit_reached` (2,000 comments) |
| 422 | `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`), or `plan_person_not_allowed` |
| 429 | More than 30 comments a minute by this person |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/people`

Operation id: `list_cr_mention_people`. Auth: Session cookie. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Search people to mention in a pull request

At most 10 active members who can open the pull request. `q` (at most 100 characters) matches the shown name only. Needs what writing a comment needs.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `q` | query | string | no | Search text (at most 100 characters) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanningPersonList`

| Field | Type | Required | Description |
|---|---|---|---|
| `people` | DbtPlanningPerson[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/{comment}`

Operation id: `update_cr_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or 403 `plan_not_author`.

Edit a pull request comment

Only the author may edit a comment; anyone else is 403 `plan_not_author`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `comment` | path | string (uuid) | yes | Comment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCrCommentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `body_md` | string | yes | Markdown, at most 10,000 characters. |

**Response 200 (application/json)**: `DbtCrEvent`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | string | yes |  |
| `actor` | DbtUserRef | no |  |
| `data` | object | yes | Kind-specific details (a sha, a check name, a reason); never a secret. |
| `at` | string (date-time) | yes |  |
| `comment` | DbtCrComment | no |  |
| `review` | DbtCrTimelineReview | no |  |
| `mentions` | DbtPlanningPerson[] | no | People named in the comment; empty for every other kind. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or 403 `plan_not_author` |
| 404 | No such pull request or comment |
| 422 | `plan_text_too_long` or `plan_too_many` (`details.field`, `details.max`), or `plan_person_not_allowed` |
| 429 | More than 30 comments a minute by this person |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/comments/{comment}`

Operation id: `delete_cr_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or 403 `plan_not_author`.

Delete a pull request comment

The author or someone with `dbt:manage`; anyone else is 403 `plan_not_author`. The comment keeps its place without text.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `comment` | path | string (uuid) | yes | Comment id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or 403 `plan_not_author` |
| 404 | No such pull request or comment |
| 429 | More than 30 comment writes a minute by this person |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/commits`

Operation id: `list_cr_commits`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List the commits of a pull request

Read from the git host, oldest first, at most 250. Needs `dbt:cr:read`. 60 git host list requests a minute per person (shared with the branch list).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCommitList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCommit[] | yes |  |
| `truncated` | boolean | yes | The pull request has more commits than these. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `git_host_not_connected` |
| 422 | `git_host_unauthorized` |
| 429 | Too many requests |
| 502 | `git_host_error` or `git_host_unreachable` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/data-diff`

Operation id: `get_data_diff`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:cr:read, or the dbt module is disabled for this workspace.

Data diff of a pull request

Counts only, never values. The latest CI run on the head, or `run`. A column that is masked for the caller answers `null` with `masked: true`; a model with a row filter answers its row counts and schema only.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `run` | query | string (uuid) | no | CI run id; default the latest on the head |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDataDiff`

| Field | Type | Required | Description |
|---|---|---|---|
| `ci_run_id` | string (uuid) | yes |  |
| `head_sha` | string | yes |  |
| `status` | DbtCheckStatus | yes |  |
| `baseline` | DbtCiBaseline | no |  |
| `compared` | integer (int32) | yes |  |
| `changed` | integer (int32) | yes |  |
| `skipped` | integer (int32) | yes |  |
| `models` | DbtDataDiffModel[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` or `data_diff_not_found` |
| 409 | `data_diff_running` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/diff`

Operation id: `get_cr_diff`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Unified diff of one file

At most 256 KiB per file; a binary or larger file answers `too_large` with a link to the host. 404 `file_not_in_diff` when the path is not part of the pull request.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `path` | query | string | yes | Path of the file, as listed by `/files`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrDiff`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `language` | string | yes |  |
| `patch` | string, nullable | no | Unified patch; null when the file is binary or too large. |
| `truncated` | boolean | yes |  |
| `too_large` | boolean | yes |  |
| `host_url` | string, nullable | no | The host's page for the file, when the patch is not served. |
| `base_sha` | string, nullable | no |  |
| `head_sha` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found, or `file_not_in_diff` |
| 409 | `review_head_changed`: the host has a newer head, now taken in; reload |
| 500 | Internal error |
| 502 | `git_host_unreachable`, `git_host_unauthorized` or `git_host_error` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/files`

Operation id: `list_cr_files`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Files changed by a pull request

From the host, cached by head. At most 3000 files; beyond that `truncated` is true.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrFiles`

| Field | Type | Required | Description |
|---|---|---|---|
| `head_sha` | string | yes |  |
| `files` | DbtCrFile[] | yes |  |
| `truncated` | boolean | yes | The host lists at most 3000 files. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 409 | `review_head_changed`: the host has a newer head, now taken in; reload |
| 500 | Internal error |
| 502 | `git_host_unreachable`, `git_host_unauthorized` or `git_host_error` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/gate`

Operation id: `get_gate`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Merge gate of a pull request

One answer to why the pull request cannot be merged yet and what to do. Evaluated from the database; the changed files are loaded from the git host once per head when no snapshot exists yet, so owner rules never wait for the Files tab.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtMergeGate`

| Field | Type | Required | Description |
|---|---|---|---|
| `head_sha` | string | yes |  |
| `evaluated_at` | string (date-time) | yes |  |
| `can_merge` | boolean | yes |  |
| `classification` | DbtCrClassification | yes |  |
| `policy` | DbtGatePolicy | yes |  |
| `next_step` | DbtGateNextStep | no |  |
| `requirements` | DbtGateRequirement[] | yes | Fixed order; `unmet` and `blocked` first. |
| `methods` | DbtGateMethods | yes |  |
| `viewer` | DbtGateViewer | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/manifest-diff`

Operation id: `get_manifest_diff`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

dbt-level diff of a pull request

Per model: columns added, removed or changed, materialization, grain, unique key, access, contract and checksum. Uses the same manifest parse as the plan; 404 `plan_not_ready` until the impact check has run.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtManifestDiff`

| Field | Type | Required | Description |
|---|---|---|---|
| `head_sha` | string | yes |  |
| `baseline` | DbtCiBaseline | no |  |
| `models` | DbtManifestModelDiff[] | yes |  |
| `sources_added` | string[] | yes |  |
| `sources_removed` | string[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found, or `plan_not_ready` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/merge`

Operation id: `merge_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:merge (or `override_disabled` / `self_override`), or the dbt module is disabled for this workspace.

Merge a pull request

Needs the gate satisfied at `head_sha`, or a valid `override`. 409 `merge_head_changed`, `gate_not_satisfied` (the body carries the gate), `merge_conflict`, `merge_blocked_by_host`, `merge_in_progress`, `change_request_not_open`; 422 `merge_method_not_allowed`; 403 `override_disabled` or `self_override`; 400 `override_reason_required`. Audited, with a snapshot of the gate.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtMergeRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `method` | DbtMergeMethod | no |  |
| `head_sha` | string | yes | The head the caller saw; a different current head is 409 `merge_head_changed`. |
| `commit_title` | string, nullable | no | Default `"&lt;title> (#&lt;n>)"`, so a release can still read the pull request number. |
| `commit_message` | string, nullable | no |  |
| `override` | DbtMergeOverride | no |  |

**Response 200 (application/json)**: `DbtMergeResult`

| Field | Type | Required | Description |
|---|---|---|---|
| `merged_sha` | string | yes |  |
| `method` | DbtMergeMethod | yes |  |
| `overridden` | boolean | yes | The merge went through an override. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `override_reason_required` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:merge (or `override_disabled` / `self_override`), or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 409 | `gate_not_satisfied` (body has the gate), `merge_head_changed`, `merge_conflict`, `merge_blocked_by_host`, `merge_in_progress` or `change_request_not_open` |
| 422 | `merge_method_not_allowed` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/plan`

Operation id: `change_request_plan`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Plan of a pull request

What the change would rebuild, from the manifest diff of its head against the baseline. 404 `plan_not_ready` until the `impact` check has run.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPlanDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `head_sha` | string | yes |  |
| `baseline` | DbtCiBaseline | no |  |
| `summary` | DbtPlanSummary | yes |  |
| `models` | DbtPlanModel[] | yes |  |
| `downstream` | DbtPlanDownstream[] | yes |  |
| `exposures` | DbtPlanExposure[] | yes |  |
| `sources_changed` | string[] | yes |  |
| `cost_estimate` | object | no | Always `null` in P4.2 (no reliable estimate); see `prod_last_duration_s`. |
| `classification` | DbtCrClassification | no |  |
| `data_diff_summary` | DbtDataDiffSummary | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` or `plan_not_ready` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/preview`

Operation id: `preview_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `preview_forbidden`.

Preview a model's data

A few rows of a model built by the latest passed CI run, read from the CI schema. Off unless `dbt.preview_enabled` is on (404 otherwise). Refused with `preview_forbidden` (and audited as `dbt_cr:preview_denied`) when the caller has no Read on the published name `&lt;target_schema>.&lt;model>` (a model never published: on the target schema) or when a mask or row filter could apply, since the rows are read as the CI run-as account. An engine timeout is 504 `preview_timeout`; any other engine failure 409 `preview_failed`. A project whose engine is not Trino (StarRocks has no SQL executor yet) is 400 `invalid input`, before any SQL is sent.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCrPreviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `model` | string | yes | Name of a model built by the pull request's latest passed CI run. |
| `limit` | integer (int32), nullable | no | 1 to 100 (default 20). |

**Response 200 (application/json)**: `DbtCrPreviewDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | DbtCrPreviewColumn[] | yes |  |
| `rows` | object[][] | yes |  |
| `truncated` | boolean | yes |  |
| `schema` | string | yes |  |
| `ci_run_id` | string (uuid) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid input: a limit outside 1..=100, or the project's engine is not one SQL can be sent to yet (StarRocks) |
| 401 | Not authenticated |
| 403 | `preview_forbidden` |
| 404 | `change_request_not_found`, `model_not_built`, or the preview is switched off (`dbt.preview_enabled`) |
| 409 | `ci_not_ready`, or `preview_failed` (the engine failed the read) |
| 500 | Internal error |
| 504 | `preview_timeout`: the engine did not answer in time |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/read`

Operation id: `read_cr`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Mark a pull request as read

Marks the caller's own notices of this pull request (mentions and review requests) as read, so that no mail follows for them. Changes nothing anybody else sees.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Marked |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reopen`

Operation id: `reopen_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Reopen a pull request

409 `change_request_merged` for a merged one. Its author, or `dbt:manage`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtChangeRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 409 | `change_request_merged` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers`

Operation id: `list_cr_reviewers`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Reviewers of a pull request

The people asked to review, the `user:` owners a policy rule requires for the current head, and anyone who reviewed. `state` counts reviews of the current head only. Never carries an email address.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrReviewers`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCrReviewer[] | yes |  |
| `can_edit` | boolean | yes | The caller may change who is asked. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers`

Operation id: `set_cr_reviewers`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Ask people to review a pull request

Replaces the set of asked people, at most 10. Each new one must be an active member who can open the pull request and holds `dbt:review`, and is not its author. People a policy rule requires stay listed whatever is sent. Changes nothing in the merge gate. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSetCrReviewersRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `user_ids` | string (uuid)[] | yes |  |

**Response 200 (application/json)**: `DbtCrReviewers`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCrReviewer[] | yes |  |
| `can_edit` | boolean | yes | The caller may change who is asked. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 409 | `change_request_not_open` |
| 422 | `plan_person_not_allowed` or `plan_too_many` |
| 429 | More than 30 comment and reviewer writes a minute by this person |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviewers/candidates`

Operation id: `list_cr_reviewer_candidates`. Auth: Session cookie. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace.

Who can be asked to review

At most 10 active members who can open the pull request and hold `dbt:review`, without its author. `q` matches the shown name only.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `q` | query | string | no | Part of the shown name. Email addresses are never searched. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrReviewerCandidates`

| Field | Type | Required | Description |
|---|---|---|---|
| `people` | DbtPlanningPerson[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:cr:create, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews`

Operation id: `list_reviews`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

List reviews of a pull request

Newest first. Stale and dismissed reviews are included, with `not_counted_reason`, so the UI can say why a review does not count toward the gate.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrReviewList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCrReview[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews`

Operation id: `submit_review`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:cr:read or dbt:review, or the dbt module is disabled for this workspace.

Approve, request changes or comment

`head_sha` is required and must be the current head: 409 `review_head_changed` otherwise. `request_changes` needs a `body`. The author cannot approve or request changes on their own pull request (403 `self_review`). A new review by the same person on the same head replaces the old one. 409 `change_request_not_open` once merged or closed.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSubmitReviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `verdict` | DbtReviewVerdict | yes |  |
| `body` | string, nullable | no | Required for `request_changes`. |
| `head_sha` | string | yes | The commit the reviewer is looking at. It must be the pull request's current head, otherwise the answer is 409 `review_head_changed`. |

**Response 200 (application/json)**: `DbtCrReview`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `verdict` | DbtReviewVerdict | yes |  |
| `state` | DbtReviewState | yes |  |
| `reviewer` | DbtReviewer | yes |  |
| `source` | DbtReviewSource | yes |  |
| `head_sha` | string | yes | The commit the reviewer looked at. |
| `body` | string, nullable | no |  |
| `submitted_at` | string (date-time) | yes |  |
| `dismissed_by` | DbtUserRef | no |  |
| `dismiss_reason` | string, nullable | no |  |
| `counts_toward_gate` | boolean | yes |  |
| `not_counted_reason` | DbtReviewNotCounted | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation`: missing body for request_changes |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:cr:read or dbt:review, or the dbt module is disabled for this workspace |
| 404 | Pull request not found |
| 409 | `review_head_changed` or `change_request_not_open` |
| 500 | Internal error |
| 502 | `approve` only: the host could not be asked for the head |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/reviews/{review}/dismiss`

Operation id: `dismiss_review`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read, dbt:review (and dbt:policy:manage for another person's review), or the dbt module is disabled for this workspace.

Dismiss a review

`reason` is required. The review's author can withdraw their own; dismissing someone else's needs `dbt:policy:manage`. The review stays in the history. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `review` | path | string (uuid) | yes | Review id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtDismissReviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `reason` | string | yes |  |

**Response 200 (application/json)**: `DbtCrReview`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `verdict` | DbtReviewVerdict | yes |  |
| `state` | DbtReviewState | yes |  |
| `reviewer` | DbtReviewer | yes |  |
| `source` | DbtReviewSource | yes |  |
| `head_sha` | string | yes | The commit the reviewer looked at. |
| `body` | string, nullable | no |  |
| `submitted_at` | string (date-time) | yes |  |
| `dismissed_by` | DbtUserRef | no |  |
| `dismiss_reason` | string, nullable | no |  |
| `counts_toward_gate` | boolean | yes |  |
| `not_counted_reason` | DbtReviewNotCounted | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, dbt:review (and dbt:policy:manage for another person's review), or the dbt module is disabled for this workspace |
| 404 | Pull request or review not found (`review_not_found`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/sync`

Operation id: `sync_change_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Sync a pull request now

Reads the pull request from the host and updates state, head, mergeable, title and description.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtChangeRequestDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | The pull request number on the host (also the `#N` in squash commits and in `DbtReleaseDto.change_requests`). |
| `title` | string | yes |  |
| `description` | string, nullable | no |  |
| `status` | DbtChangeRequestStatus | yes |  |
| `draft` | boolean | yes |  |
| `head_branch` | string | yes |  |
| `base_branch` | string | yes |  |
| `head_sha` | string | yes |  |
| `base_sha` | string, nullable | no |  |
| `host` | DbtCrHost | yes |  |
| `author` | DbtCrAuthor | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `merged_at` | string (date-time), nullable | no |  |
| `merged_sha` | string, nullable | no |  |
| `closed_at` | string (date-time), nullable | no |  |
| `closed_by` | DbtUserRef | no |  |
| `ci` | DbtCrCi | yes |  |
| `schema` | DbtCrSchema | yes |  |
| `sync` | DbtCrSync | yes |  |
| `release_ids` | string (uuid)[] | yes | Releases that contain this pull request (after it merged). |
| `viewer_can` | DbtCrViewerCan | yes | What the caller may do with a pull request right now. |
| `design` | DbtDesignRefDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |
| 502 | `git_host_error` or `git_host_unreachable` |

## GET `/api/ws/{workspace}/dbt/projects/{id}/change-requests/{n}/timeline`

Operation id: `change_request_timeline`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Pull request timeline

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `n` | path | integer (int32) | yes | Pull request number (the number on the host) |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCrEventPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtCrEvent[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | `change_request_not_found` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/ci-settings`

Operation id: `get_ci_settings`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Get the project's CI settings

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtCiSettings`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid), nullable | no | Where CI runs: its engine, catalog and run-as principal. `null` until chosen. |
| `defer_environment_id` | string (uuid), nullable | no | Whose release manifest is the baseline; defaults to the production environment. |
| `no_baseline` | DbtCiNoBaseline | yes |  |
| `vars` | object | yes | dbt `--vars` for CI runs (for example a limit on the data a CI build reads). |
| `max_concurrent` | integer (int32) | yes | Concurrent CI runs per project (default 2). |
| `stale_days` | integer (int32) | yes | Days a pull request may idle before its CI schema is dropped (default 14). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/ci-settings`

Operation id: `put_ci_settings`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Update the project's CI settings

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCiSettings`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid), nullable | no | Where CI runs: its engine, catalog and run-as principal. `null` until chosen. |
| `defer_environment_id` | string (uuid), nullable | no | Whose release manifest is the baseline; defaults to the production environment. |
| `no_baseline` | DbtCiNoBaseline | yes |  |
| `vars` | object | yes | dbt `--vars` for CI runs (for example a limit on the data a CI build reads). |
| `max_concurrent` | integer (int32) | yes | Concurrent CI runs per project (default 2). |
| `stale_days` | integer (int32) | yes | Days a pull request may idle before its CI schema is dropped (default 14). |

**Response 200 (application/json)**: `DbtCiSettings`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid), nullable | no | Where CI runs: its engine, catalog and run-as principal. `null` until chosen. |
| `defer_environment_id` | string (uuid), nullable | no | Whose release manifest is the baseline; defaults to the production environment. |
| `no_baseline` | DbtCiNoBaseline | yes |  |
| `vars` | object | yes | dbt `--vars` for CI runs (for example a limit on the data a CI build reads). |
| `max_concurrent` | integer (int32) | yes | Concurrent CI runs per project (default 2). |
| `stale_days` | integer (int32) | yes | Days a pull request may idle before its CI schema is dropped (default 14). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `validation` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/deployments`

Operation id: `list_deployments`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

List dbt deployments

History, newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `environment` | query | string (uuid) | no | Only this environment |
| `status` | query | DbtDeploymentStatus[] | no | Repeat to filter by several statuses |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDeploymentPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtDeploymentDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}`

Operation id: `get_deployment`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

Get a dbt deployment

The deployment with its timeline: request, approvals, start, finish and error.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `dep` | path | string (uuid) | yes | Deployment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/approve`

Operation id: `approve_deployment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or `self_approval`, or the dbt module is disabled for this workspace.

Approve a dbt deployment

403 `self_approval` when the caller requested the deployment, or authored a commit of the release ("You authored a commit in this release, so you cannot approve it").

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `dep` | path | string (uuid) | yes | Deployment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or `self_approval`, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The deployment is not `pending_approval` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/cancel`

Operation id: `cancel_deployment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace.

Cancel a dbt deployment

While the deployment is `pending_approval` or `approved` (waiting for its `wait_minutes`), not once it is `deploying`. Allowed for the requester and for whoever holds `dbt:policy:manage`. A rollback cancels the deployments waiting in its environment the same way.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `dep` | path | string (uuid) | yes | Deployment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The deployment has already started, finished or been decided: it is not `pending_approval` or `approved` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/deployments/{dep}/reject`

Operation id: `reject_deployment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace.

Reject a dbt deployment

A `reason` is required: without one the answer is 400 `validation` ("A reason is required to reject"). 403 `self_approval` as for approving.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `dep` | path | string (uuid) | yes | Deployment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRejectDeploymentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `reason` | string | yes | Required: 1 to 1000 characters (400 `validation` otherwise). |

**Response 200 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The deployment is not `pending_approval` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/designs`

Operation id: `list_project_designs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

List designs of a project

Same filters as the workspace list, without `project`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `state` | query | string | no | Comma list of `draft`, `in_review`, `approved`, `rejected` |
| `owner` | query | string (uuid) | no | Only designs this user owns |
| `mine` | query | boolean | no | Only designs the caller wrote or owns |
| `needs_my_decision` | query | boolean | no | Only designs in review that the caller may approve or reject |
| `q` | query | string | no | Up to 100 characters; case-insensitive part of the name or title |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtDesignListItemDto[] | yes |  |
| `next_cursor` | string, nullable | yes |  |
| `counts` | DbtDesignCounts | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor`, or a malformed filter |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs`

Operation id: `create_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the dbt module is disabled for this workspace.

Create a design

A draft with revision 1 from the template (`pipeline`: six sections; `blank`: empty) or from `body_md`. `owners` defaults to the caller. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateDesignRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Slug, `^[a-z0-9][a-z0-9_-]\{0,62\}$`; `new` is reserved. Unique in the project. |
| `title` | string | yes | 1 to 200 characters. |
| `template` | DbtDesignTemplate | yes |  |
| `owners` | string (uuid)[], nullable | no | Workspace members, at most 10. Default: the caller. |
| `deadline` | string (date), nullable | no |  |
| `pipelines` | string[], nullable | no | Pipeline names, at most 50; free text. |
| `body_md` | string, nullable | no | Replaces the template text when present (up to 262144 bytes). |

**Response 201 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 409 | `design_exists` (`details.name`) |
| 422 | `design_invalid_name`, `design_invalid_title`, `design_deadline_invalid`, `design_too_many_items` (`details.field`); `design_owner_invalid` (`details.user_ids`); `design_body_too_large` (`details.max_bytes`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}`

Operation id: `get_design`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

Get a design

With `revision`, `body_md` and `content_sha` are those of that revision and every other field is current.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `revision` | query | integer (int32) | no | An older revision |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 404 | Project, `design_not_found` or `design_revision_not_found` |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}`

Operation id: `update_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor`.

Edit a design

Only in `draft` or `rejected`, by the author, an owner or `dbt:manage` holding `dbt:design:write`. Absent fields stay. A new revision is made only when the body changed. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateDesignRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `base_revision` | integer (int32) | yes | The `current_revision` the caller edited; another one is `design_stale`. |
| `title` | string, nullable | no |  |
| `body_md` | string, nullable | no |  |
| `owners` | string (uuid)[], nullable | no |  |
| `deadline` | string (date), nullable | no | `null` clears the deadline. |
| `pipelines` | string[], nullable | no |  |

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor` |
| 404 | Project or `design_not_found` |
| 409 | `design_stale` (`details.current_revision`, `current_sha`); `design_bad_state` |
| 422 | As for create |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}`

Operation id: `delete_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor`.

Delete a design

Only in `draft` or `rejected`, and only while no pull request links it. Revisions and comments go with it. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state`; `design_in_use` (`details.change_requests`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/approve`

Operation id: `approve_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:approve, or the module is disabled; `design_self_approval`.

Approve a design

`in_review` to `approved`. Not for the design's author nor for whoever submitted it (`design_self_approval`). `comment` (up to 2000 characters, `design_comment_too_long`) is saved as a comment. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtApproveDesignRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `comment` | string, nullable | no | Up to 2000 characters; saved as a comment. |

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:approve, or the module is disabled; `design_self_approval` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state` (`details.from`, `action`) |
| 422 | See the description |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/comments`

Operation id: `list_design_comments`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

List the comments of a design

Comments and events, oldest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignCommentPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtDesignCommentDto[] | yes |  |
| `next_cursor` | string, nullable | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 404 | Project or `design_not_found` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/comments`

Operation id: `create_design_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the dbt module is disabled for this workspace.

Comment on a design

Allowed in every state. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateDesignCommentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `body_md` | string | yes | 1 to 10000 characters. |

**Response 201 (application/json)**: `DbtDesignCommentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtDesignCommentKind | yes |  |
| `author` | DbtUserRef | yes |  |
| `event` | DbtDesignEvent | yes |  |
| `body_md` | string, nullable | yes |  |
| `data` | object | yes |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the dbt module is disabled for this workspace |
| 404 | Project or `design_not_found` |
| 422 | `design_comment_empty`, `design_comment_too_long` (`details.field`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/export`

Operation id: `export_design`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

Export a design as a file

The file text for `docs/designs/&lt;name>.md`: YAML front matter (`title`, `state`, `owners` as display names, `deadline`, `pipelines`, `revision`) and the current body. `file_sha` is the sha256 of `content_md` (front matter and body); it differs from the `content_sha` of the design detail, which hashes the normalized body only. Studio commits it to `path`; the API never writes to the repository.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignExportDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `content_md` | string | yes |  |
| `file_sha` | string | yes | sha256 of `content_md` (front matter and body). Not the `content_sha` of the design detail, which hashes the normalized body only. |
| `state` | DbtDesignState | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 404 | Project or `design_not_found` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/history`

Operation id: `list_design_history`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace.

History of a design

The events (created, edited, submitted, withdrawn, approved, rejected, reopened, linked and unlinked pull requests), newest first. Events about the content carry `revision` and `content_sha`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDesignHistoryPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtDesignHistoryItem[] | yes |  |
| `next_cursor` | string, nullable | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:read, or the dbt module is disabled for this workspace |
| 404 | Project or `design_not_found` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/reject`

Operation id: `reject_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:approve, or the module is disabled; `design_self_approval`.

Ask for changes on a design

`in_review` to `rejected` (shown as "Changes requested"). `reason` is required (`design_reason_required`, 422) and also saved as a comment. Not for the author nor the submitter (`design_self_approval`). Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRejectDesignRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `reason` | string | yes | 1 to 2000 characters; also saved as a comment. |

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:approve, or the module is disabled; `design_self_approval` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state` (`details.from`, `action`) |
| 422 | See the description |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/reopen`

Operation id: `reopen_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor`.

Reopen an approved design

`approved` to `draft`, by an editor of the design. The approval is gone, so pull requests that link the design no longer meet the design requirement of the merge gate (`change_requests` on the answer lists them). Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtDesignActionRequest`

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state` (`details.from`, `action`) |
| 422 | See the description |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/submit`

Operation id: `submit_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor`.

Submit a design for review

`draft` or `rejected` to `in_review`, by an editor of the design. The body must not be empty or the untouched template (`design_empty`, 422). Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtDesignActionRequest`

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state` (`details.from`, `action`) |
| 422 | See the description |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/designs/{name}/withdraw`

Operation id: `withdraw_design`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor`.

Withdraw a design from review

`in_review` to `draft`, by an editor of the design. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Design name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtDesignActionRequest`

**Response 200 (application/json)**: `DbtDesignDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `project_id` | string (uuid) | yes |  |
| `project_name` | string | yes |  |
| `name` | string | yes |  |
| `title` | string | yes |  |
| `state` | DbtDesignState | yes |  |
| `owners` | DbtUserRef[] | yes |  |
| `author` | DbtUserRef | yes |  |
| `deadline` | string (date), nullable | yes |  |
| `pipelines` | string[] | yes |  |
| `change_request_count` | integer (int32) | yes |  |
| `latest_change_request` | DbtDesignCrRef | yes |  |
| `current_revision` | integer (int32) | yes |  |
| `approved_revision` | integer (int32), nullable | yes |  |
| `needs_my_decision` | boolean | yes | The design is `in_review` and the caller may decide on it. |
| `updated_at` | string (date-time) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `body_md` | string | yes |  |
| `content_sha` | string | yes | sha256 (hex) of `body_md` after `\r\n` became `\n`. |
| `revision` | integer (int32) | yes | The revision of `body_md`: `current_revision`, or the one asked with `?revision=`. |
| `path` | string | yes | `docs/designs/&lt;name>.md`: where Studio commits the export. |
| `submitted_revision` | integer (int32), nullable | yes |  |
| `submitted_by` | DbtUserRef | yes |  |
| `approved_by` | DbtUserRef | yes |  |
| `approved_at` | string (date-time), nullable | yes |  |
| `rejected_reason` | string, nullable | yes |  |
| `rejected_by` | DbtUserRef | yes |  |
| `rejected_at` | string (date-time), nullable | yes |  |
| `change_requests` | DbtDesignCrRef[] | yes | Every pull request that links this design, newest first. |
| `viewer` | DbtDesignViewer | yes | What the caller may do with a design right now; the server decides, the UI never re-derives it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:design:write, or the module is disabled; `design_not_editor` |
| 404 | Project or `design_not_found` |
| 409 | `design_bad_state` (`details.from`, `action`) |
| 422 | See the description |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments`

Operation id: `list_environments`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

List dbt environments

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments`

Operation id: `create_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` is given, or the dbt module is disabled for this workspace.

Create dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateEnvironmentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Lowercase letters, digits and `_`, starting with a letter, up to 32 characters. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Defaults to the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string, nullable | no | Defaults to the project's dbt version. |
| `env_vars` | object, nullable | no | Names matching `*_TOKEN`, `*_SECRET`, `*_PASSWORD` (any case) or starting with `EGRET_` are refused (400): secrets are not environment variables. |
| `secret_env` | object, nullable | no | Variable name (`^[A-Z][A-Z0-9_]\{0,63\}$`, no `DBT_ENV_SECRET_` prefix) to the name of an existing workspace secret; at most 20. Needs the right to bind secrets (`secret:use`). An unknown secret is 422 `secret_not_found`. |
| `run_as` | DbtRunAs | no |  |

**Response 201 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` is given, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | An environment with this name exists, or the project already has a production environment (`production_environment_exists`) |
| 422 | `run_as` is not a principal egret manages for this workspace (`run_as_not_allowed`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `get_environment`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

Get dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `update_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` changes, or the dbt module is disabled for this workspace. While the environment has secrets attached (`secret_env`), every update needs the bind right (secret:use in this workspace, or the Platform secret:read): `code: secret_bind_forbidden` when it is missing..

Update dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateEnvironmentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `deployment_type` | DbtDeploymentType | no |  |
| `git_ref` | string, nullable | no | Replace the ref; to go back to the default branch send `clear_git_ref: true`. |
| `clear_git_ref` | boolean, nullable | no |  |
| `target_catalog` | string, nullable | no |  |
| `target_schema` | string, nullable | no |  |
| `dbt_version` | string, nullable | no |  |
| `env_vars` | object, nullable | no |  |
| `secret_env` | object, nullable | no | Replaces the whole map, like `env_vars`; `\{\}` clears it. Same rules as on create. |
| `run_as` | DbtRunAs | no |  |
| `engine_runtime` | boolean, nullable | no | Switch the scheduled pipelines of this environment to the Workflows engine (or back). Needs `dbt:environment:manage`; the hidden flows follow within the reconciler's period. |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` changes, or the dbt module is disabled for this workspace. While the environment has secrets attached (`secret_env`), every update needs the bind right... |
| 404 | Project or object not found |
| 409 | Name taken, or the project already has a production environment (`production_environment_exists`) |
| 422 | `run_as` is not a principal egret manages for this workspace (`run_as_not_allowed`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `delete_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or the dbt module is disabled for this workspace.

Delete dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | Jobs still run in or defer to the environment (`environment_has_jobs`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/access`

Operation id: `get_env_access`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

Who may deploy to an environment

The access list narrows `dbt:deploy` for one environment. An empty list (`restricted: false`) keeps the old behaviour: everyone with `dbt:deploy` may request, approve and roll back. A non-empty list restricts each action to the principals whose row has the matching flag; a user matches by id, a group or role by name. Reading needs `dbt:read` and `dbt:release:read` (ws_admin by default), not `dbt:environment:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtEnvAccess`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid) | yes |  |
| `restricted` | boolean | yes | `false` when the list is empty: everyone with `dbt:deploy` may deploy here. |
| `items` | DbtEnvAccessItem[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/access`

Operation id: `put_env_access`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Replace the access list of an environment

Replaces the whole list. An empty `items` lifts the restriction. 400 for a duplicate principal, a row with no right, an unknown user, role or group, or more than 200 rows. Audited as `dbt_environment:access_set`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPutEnvAccessRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtEnvAccessPut[] | yes |  |

**Response 200 (application/json)**: `DbtEnvAccess`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid) | yes |  |
| `restricted` | boolean | yes | `false` when the list is empty: everyone with `dbt:deploy` may deploy here. |
| `items` | DbtEnvAccessItem[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/assets/{name}/partitions`

Operation id: `asset_partitions`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Publish history of an asset

The partitions of the asset the environment has, newest publication first; a republish updates its partition's entry. Works for an external asset and for one a pipeline publishes. Needs `dbt:read` and `dbt:run:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `name` | path | string | yes | Asset name |
| `limit` | query | integer (int32) | no | 1 to 500 (default 50) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtAssetPartitionList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtAssetPartitionDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found (also another workspace's) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/assets/{name}/publish`

Operation id: `publish_external_asset`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:asset:publish, or the dbt module is disabled for this workspace.

Publish a partition of an external asset

Records that the environment has this partition of the asset, then triggers the pipelines whose asset trigger it completes. A partition triggers each pipeline at most once, even if that run failed; a `condition:` trigger and a single `asset:` trigger follow the same once-per-partition dedupe. To run it again, use Rerun or Backfill for that partition. Republishing the same partition does not start downstream again; rerun or backfill the downstream pipeline to run it again. Idempotent per (environment, asset, partition): publishing again updates `published_at` and `published_by`, starts no pipeline again, and answers 202 as well. Send `\{\}` for an asset without partitions. If a listener fails...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `name` | path | string | yes | Asset name, `ext.` first |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPublishAssetRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `partition_key` | string, nullable | no | The partition being published, at most 200 characters, no control characters. Leave it out for an asset of a pipeline that is not partitioned (stored as `""`). |

**Response 202 (application/json)**: `DbtPublishAssetResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `asset` | string | yes |  |
| `partition_key` | string | yes | `""` when the asset has no partition. |
| `published_at` | string (date-time) | yes |  |
| `started_runs` | string (uuid)[] | yes | Runs this publication started, from asset triggers. Empty when none was ready, or when another publication of the same partition got there first. A listener that fails does not clear the runs other listeners started. |

| Status | Meaning |
|---|---|
| 202 | Accepted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:asset:publish, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found (also another workspace's), or the asset is not declared (`asset_unknown`) |
| 409 | `asset_not_external`: the name has no `ext.` prefix, so a pipeline publishes it |
| 422 | `partition_key_invalid`: over 200 characters or a control character |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/deployments`

Operation id: `create_deployment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace.

Deploy a release to an environment

Promote a release, or roll back to an earlier one. A `manual` policy makes the deployment `pending_approval`; a rollback skips approval. One open deployment per environment (`deploy_in_progress`): a promotion behind a `pending_approval` or `approved` one is refused, and the message of an `approved` one says when it activates and that it must be cancelled first. A rollback instead cancels such waiting deployments (reason `Cancelled by rollback to r&lt;N>`) and goes ahead; only a `deploying` one refuses it. A promotion inside a freeze window is refused (`freeze_window`); a rollback is not. Once active, the environment's jobs run on the release's commit from their next run, without cutting a run...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateDeploymentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `release_id` | string (uuid) | yes |  |
| `kind` | DbtDeploymentKind | yes |  |
| `note` | string, nullable | no |  |
| `confirm_adopt` | boolean, nullable | no | Must be `true` for the first deployment of a WAP environment whose tables were not adopted yet: the tables in the published schema are renamed into the release schema and the published names become views. Without it that deployment is... |
| `backfill` | DbtBackfillRange | no |  |
| `backfill_partitions` | integer (int32), nullable | no | Only says "this is a backfill". Its number is NOT trusted: without `backfill` the server cannot count the partitions and treats the deployment as a backfill over many, so a production deployment waits for an approval. Send `backfill`... |

**Response 201 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The environment already has a deployment `deploying`, `pending_approval` or `approved` and waiting (`deploy_in_progress`); a rollback is refused only for `deploying` |
| 423 | The environment is in a freeze window (`freeze_window`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/freshness/check`

Operation id: `check_freshness`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:job:run, and a place in the environment access list, or the dbt module is disabled for this workspace.

Check freshness now

Starts a run of `kind=freshness` in the environment; it shows in Runs and takes a workspace slot, not a pool. Audited as `dbt_freshness:check`. A source named without a rule is 409 `freshness_not_configured`; one check at a time per environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtFreshnessCheckRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `select` | string[], nullable | no | `unique_id`s to check; `null` is every source that has a policy. |

**Response 202 (application/json)**: `DbtFreshnessCheckResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `run_id` | string (uuid) | yes | A run of `kind=freshness`; it shows in Runs. |

| Status | Meaning |
|---|---|
| 202 | Accepted |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:job:run, and a place in the environment access list, or the dbt module is disabled for this workspace |
| 404 | Environment not found |
| 409 | `freshness_not_configured`, `freshness_check_running` or `not_pinned` |
| 500 | Internal error |
| 503 | `dbt_not_configured`: no job executor is configured on this server (`dbt.job_executor = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/pause`

Operation id: `pause_pipeline`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and pipeline:manage, or the dbt module is disabled for this workspace.

Pause a pipeline's triggers in an environment

Records that the pipeline's triggers are off in this environment, without deleting anything. Run now and backfills still work. Idempotent: pausing a paused pipeline keeps who and when. Send `\{\}` for no reason; a reason is cut at 200 characters. Audited as `dbt.pipeline.pause` when it changes the state.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `name` | path | string | yes | Pipeline name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPausePipelineRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `reason` | string, nullable | no | At most 200 characters. |

**Response 200 (application/json)**: `DbtPipelinePauseState`

| Field | Type | Required | Description |
|---|---|---|---|
| `paused` | boolean | yes |  |
| `paused_by` | DbtUserRef | no |  |
| `paused_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and pipeline:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `pipeline_not_deployed` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/resume`

Operation id: `resume_pipeline`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and pipeline:manage, or the dbt module is disabled for this workspace.

Resume a pipeline's triggers in an environment

Idempotent. Audited as `dbt.pipeline.resume` when it changes the state.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `name` | path | string | yes | Pipeline name |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPipelinePauseState`

| Field | Type | Required | Description |
|---|---|---|---|
| `paused` | boolean | yes |  |
| `paused_by` | DbtUserRef | no |  |
| `paused_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and pipeline:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `pipeline_not_deployed` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/pipelines/{name}/runs`

Operation id: `run_pipeline`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and pipeline:manage and dbt:job:run, or the dbt module is disabled for this workspace.

Run a pipeline now

Runs the copy stamped into the release the environment pins, never the branch. A production full refresh needs `confirm` equal to the pipeline name and is audited. A run that finds the pool full is `queued` with `waiting`. `vars` (only keys declared in `inputs`, typed as declared) and the `partition` key (as `egret_partition`) are given to every dbt step as one `--vars` JSON argument.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `name` | path | string | yes | Pipeline name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRunPipelineRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `partition` | string, nullable | no | `YYYY-MM-DD`; required when the pipeline has a partition, refused when it has none. |
| `full_refresh` | boolean, nullable | no | On `production` needs `confirm` equal to the pipeline name. Never set by a trigger. |
| `vars` | object, nullable | no | Only keys the pipeline declares in `inputs`; at most 16 KB. |
| `confirm` | string, nullable | no |  |

**Response 202 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid), nullable | no | `null` for a pipeline run (P4.4). |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `release_id` | string (uuid), nullable | no | The release the run executed (pinned by its environment when it started); `null` when the environment had none. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |
| `kind` | DbtRunKind | no |  |
| `pipeline` | string, nullable | no |  |
| `partition` | string, nullable | no | `YYYY-MM-DD`. |
| `backfill_id` | string (uuid), nullable | no |  |
| `retry_of` | string (uuid), nullable | no | The run this one reruns. |
| `env` | DbtEnvRef | no |  |
| `waiting` | DbtRunWaiting | no |  |
| `inputs` | DbtRunInputs | no |  |
| `models` | DbtRunModel[], nullable | no | Per-model results from `run_results.json`. Only on `GET .../runs/\{run\}`; `null` in lists. |
| `trigger` | DbtRunTrigger | no |  |
| `run_as` | string, nullable | no | The principal the run executed as. |
| `failing_since` | DbtFailingSince | no |  |
| `failed` | DbtRunFailed | no |  |
| `rerun` | DbtRerunState | no |  |

| Status | Meaning |
|---|---|
| 202 | Accepted |
| 400 | `kind_not_supported`: the pipeline file has a step the job runner cannot run yet |
| 401 | Not authenticated |
| 403 | Missing dbt:read and pipeline:manage and dbt:job:run, or the dbt module is disabled for this workspace |
| 404 | `pipeline_not_found` |
| 409 | `pipeline_not_deployed`, `pipeline_invalid`, `pipeline_overlap_skipped`, `partition_running` or `wap_build_refused`; `engine_runtime_required`: a step kind needs the engine runtime |
| 422 | `partition_required`, `partition_not_supported`, `partition_invalid`, `confirmation_required` or `invalid_vars` |
| 500 | Internal error |
| 503 | `dbt_not_configured`: no job executor is configured on this server (`dbt.job_executor = none`) |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/promotion-policy`

Operation id: `update_promotion_policy`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the policy is looser than the workspace floor (`policy_forbids`), or the dbt module is disabled for this workspace.

Change an environment's promotion policy

Replaces the policy. `allow_self_approval: true` is refused (400).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPromotionPolicy`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | DbtPromotionMode | yes |  |
| `source_env` | string (uuid), nullable | no | The environment whose release this one follows; `null` for the first environment. |
| `required_approvals` | integer (int32) | yes | 0 to 3. |
| `allow_self_approval` | boolean | yes | Always `false` in P4.1: the requester and the author of the release's commits cannot approve. The field is returned so clients can show it; sending `true` is a 400. |
| `wait_minutes` | integer (int32) | yes | Wait this long after approval before deploying. |
| `freeze_windows` | DbtFreezeWindow[] | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the policy is looser than the workspace floor (`policy_forbids`), or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy`

Operation id: `create_redeploy`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace.

Run the current release again through write-audit-publish

A `redeploy` deployment of the environment's current release: it builds every model into a fresh `&lt;schema>__r&lt;number>_&lt;build>` schema, audits it and only then points the published views at it. Readers keep seeing the previous data until the audit passes. Same permission, gate, approvals and one-open-deployment rule as a promotion; the deployment says `kind: redeploy` and the release it reruns in `release_id`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRedeployRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `note` | string, nullable | no |  |
| `confirm_adopt` | boolean, nullable | no | Must be `true` when the environment has not adopted its tables yet (as for a deployment). |

**Response 201 (application/json)**: `DbtDeploymentDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `from_release_id` | string (uuid), nullable | no | The release the environment ran before; `null` for its first deployment. |
| `kind` | DbtDeploymentKind | yes |  |
| `status` | DbtDeploymentStatus | yes |  |
| `note` | string, nullable | no |  |
| `required_approvals` | integer (int32) | yes |  |
| `requested_by` | DbtUserRef | no |  |
| `activates_at` | string (date-time), nullable | no | When an `approved` deployment goes live by itself (the last approval plus the policy's `wait_minutes`); `null` in every other status. Cancel it to stop it. |
| `viewer_can` | DbtDeploymentViewerCan | yes | What the caller may do with a deployment right now, by the rules the server enforces: permission, self-approval, authorship of the release's commits and the deployment's state. |
| `updated_at` | string (date-time) | yes |  |
| `phase` | DbtDeploymentPhase | no |  |
| `failed_phase` | DbtDeploymentPhase | no |  |
| `run_id` | string (uuid), nullable | no | The run that built the release schema (its log). |
| `wap` | DbtDeploymentWap | no |  |
| `timeline` | DbtDeploymentTimeline | yes | The steps of a deployment, in the order they happen; later ones are `null` until they do. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found |
| 409 | The environment does not use write-audit-publish (`wap_not_enabled`), has no current release (`wap_no_current_release`), needs `confirm_adopt` (`wap_adoption_required`) or already has an open deployment (`deploy_in_progress`) |
| 423 | The environment is in a freeze window (`freeze_window`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule`

Operation id: `get_schedule`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

Read the scheduled rerun of an environment

The environment's "Run again on a schedule": daily, weekly or hourly in a time zone, on or off, next run, last result, approval state and the last build duration. `schedule` is `null` when none is set yet. Only write-audit-publish environments can have one.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRedeployScheduleView`

| Field | Type | Required | Description |
|---|---|---|---|
| `schedule` | DbtRedeployScheduleDto | no |  |
| `last_build_seconds` | integer (int64), nullable | no | Duration in seconds of the last deployment build of this environment, when one finished. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule`

Operation id: `put_schedule`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, no deploy access to the environment, or not the owner (`schedule_not_owner`).

Create or change the scheduled rerun of an environment

Sets the schedule to daily, weekly or hourly at a local time in a time zone, on or off. Needs write-audit-publish on and a current release (`wap_not_enabled`, `wap_no_current_release`). Only the owner may change it (`schedule_not_owner`); somebody who may deploy takes it over first. Editing the form lapses an approval for the old form. Switching an existing schedule off works without write-audit-publish or a current release. Where a run to this environment needs approval the schedule waits for it; where none is needed it starts at its next firing.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRedeployScheduleRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `cadence` | DbtRedeployCadence | yes |  |
| `hour` | integer (int32), nullable | no |  |
| `minute` | integer (int32) | yes |  |
| `weekday` | integer (int32), nullable | no |  |
| `timezone` | string | yes |  |
| `enabled` | boolean | yes |  |

**Response 200 (application/json)**: `DbtRedeployScheduleView`

| Field | Type | Required | Description |
|---|---|---|---|
| `schedule` | DbtRedeployScheduleDto | no |  |
| `last_build_seconds` | integer (int64), nullable | no | Duration in seconds of the last deployment build of this environment, when one finished. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid schedule form or time zone |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, no deploy access to the environment, or not the owner (`schedule_not_owner`) |
| 404 | Project or environment not found |
| 409 | The environment does not use write-audit-publish (`wap_not_enabled`) or has no current release (`wap_no_current_release`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule/approve`

Operation id: `approve_schedule`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, no approve access to the environment, or `self_approval`.

Approve the scheduled rerun for the release and timing shown

A person who may approve deployments in the environment approves the schedule once; the runs after start by themselves. Nobody approves their own schedule where the policy forbids that for deployments (403 `self_approval`). 409 `schedule_not_waiting_approval` when no approval is needed or it is already approved. The body carries the release and timing the approver was shown; 409 `schedule_changed` when either is no longer current. An approval holds for that release and timing only.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRedeployApproveRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `release_id` | string (uuid) | yes |  |
| `cadence` | DbtRedeployCadence | yes |  |
| `hour` | integer (int32), nullable | no |  |
| `minute` | integer (int32) | yes |  |
| `weekday` | integer (int32), nullable | no |  |
| `timezone` | string | yes |  |

**Response 200 (application/json)**: `DbtRedeployScheduleView`

| Field | Type | Required | Description |
|---|---|---|---|
| `schedule` | DbtRedeployScheduleDto | no |  |
| `last_build_seconds` | integer (int64), nullable | no | Duration in seconds of the last deployment build of this environment, when one finished. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request body |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, no approve access to the environment, or `self_approval` |
| 404 | Project, environment or schedule not found |
| 409 | The release or timing changed (`schedule_changed`), the schedule is not waiting for approval (`schedule_not_waiting_approval`) or the environment has no current release (`wap_no_current_release`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/redeploy-schedule/take-over`

Operation id: `take_over`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:deploy, or no deploy access to the environment.

Take over the scheduled rerun of an environment

A person who may deploy to the environment becomes the owner of a schedule that is paused, or whose owner can no longer deploy (409 `schedule_not_paused` otherwise). The new owner's own approval no longer counts; the pause is cleared and the next run is recomputed.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRedeployScheduleView`

| Field | Type | Required | Description |
|---|---|---|---|
| `schedule` | DbtRedeployScheduleDto | no |  |
| `last_build_seconds` | integer (int64), nullable | no | Duration in seconds of the last deployment build of this environment, when one finished. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:deploy, or no deploy access to the environment |
| 404 | Project, environment or schedule not found |
| 409 | The schedule is not paused and its owner can still deploy (`schedule_not_paused`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/state`

Operation id: `environment_state`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

Get the state environments defer to

Metadata of the manifest of the newest successful run of the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentStateDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid) | yes |  |
| `run_id` | string (uuid) | yes |  |
| `at` | string (date-time) | yes |  |
| `git_sha` | string, nullable | no |  |
| `size` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | No successful run yet (`no_deferral_state`) |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/wap`

Operation id: `set_wap`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Turn write-audit-publish on or off for an environment

With WAP on, a deployment builds into `&lt;schema>__r&lt;release number>` and publishes `SECURITY DEFINER` views in `&lt;schema>`; the release schemas are denied to everyone but the environment's service account and platform admins. The first deployment after turning it on needs `confirm_adopt` (409 `wap_adoption_required`). Jobs that build models are stopped while it is on (`wap_build_refused`): turning it on returns them in `wap_stopped_jobs`. While a run that builds models is running it cannot be turned on (409 `wap_build_running`). Setting the value it already has is a no-op.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSetWapRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `enabled` | boolean | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `secret_env` | object | no | Secret environment: variable name to the NAME of a workspace secret. Runs get the value as `DBT_ENV_SECRET_&lt;NAME>`. Only the secret's name is returned here, never its value; the value is not in a log, an error or an audit event. |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `release_id` | string (uuid), nullable | no | The release the environment's jobs run on; `null` until one is deployed (jobs then run on the branch head, `not pinned`). |
| `promotion_policy` | DbtPromotionPolicy | yes | Also the body of `PATCH .../environments/\{env\}/promotion-policy` (needs `dbt:policy:manage`). |
| `wap` | DbtWapState | yes | Write-audit-publish state (P4.2). |
| `engine_runtime` | boolean | no | Scheduled pipelines of this environment run on the Workflows engine (R1.5). Off by default. |
| `state` | DbtEnvironmentState | no |  |
| `viewer_can` | DbtEnvViewerCan | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `has_redeploy_schedule` | boolean | no | A redeploy schedule is set on this environment, on or off. |
| `wap_stopped_jobs` | DbtWapStoppedJob[] | no | Jobs that build models and will be stopped now that safe publish is on; only the safe-publish switch response fills it. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid body |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/external-assets`

Operation id: `list_external_assets`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List the external assets of a project

Assets declared in the project that no pipeline step produces. `last_published_at` is the newest publication in any environment. Needs `dbt:read`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtExternalAssetList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtExternalAssetDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project not found (also a project of another workspace) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/external-assets`

Operation id: `create_external_asset`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace.

Declare an external asset

Declare the asset before anything publishes it or a pipeline waits for it. The name must start with `ext.` (`asset_name_invalid`). Needs `dbt:manage`. Audited as `dbt.external_asset.create`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateExternalAssetRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Must match `^ext\.[a-z0-9_][a-z0-9_.]\{0,126\}$` (`asset_name_invalid` otherwise). |
| `description` | string, nullable | no | At most 500 characters. Default empty. |

**Response 201 (application/json)**: `DbtExternalAssetDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | `ext.` followed by 1 to 127 of `a-z`, `0-9`, `_` and `.` (the first not a dot), so 5 to 131 characters in all. |
| `description` | string | yes |  |
| `created_at` | string (date-time) | yes |  |
| `last_published_at` | string (date-time), nullable | no | The newest publication of any partition of this asset in any environment of the project; `null` when nothing has published it. |

| Status | Meaning |
|---|---|
| 201 | Created |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found (also a project of another workspace) |
| 409 | `asset_exists` |
| 422 | `asset_name_invalid` |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/external-assets/{name}`

Operation id: `delete_external_asset`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace.

Delete an external asset

Removes the declaration and the partitions published for it in every environment of the project. A pipeline that still names it fails `validate` with `asset_unknown` at its next release. Needs `dbt:manage`. Audited as `dbt.external_asset.delete`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Asset name, `ext.` first |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project or asset not found (`asset_unknown`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/freshness`

Operation id: `list_freshness`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Freshness of every source and model with a policy

Sources with a freshness rule in the environment's release, worst first (error, warn, unknown, fresh). A rule nobody has checked yet is `unknown`; the state comes from the `sources.json` of runs.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | yes | Environment id |
| `status` | query | DbtFreshnessStatus[] | no | Repeat |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtFreshnessPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtFreshnessDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project or environment not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/freshness/snippet`

Operation id: `freshness_snippet`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace.

YAML snippet for a freshness rule

Returns where and what to write so Studio can insert it. Writes no file. Sources only (`loaded_at_field`); `action` is `replace` when the source already has a rule. `path` is the file of the source and `line` is not known.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtFreshnessSnippetRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `node` | string | yes |  |
| `warn_after_s` | integer (int64), nullable | no | Seconds, like `DbtFreshnessPolicy`; `null` for none. The generated YAML uses dbt's `\{count, period\}` (whole days, else whole hours, minutes, seconds). |
| `error_after_s` | integer (int64), nullable | no |  |
| `measure` | DbtFreshnessMeasure | yes | How the last load of a node is measured. |
| `column` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtFreshnessSnippet`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `line` | integer (int32), nullable | no |  |
| `yaml` | string | yes |  |
| `action` | DbtSnippetAction | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace |
| 404 | `node_not_found` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/git-host`

Operation id: `get_git_host`. Auth: Session cookie. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace.

Get the git host connection

The project's git host connection. Neither the token nor the webhook secret is returned. Needs `dbt:manage`, like changing it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitHostDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | DbtGitHostKind | yes |  |
| `api_base_url` | string, nullable | no | `null` for github.com. |
| `repo` | string | yes | `owner/name`, read from the project's repository URL. |
| `token_secret_id` | string (uuid) | yes |  |
| `webhook` | DbtGitHostWebhook | yes | The webhook the host calls. The secret is never shown here. |
| `status_publish` | DbtStatusPublish | yes | Whether egret can post commit statuses to the host. |
| `token_check` | DbtGitHostTokenCheck | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found or no connection |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/git-host`

Operation id: `put_git_host`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace.

Connect the git host

Needs `dbt:manage` (the git-host connection is not a change-request permission). Stores the connection and probes the host with the token. 422 `git_host_unauthorized`, 502 `git_host_unreachable`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPutGitHostRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | DbtGitHostKind | yes |  |
| `api_base_url` | string, nullable | no | For GitHub Enterprise; the host must pass the egress policy. Omit for github.com. |
| `token_secret_id` | string (uuid) | yes | A basic-auth workspace secret whose password is the token (fine-grained PAT: contents, pull requests and commit statuses read/write). |

**Response 200 (application/json)**: `DbtGitHostDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | DbtGitHostKind | yes |  |
| `api_base_url` | string, nullable | no | `null` for github.com. |
| `repo` | string | yes | `owner/name`, read from the project's repository URL. |
| `token_secret_id` | string (uuid) | yes |  |
| `webhook` | DbtGitHostWebhook | yes | The webhook the host calls. The secret is never shown here. |
| `status_publish` | DbtStatusPublish | yes | Whether egret can post commit statuses to the host. |
| `token_check` | DbtGitHostTokenCheck | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 422 | `git_host_unauthorized` or `repo_host_blocked` |
| 500 | Internal error |
| 502 | `git_host_unreachable` or `git_host_error` |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/git-host`

Operation id: `delete_git_host`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace.

Disconnect the git host

Needs `dbt:manage`. Open pull requests are kept and stop syncing (`sync.state = disconnected`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | No content |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/git-host/webhook-secret`

Operation id: `rotate_webhook_secret`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace.

Create or rotate the webhook secret

Needs `dbt:manage`. Returns the secret once. Calling it again rotates it; the previous secret stays valid for 10 minutes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtWebhookSecretDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `webhook_url` | string | yes |  |
| `secret` | string | yes | Shown this once: paste it into the host's webhook settings. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 409 | `git_host_not_connected` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/health`

Operation id: `project_health`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Health of a project in an environment

Failures, freshness, partitions and the slowest models of one day. An environment with no release answers 200 with empty lists.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | no | Environment id; default the production environment |
| `day` | query | string (date) | no | `YYYY-MM-DD` in the workspace time zone; default today |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtProjectHealth`

| Field | Type | Required | Description |
|---|---|---|---|
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid), nullable | no | `null`, with empty lists, when the environment has no release yet. |
| `day` | string (date) | yes |  |
| `timezone` | string | yes |  |
| `truncated_by_retention` | boolean | yes | `day` is older than the history kept: the lists are empty because of it. |
| `totals` | DbtHealthTotals | yes |  |
| `failures_preview` | DbtHealthFailure[] | yes | At most 5. |
| `failures_total` | integer (int32) | yes |  |
| `freshness` | DbtFreshnessDto[] | yes | Not-fresh first, at most 20. |
| `freshness_total` | integer (int32) | yes |  |
| `partitions` | DbtHealthPartitionRow[] | yes |  |
| `slowest` | DbtSlowModel[] | yes | At most 10. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 422 | `day_invalid` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/health/failures`

Operation id: `health_failures`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Failing nodes of a day

Every failing build, test failure and test warning of the day, one keyset page.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | no | Environment id; default the production environment |
| `day` | query | string (date) | no | `YYYY-MM-DD` in the workspace time zone; default today |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtHealthFailurePage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtHealthFailure[] | yes |  |
| `next_cursor` | string, nullable | no |  |
| `truncated_by_retention` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor` |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 422 | `day_invalid` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs`

Operation id: `list_jobs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace.

List dbt jobs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `environment` | query | string (uuid) | no | Only the jobs of this environment |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs`

Operation id: `create_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace. A job of an environment that has secrets attached needs the bind right (secret:use in this workspace, or the Platform secret:read): `code: secret_bind_forbidden` when it is missing..

Create dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `enabled` | boolean, nullable | no |  |
| `steps` | string[] | yes | 1 to 20 commands. Only `build`, `run`, `test`, `seed`, `snapshot`, `source freshness` and `compile`. |
| `generate_docs` | boolean, nullable | no |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32), nullable | no | Seconds, 60 to 86400. Default 3600. |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean, nullable | no |  |
| `on_overlap` | DbtOverlap | no |  |
| `notifications` | DbtJobNotifications | no |  |

**Response 201 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace. A job of an environment that has secrets attached needs the bind right (secret:use in this workspace, or the Platform secret:read): `code:... |
| 404 | Project or object not found |
| 409 | A job with this name exists in the project, or the job builds models in a safe-publish environment (`wap_build_refused`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs/validate-schedule`

Operation id: `validate_schedule`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Validate a job schedule

Checks a 5-field crontab in an IANA time zone and returns the next 5 start times. A schedule that would start a job more often than every 5 minutes is not valid.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtValidateScheduleRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `cron` | string | yes |  |
| `timezone` | string | yes |  |

**Response 200 (application/json)**: `DbtValidateScheduleResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `valid` | boolean | yes |  |
| `error` | string, nullable | no | Why it is not valid, for the field's error text. |
| `next_fire_times` | string (date-time)[] | yes | The next 5 start times in UTC; empty when not valid. |

| Status | Meaning |
|---|---|
| 200 | OK (check `valid`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `get_job`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace.

Get dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `update_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace. A job of an environment that has secrets attached needs the bind right (secret:use in this workspace, or the Platform secret:read): `code: secret_bind_forbidden` when it is missing..

Update dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `environment_id` | string (uuid), nullable | no |  |
| `enabled` | boolean, nullable | no |  |
| `steps` | string[], nullable | no |  |
| `generate_docs` | boolean, nullable | no |  |
| `defer_to` | DbtDeferTo | no |  |
| `clear_defer_to` | boolean, nullable | no |  |
| `timeout_s` | integer (int32), nullable | no |  |
| `schedule` | DbtJobSchedule | no |  |
| `clear_schedule` | boolean, nullable | no |  |
| `api_trigger` | boolean, nullable | no |  |
| `on_overlap` | DbtOverlap | no |  |
| `notifications` | DbtJobNotifications | no |  |

**Response 200 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace. A job of an environment that has secrets attached needs the bind right (secret:use in this workspace, or the Platform secret:read): `code:... |
| 404 | Project or object not found |
| 409 | A job with this name exists in the project, or the job builds models in a safe-publish environment (`wap_build_refused`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `delete_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Delete dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | Other jobs defer to this job (`job_is_deferred_to`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/run`

Operation id: `run_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:run (overriding `git_ref` or `steps` needs dbt:job:manage), or the dbt module is disabled for this workspace.

Run a dbt job now

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRunJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `git_ref` | string, nullable | no |  |
| `steps` | string[], nullable | no |  |

**Response 202 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid), nullable | no | `null` for a pipeline run (P4.4). |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `release_id` | string (uuid), nullable | no | The release the run executed (pinned by its environment when it started); `null` when the environment had none. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |
| `kind` | DbtRunKind | no |  |
| `pipeline` | string, nullable | no |  |
| `partition` | string, nullable | no | `YYYY-MM-DD`. |
| `backfill_id` | string (uuid), nullable | no |  |
| `retry_of` | string (uuid), nullable | no | The run this one reruns. |
| `env` | DbtEnvRef | no |  |
| `waiting` | DbtRunWaiting | no |  |
| `inputs` | DbtRunInputs | no |  |
| `models` | DbtRunModel[], nullable | no | Per-model results from `run_results.json`. Only on `GET .../runs/\{run\}`; `null` in lists. |
| `trigger` | DbtRunTrigger | no |  |
| `run_as` | string, nullable | no | The principal the run executed as. |
| `failing_since` | DbtFailingSince | no |  |
| `failed` | DbtRunFailed | no |  |
| `rerun` | DbtRerunState | no |  |

| Status | Meaning |
|---|---|
| 202 | Queued |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:run (overriding `git_ref` or `steps` needs dbt:job:manage), or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The job already has an active run and `on_overlap` is `skip` (`job_overlap_skipped`), or the run builds models in a safe-publish environment (`wap_build_refused`) |
| 500 | Internal error |
| 503 | `dbt_not_configured`: no job executor is configured on this server (`dbt.job_executor = none`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/runs`

Operation id: `list_job_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

List runs of a job

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `status` | query | DbtRunStatus[] | no | Repeat to filter by several statuses |
| `since` | query | string (date-time) | no | Queued at or after |
| `until` | query | string (date-time) | no | Queued before |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtRunDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines`

Operation id: `list_pipelines`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List pipelines of a project

Pipelines are the `pipelines/*.yml` files of the dbt repository at `ref`. `summary` counts what needs attention in `env`. `last_run` is filled only for a caller who also has `dbt:run:read`, like `GET /dbt/runs`; otherwise it is `null`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | query | string (uuid) | no | Environment id: status, last run and partitions are for it |
| `ref` | query | string | no | `release:&lt;n>` or `branch:&lt;name>`; default the release pinned in `env`, else the newest |
| `q` | query | string | no | Name contains |
| `status` | query | DbtPipelineStatus[] | no | Repeat; filters on the server so a cursor page stays complete |
| `trigger` | query | string | no | `schedule` or `asset` |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPipelinePage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPipelineListItem[] | yes |  |
| `next_cursor` | string, nullable | no |  |
| `summary` | DbtPipelineSummary | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/pipelines/convert`

Operation id: `convert_pipeline`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace.

Convert a pipeline between spec and yaml

Spec to yaml prints the canonical form and keeps no comments. Yaml to spec reports `has_comments`: the form editor then goes read-only. Send exactly one of `spec` and `yaml`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtConvertPipelineRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `spec` | DbtPipelineSpec | no |  |
| `yaml` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtConvertPipelineResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `yaml` | string, nullable | no | Set when the request carried a `spec`. |
| `spec` | DbtPipelineSpec | no |  |
| `has_comments` | boolean | yes | The yaml had comments. The form editor must go read-only: a round trip drops them. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Both or neither of `spec` and `yaml` |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 422 | `yaml_syntax`: the yaml does not parse |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines/legacy-flows`

Operation id: `legacy_flow_report`. Auth: Session cookie. Forbidden (403): Missing dbt:develop or workflow:read, or the dbt module is disabled for this workspace.

Report the workspace's own workflows against pipelines

Lists the workflows people wrote in this workspace that the caller may read (`workflow:read` on the flow itself, so a deny on a flow or its folder leaves it out; egret's hidden schedule flows and trashed flows are left out too) and says for each whether it maps to a pipeline: `mappable`, or `reasons` (stable `code`s: `source_invalid`, `flow_property_unsupported`, `error_handlers_unsupported`, `trigger_unsupported`, `trigger_option_unsupported`, `task_type_unsupported`, `flowable_unsupported`, `property_unsupported`, `retry_unsupported`, `template_unsupported`, `value_unsupported`, `sql_rows_unsupported`, `connection_unknown`). Read-only: no flow is changed and nothing is stored. The...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtLegacyFlowReport`

| Field | Type | Required | Description |
|---|---|---|---|
| `total` | integer (int32) | yes |  |
| `mappable` | integer (int32) | yes |  |
| `not_mappable` | integer (int32) | yes |  |
| `flows` | DbtLegacyFlow[] | yes |  |
| `truncated` | boolean | yes | True when the workspace has more flows than the report lists. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop or workflow:read, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |
| 503 | `dbt_not_configured`: the workflow engine is not part of this server |

## POST `/api/ws/{workspace}/dbt/projects/{id}/pipelines/legacy-flows/{flow}/export`

Operation id: `legacy_flow_export`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop or workflow:read (on the workspace or on this flow), or the dbt module is disabled for this workspace.

Export a workflow as a draft pipeline

Maps one workflow to a pipeline draft and returns it as `yaml` (a `pipelines/&lt;name>.yml` file) and `spec`, with what `validate` says about it in `errors` and `warnings`. A flow that cannot be mapped answers 200 with `mappable: false`, `reasons` and no draft. Nothing is stored, the flow is not changed or deleted, and no trigger other than the flow's own schedules is added. A draft is a starting point: an `egret.sql` task has no `catalog`, so the draft leaves it empty and `validate` reports it. The export is audited as `dbt.pipeline.legacy_flow_export` (ids and names, never the source). To use the draft, commit the file and deploy it as any pipeline (`pipeline:manage`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `flow` | path | string (uuid) | yes | Workflow id (from the report) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtLegacyFlowExport`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `mappable` | boolean | yes |  |
| `reasons` | DbtLegacyReason[] | yes |  |
| `notes` | string[] | yes |  |
| `yaml` | string, nullable | no | The draft as `pipelines/&lt;name>.yml`; null when not mappable. |
| `spec` | DbtPipelineSpec | no |  |
| `errors` | DbtPipelineIssue[] | yes | What `validate` says about the draft (a `catalog` still to fill in, a cron, a limit). The draft is a starting point: it can be invalid. |
| `warnings` | DbtPipelineIssue[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop or workflow:read (on the workspace or on this flow), or the dbt module is disabled for this workspace |
| 404 | Project or flow not found (a trashed flow, egret's own hidden flow and another workspace's flow are all not found) |
| 500 | Internal error |
| 503 | `dbt_not_configured`: the workflow engine is not part of this server |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines/selector-preview`

Operation id: `selector_preview`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Count the models a selector matches

Counts the models, seeds and snapshots a dbt selector matches in a stored manifest: the one of `ref`, else the release pinned to `env` (or, unpinned, its newest successful run), else the project's newest release. It never compiles: a ref with no manifest yet is 409. `branch:` is accepted for the default branch only. Supports names and globs, `tag:`, `path:`, `+x`, `x+`, `N+x`, `x+N` (N at most 20), `@x`, a space for union and a comma for intersection; any other method is 422 `selector_invalid`. A bare value is a model, seed or snapshot name (or a glob of one): a directory or package name such as `staging` matches 0, so use `path:`, and a value with a `.` (package, fqn or file name) is 422....

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `select` | query | string | no | dbt selector |
| `exclude` | query | string | no | dbt exclude selector |
| `ref` | query | string | no | `release:&lt;n>` or `branch:&lt;name>` |
| `env` | query | string (uuid) | no | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSelectorPreview`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer (int32) | yes |  |
| `models` | DbtSelectorModel[] | yes | At most 50. |
| `truncated` | boolean | yes |  |
| `source` | DbtPipelineSource | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `ref` is not `release:&lt;n>` or `branch:&lt;name>`, or `env` is not an id |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `manifest_unavailable`: no manifest for the ref yet |
| 422 | `selector_invalid`: a malformed selector, a method or value the preview does not count (a bare value with a `.`), or more than 100 parts |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines/step-types`

Operation id: `list_step_types`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List pipeline step types

Static, generated from the same schema as validation.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtStepTypeList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtStepTypeDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/pipelines/validate`

Operation id: `validate_pipeline`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace.

Validate a pipeline

Nothing is stored. Send exactly one of `spec` and `yaml`. `errors` and `warnings` carry stable `code`s (`egret-dbt-api::pipeline::issue_codes`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtValidatePipelineRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `spec` | DbtPipelineSpec | no |  |
| `yaml` | string, nullable | no |  |
| `ref` | string, nullable | no | Where selectors are counted: `release:&lt;n>` or `branch:&lt;name>`. |
| `env` | string (uuid), nullable | no |  |

**Response 200 (application/json)**: `DbtValidatePipelineResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `valid` | boolean | yes |  |
| `errors` | DbtPipelineIssue[] | yes |  |
| `warnings` | DbtPipelineIssue[] | yes |  |
| `graph` | DbtPipelineGraph | yes |  |
| `selector_matches` | object, nullable | no | By step id; `null` (with a `manifest_unavailable` warning) when the ref has no manifest. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Both or neither of `spec` and `yaml` |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}`

Operation id: `get_pipeline`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Get a pipeline

The file as `spec` and `source_yaml`, what the release compiled from it, and its state in each environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Pipeline name |
| `ref` | query | string | no | `release:&lt;n>` or `branch:&lt;name>` |
| `env` | query | string (uuid) | no | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPipelineDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `path` | string | yes |  |
| `ref` | string | yes |  |
| `sha` | string | yes | Blob sha of the file, to guard a later overwrite. |
| `spec` | DbtPipelineSpec | yes | `pipelines/&lt;name>.yml` as JSON. |
| `source_yaml` | string | yes |  |
| `has_comments` | boolean | yes | The file has comments that a form edit would drop. |
| `compiled` | DbtPipelineCompiled | no |  |
| `envs` | DbtPipelineEnvState[] | yes |  |
| `triggers_status` | DbtPipelineTriggerStatus[] | yes | For `env` when given, else for the first environment of `envs`. |
| `pool` | DbtPipelinePoolState | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | `pipeline_not_found` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/backfills`

Operation id: `create_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing `dbt:read`, `pipeline:backfill` or `dbt:job:run`; `select_override` without `pipeline:manage`; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Start a backfill

Needs the `plan_token` of a plan for the same request. Production: `confirm` equal to the pipeline name, and more than one partition to build waits for approval (`awaiting_approval`). A request without `mode` means `all`. If a partition was published (or built) since the plan, the token no longer matches and the answer is 409 `plan_stale`. A plan token starts one backfill: using it again, even after that backfill has finished, is 409 `plan_token_used`. Audited. With `select_override` only for callers who may manage pipelines; the DTO shows it only to those who may also run jobs. Runs are made per partition, at most `max_parallel` at a time, by the job runner; a `blocked` or `skipped`...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Pipeline name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateBackfillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `env` | string (uuid) | yes | Environment id. |
| `from` | string (date) | yes |  |
| `to` | string (date) | yes |  |
| `mode` | DbtBackfillMode | no | Default `all`. |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean, nullable | no |  |
| `max_parallel` | integer (int32), nullable | no |  |
| `plan_token` | string | yes |  |
| `confirm` | string, nullable | no |  |

**Response 201 (application/json)**: `DbtBackfillDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `pipeline` | string | yes |  |
| `env` | DbtEnvRef | yes |  |
| `release_id` | string (uuid) | yes |  |
| `status` | DbtBackfillStatus | yes |  |
| `range` | DbtDateRange | yes |  |
| `mode` | DbtBackfillMode | yes |  |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean | yes |  |
| `max_parallel` | integer (int32) | yes |  |
| `progress` | DbtBackfillProgress | yes | What was decided when the backfill was created: `total` partitions, of which `skipped` and `blocked` got no run (runs created = `total - skipped - blocked`). |
| `partitions` | DbtBackfillPartition[], nullable | no | Always on `GET .../backfills/\{id\}`; on the list only with `include=partitions`. |
| `approval` | DbtBackfillApproval | no |  |
| `pool` | DbtBackfillPool | no |  |
| `created_by` | DbtUserRef | yes | A person, as the deployment screens name them. |
| `created_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 201 | Created: `awaiting_approval` or on its way |
| 401 | Not authenticated |
| 403 | Missing `dbt:read`, `pipeline:backfill` or `dbt:job:run`; `select_override` without `pipeline:manage`; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | `pipeline_not_found` |
| 409 | `plan_expired`, `plan_stale`, `plan_token_used` or `backfill_overlap` |
| 422 | `plan_token_invalid`, `plan_mismatch`, `confirmation_required`, `range_too_large`, `max_parallel_exceeds_pool` or `nothing_to_build` (every partition of the range is skipped or blocked: no empty backfill is created) |
| 500 | Internal error |
| 503 | `dbt_not_configured`: no job executor is configured on this server (`dbt.job_executor = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/backfills/plan`

Operation id: `plan_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing `dbt:read`, `pipeline:backfill` or `dbt:job:run`; `select_override` without `pipeline:manage`; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace.

Preview a backfill

Nothing runs. For each day of the range: `build`, `skip` (`already_built`, `mode=missing` only: the day succeeded on this release) or `blocked` (`asset_not_ready`, `mode=missing` only: a `wait_asset` upstream is not published, named in `blocked_by`). `mode` defaults to `all`. Returns `plan_token`, an HMAC over the request (with `mode` filled in) and the decisions, valid 15 minutes and only for the caller who asked. `models_count` and `model_runs_*` are counted in the manifest of the release the environment pins (the selector of the build, run, seed and snapshot steps, or `select_override`; no `select` is every model) and are 0 while it has none; the estimate is not filled yet...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Pipeline name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtBackfillPlanRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `env` | string (uuid) | yes | Environment id. |
| `from` | string (date) | yes |  |
| `to` | string (date) | yes |  |
| `mode` | DbtBackfillMode | no | Default `all`. |
| `select_override` | string, nullable | no |  |
| `full_refresh` | boolean, nullable | no |  |
| `max_parallel` | integer (int32), nullable | no | Default 1; at most the pool's slots for this environment type, else 8. |

**Response 200 (application/json)**: `DbtBackfillPlan`

| Field | Type | Required | Description |
|---|---|---|---|
| `plan_token` | string | yes |  |
| `expires_at` | string (date-time) | yes |  |
| `release_id` | string (uuid) | yes |  |
| `summary` | DbtBackfillPlanSummary | yes |  |
| `models` | DbtBackfillPlanModel[] | yes |  |
| `partitions` | DbtPlanPartition[] | yes |  |
| `pool` | DbtPlanPool | no |  |
| `needs_approval` | boolean | yes | Production and more than one partition to build: waits for approval. |
| `confirm_required` | boolean | yes | Production: `confirm` must equal the pipeline name. |
| `warnings` | DbtPlanWarning[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing `dbt:read`, `pipeline:backfill` or `dbt:job:run`; `select_override` without `pipeline:manage`; the environment's access list leaves the caller out; or the dbt module is disabled for this workspace |
| 404 | `pipeline_not_found` |
| 409 | `pipeline_not_deployed` or `pipeline_invalid` |
| 422 | `range_too_large`, `partition_invalid`, `partition_not_supported`, `max_parallel_exceeds_pool` or `select_override_invalid` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/pipelines/{name}/partitions`

Operation id: `list_pipeline_partitions`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

Partition grid of a pipeline

Latest state per key in an environment, kept from the runs. `missing` keys are generated, from the pipeline's `start`. At most 400 keys (`range_too_large`).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `name` | path | string | yes | Pipeline name |
| `env` | query | string (uuid) | yes | Environment id |
| `from` | query | string (date) | no | First key (default: `to` minus 13 days) |
| `to` | query | string (date) | no | Last key (default: today in the pipeline's time zone) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPartitionList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtPartitionDto[] | yes |  |
| `range` | DbtDateRange | yes |  |
| `pipeline` | DbtPartitionPipeline | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `env` is missing, or `env`, `from` or `to` is malformed |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | `pipeline_not_found` |
| 409 | `pipeline_invalid`: the stored pipeline's time zone does not parse |
| 422 | `partition_invalid` (`from` is after `to`), `range_too_large` or `partition_not_supported` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/policy`

Operation id: `get_policy`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace.

Effective review and merge policy of a project

The project's `egret.yml` as read from the base branch, combined with the workspace floor (the floor wins). An invalid `egret.yml` never loosens the policy: the last valid one stays and `errors` says what is wrong.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPolicyDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | DbtPolicySource | yes |  |
| `source_sha` | string, nullable | no |  |
| `loaded_at` | string (date-time), nullable | no |  |
| `effective` | DbtProjectPolicyDoc | yes | The review and merge part of `egret.yml`, as the server understands it. |
| `floor` | DbtPolicyFloor | yes | The workspace floor: a project may be stricter, never looser. |
| `errors` | DbtPolicyError[] | yes | Why the last `egret.yml` was not taken; the gate keeps the last valid one meanwhile. |
| `overridden_by_floor` | string[] | yes | Keys whose project value the workspace floor raised. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:cr:read, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/policy/reload`

Operation id: `reload_policy`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace.

Reload `egret.yml` from the default branch

Manual reload; it does not run on a push to the default branch. Change-request reads may re-read the policy at the base commit and keep the stored allowlist. 422 `policy_invalid` or `policy_below_floor` when the file is not usable; the previous policy stays in force. Audited.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtPolicyDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | DbtPolicySource | yes |  |
| `source_sha` | string, nullable | no |  |
| `loaded_at` | string (date-time), nullable | no |  |
| `effective` | DbtProjectPolicyDoc | yes | The review and merge part of `egret.yml`, as the server understands it. |
| `floor` | DbtPolicyFloor | yes | The workspace floor: a project may be stricter, never looser. |
| `errors` | DbtPolicyError[] | yes | Why the last `egret.yml` was not taken; the gate keeps the last valid one meanwhile. |
| `overridden_by_floor` | string[] | yes | Keys whose project value the workspace floor raised. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:policy:manage, or the dbt module is disabled for this workspace |
| 404 | Project not found |
| 422 | `policy_invalid` or `policy_below_floor` |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/releases`

Operation id: `list_releases`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

List dbt releases

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtReleasePage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtReleaseDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/releases`

Operation id: `create_release`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:release:create, or the dbt module is disabled for this workspace.

Create a dbt release

Creates a release by hand from a commit (P4.1; from P4.2 CI on the default branch creates them). Egret checks out `sha`, runs `dbt parse` and stores the manifest. 409 `release_exists` when the commit already has one.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateReleaseRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sha` | string | yes | Full 40-character commit SHA. |

**Response 201 (application/json)**: `DbtReleaseDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | Per-project sequence number, increasing: `43` is `r43`. |
| `label` | string | yes | Display label, `r&lt;number>`. |
| `sha` | string | yes |  |
| `created_at` | string (date-time) | yes |  |
| `created_by` | string (uuid), nullable | no |  |
| `dbt_version` | string | yes |  |
| `image_digest` | string, nullable | no |  |
| `manifest_artifact_id` | string (uuid), nullable | no | The manifest saved at creation. `null` while it is being produced. |
| `change_requests` | integer (int32)[] | yes | Pull request numbers: P4.1 reads `#N` from the commit message, empty when there is none. |
| `running_in` | DbtReleaseEnvRef[] | yes | Environments that currently pin this release. |
| `source` | DbtReleaseSource | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid `sha` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:create, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The commit already has a release (`release_exists`) |
| 422 | `commit_not_on_default_branch`: the commit is not on the default branch, or the repository does not have it ("Commit &lt;sha7> is not on the default branch &lt;branch>") |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/releases/{release}`

Operation id: `get_release`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

Get a dbt release

The release with its changelog.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `release` | path | string (uuid) | yes | Release id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtReleaseDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `number` | integer (int32) | yes | Per-project sequence number, increasing: `43` is `r43`. |
| `label` | string | yes | Display label, `r&lt;number>`. |
| `sha` | string | yes |  |
| `created_at` | string (date-time) | yes |  |
| `created_by` | string (uuid), nullable | no |  |
| `dbt_version` | string | yes |  |
| `image_digest` | string, nullable | no |  |
| `manifest_artifact_id` | string (uuid), nullable | no | The manifest saved at creation. `null` while it is being produced. |
| `change_requests` | integer (int32)[] | yes | Pull request numbers: P4.1 reads `#N` from the commit message, empty when there is none. |
| `running_in` | DbtReleaseEnvRef[] | yes | Environments that currently pin this release. |
| `source` | DbtReleaseSource | yes |  |
| `changelog` | DbtChangelogEntry[] | yes | Commit subjects between the previous release and this one, newest first. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/releases/{release}/deploy-gate`

Operation id: `get_deploy_gate`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace.

Why a release cannot go to an environment yet

The deploy gate, in the requirement shape of the merge gate. `POST .../deployments` and `approve` apply the same rules (environment access, approvals needed, freeze window, open deployment). A production backfill over more than one partition always needs an approval; the server counts the partitions from `backfill_from` and `backfill_to`, and a backfill it cannot count counts as many. A range that ends before it starts is 400 `validation`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `release` | path | string (uuid) | yes | Release id |
| `environment` | query | string (uuid) | yes | The environment to deploy to. |
| `kind` | query | DbtDeployGateKind | no | `promote` (default), `rollback` or `redeploy`. |
| `backfill_from` | query | string (date) | no | First daily partition of a backfill. The server counts the partitions from `backfill_from` and `backfill_to` (both included). |
| `backfill_to` | query | string (date) | no | Last daily partition of a backfill. |
| `partitions` | query | integer (int32) | no | Only says "this is a backfill". The number is not trusted: without a range the server treats it as a backfill over many partitions. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtDeployGate`

| Field | Type | Required | Description |
|---|---|---|---|
| `release_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `kind` | DbtDeployGateKind | yes |  |
| `evaluated_at` | string (date-time) | yes |  |
| `can_deploy` | boolean | yes |  |
| `next_step` | DbtGateNextStep | no |  |
| `requirements` | DbtGateRequirement[] | yes | Fixed order; `unmet` and `blocked` first. |
| `viewer` | DbtDeployGateViewer | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | The backfill range ends before it starts |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:release:read, or the dbt module is disabled for this workspace |
| 404 | Project, release or environment not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs`

Operation id: `list_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

List dbt runs of a project

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | query | string (uuid) | no | Only runs of this job |
| `environment` | query | string (uuid) | no | Only runs in this environment |
| `status` | query | DbtRunStatus[] | no | Repeat to filter by several statuses |
| `since` | query | string (date-time) | no | Queued at or after |
| `until` | query | string (date-time) | no | Queued before |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtRunDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}`

Operation id: `get_run`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Get a dbt run

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid), nullable | no | `null` for a pipeline run (P4.4). |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `release_id` | string (uuid), nullable | no | The release the run executed (pinned by its environment when it started); `null` when the environment had none. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |
| `kind` | DbtRunKind | no |  |
| `pipeline` | string, nullable | no |  |
| `partition` | string, nullable | no | `YYYY-MM-DD`. |
| `backfill_id` | string (uuid), nullable | no |  |
| `retry_of` | string (uuid), nullable | no | The run this one reruns. |
| `env` | DbtEnvRef | no |  |
| `waiting` | DbtRunWaiting | no |  |
| `inputs` | DbtRunInputs | no |  |
| `models` | DbtRunModel[], nullable | no | Per-model results from `run_results.json`. Only on `GET .../runs/\{run\}`; `null` in lists. |
| `trigger` | DbtRunTrigger | no |  |
| `run_as` | string, nullable | no | The principal the run executed as. |
| `failing_since` | DbtFailingSince | no |  |
| `failed` | DbtRunFailed | no |  |
| `rerun` | DbtRerunState | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/artifacts/{name}`

Operation id: `run_artifact`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Download a run artifact

The storage key is built by the server from workspace, project and run; a run of another workspace is 404.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `name` | path | string | yes | `manifest.json`, `run_results.json`, `catalog.json`, `sources.json` or `index.html` (the docs site of a job with `generate_docs`, served sandboxed) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `string`

| Status | Meaning |
|---|---|
| 200 | The artifact |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/cancel`

Operation id: `cancel_run`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:run, or the dbt module is disabled for this workspace.

Cancel a dbt run

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid), nullable | no | `null` for a pipeline run (P4.4). |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `release_id` | string (uuid), nullable | no | The release the run executed (pinned by its environment when it started); `null` when the environment had none. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |
| `kind` | DbtRunKind | no |  |
| `pipeline` | string, nullable | no |  |
| `partition` | string, nullable | no | `YYYY-MM-DD`. |
| `backfill_id` | string (uuid), nullable | no |  |
| `retry_of` | string (uuid), nullable | no | The run this one reruns. |
| `env` | DbtEnvRef | no |  |
| `waiting` | DbtRunWaiting | no |  |
| `inputs` | DbtRunInputs | no |  |
| `models` | DbtRunModel[], nullable | no | Per-model results from `run_results.json`. Only on `GET .../runs/\{run\}`; `null` in lists. |
| `trigger` | DbtRunTrigger | no |  |
| `run_as` | string, nullable | no | The principal the run executed as. |
| `failing_since` | DbtFailingSince | no |  |
| `failed` | DbtRunFailed | no |  |
| `rerun` | DbtRerunState | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:run, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The run has already finished |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/rerun`

Operation id: `rerun_run`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read and pipeline:manage and dbt:job:run, or the dbt module is disabled for this workspace.

Rerun a pipeline run

Starts a new run of the same pipeline, environment, partition and vars; `retry_of` names the run it repeats. `from=start` runs every step of the release the environment pins now. `from=failed` runs only the steps that did not succeed, and only on the release that ran them (otherwise 409 `retry_unavailable` and the client may ask again with `from=start`). The request has no `confirm` field. `full_refresh` is not inherited: it defaults to false, and on production a full refresh is refused with 422 `confirmation_required`; to full-refresh a production pipeline use Run now (`confirm` = the pipeline name).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRerunRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `from` | DbtRerunFrom | yes |  |
| `full_refresh` | boolean, nullable | no |  |

**Response 202 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid), nullable | no | `null` for a pipeline run (P4.4). |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `release_id` | string (uuid), nullable | no | The release the run executed (pinned by its environment when it started); `null` when the environment had none. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |
| `kind` | DbtRunKind | no |  |
| `pipeline` | string, nullable | no |  |
| `partition` | string, nullable | no | `YYYY-MM-DD`. |
| `backfill_id` | string (uuid), nullable | no |  |
| `retry_of` | string (uuid), nullable | no | The run this one reruns. |
| `env` | DbtEnvRef | no |  |
| `waiting` | DbtRunWaiting | no |  |
| `inputs` | DbtRunInputs | no |  |
| `models` | DbtRunModel[], nullable | no | Per-model results from `run_results.json`. Only on `GET .../runs/\{run\}`; `null` in lists. |
| `trigger` | DbtRunTrigger | no |  |
| `run_as` | string, nullable | no | The principal the run executed as. |
| `failing_since` | DbtFailingSince | no |  |
| `failed` | DbtRunFailed | no |  |
| `rerun` | DbtRerunState | no |  |

| Status | Meaning |
|---|---|
| 202 | Accepted |
| 400 | `kind_not_supported`: the pipeline in the release the environment pins now has a step the job runner cannot run yet |
| 401 | Not authenticated |
| 403 | Missing dbt:read and pipeline:manage and dbt:job:run, or the dbt module is disabled for this workspace |
| 404 | Project, run or pipeline not found |
| 409 | `run_not_finished`, `run_not_rerunnable`, `retry_unavailable`, `pipeline_overlap_skipped`, `partition_running` or `wap_build_refused`; `engine_runtime_required` |
| 422 | `confirmation_required`, `partition_invalid` or `invalid_vars` |
| 500 | Internal error |
| 503 | `dbt_not_configured`: no job executor is configured on this server (`dbt.job_executor = none`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/steps/{step}/logs`

Operation id: `run_step_logs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Read the log of a run step

Same shape as an invocation's log: `?after=&lt;seq>` resumes. A finished step is replayed in full and the stream closes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `step` | path | integer (int32) | yes | Step index |
| `after` | query | integer (int64) | no | Resume after this `seq` |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `DbtRunLogLine`

| Field | Type | Required | Description |
|---|---|---|---|
| `seq` | integer (int64) | yes |  |
| `ts` | string (date-time) | yes |  |
| `level` | string | yes |  |
| `message` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream` of `DbtRunLogLine` while the step runs; with `Accept: application/json` a `DbtRunLogPage` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `get_session`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt session

State, branch and git summary of the caller's session. 404 when the caller has none.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |
| `defer` | DbtSessionDeferDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | The project does not exist, or the caller has no session |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `start_session`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Start or resume dbt session

Idempotent: returns the caller's existing session when one is live. 422 `personal_schema_unsupported` when the project's engine cannot enforce a personal schema.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |
| `defer` | DbtSessionDeferDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 422 | `personal_schema_unsupported`: the project's engine cannot enforce a personal schema |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`) |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `stop_session`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Stop dbt session

Stops the pod; the working copy volume stays. Restart is stop then start.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |
| `defer` | DbtSessionDeferDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/build-upstream`

Operation id: `build_upstream`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Build the upstream models a preview needs

Starts `dbt build --select +a +b` in the caller's personal schema for the models a preview listed in `upstream_not_built` (`details.missing`). Each name is checked; the answer is the invocation, to follow like any other (`GET …/session/invocations/\{inv\}`). When it succeeds, preview again.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtBuildUpstreamRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `models` | string[] | yes | Names of models, seeds or snapshots, 1 to 50. Each is built with everything above it. |

**Response 202 (application/json)**: `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

| Status | Meaning |
|---|---|
| 202 | OK |
| 400 | Invalid request: no models, more than 50, or a name that is not a model name |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project or session not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned. `session_busy`: another command is running |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/compile`

Operation id: `compile`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Compile a model or SQL

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCompileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no |  |
| `path` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtCompileResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `compiled_sql` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/defer`

Operation id: `session_defer`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Defer the session to an environment

`dbt:develop` is enough: the session only reads the manifest.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSessionDeferRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment` | string (uuid), nullable | no |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |
| `defer` | DbtSessionDeferDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `no_deferral_state`: the environment has no successful run; or `session_not_ready` |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `read_file`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Read dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtFileContentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `content` | string | yes |  |
| `encoding` | DbtFileEncoding | yes |  |
| `size` | integer (int64) | yes |  |
| `sha256` | string | yes | Hex SHA-256 of the bytes on disk; send it back as `base_sha256` when saving. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `save_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Save dbt project file

Creates the file when it does not exist. 409 `file_changed` when `base_sha256` no longer matches.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSaveFileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `content` | string | yes |  |
| `encoding` | DbtFileEncoding | no |  |
| `base_sha256` | string, nullable | no | `sha256` of the version this edit started from. A mismatch answers 409 `file_changed`. Omit it to overwrite, or to create a new file. |

**Response 200 (application/json)**: `DbtSaveFileResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `sha256` | string | yes |  |
| `size` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or `file_changed` when the file changed since `base_sha256` |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `delete_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Delete dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the target path already exists |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/file/move`

Operation id: `move_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Rename or move dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtMoveFileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `from` | string | yes |  |
| `to` | string | yes |  |

**Response 200 (application/json)**: `DbtFileEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | Path relative to the project root, `/`-separated, no leading slash. |
| `name` | string | yes |  |
| `kind` | DbtFileKind | yes |  |
| `size` | integer (int64), nullable | no | Bytes; absent for directories. |
| `git_status` | DbtGitStatusFlag | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the target path already exists |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/files`

Operation id: `list_files`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List dbt project files

Flat listing with git status flags; the client builds the tree. The repository is cloned when the session becomes ready, so a missing subdirectory or branch fails the session at Start (`error` names them); a call that still reaches the first clone reports `subdirectory_not_found` and `default_branch_not_found`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | no | Directory to list; empty is the project root |
| `recursive` | query | boolean | no | List the whole subtree; default false |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtFileTreeDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | The listed directory (`""` for the project root). |
| `entries` | DbtFileEntryDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `subdirectory_not_found` or `default_branch_not_found`: the project subdirectory or default branch is not in the repository (the session is then `failed`; fix the project and start again). The session fails at Start when it becomes ready; a... |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/format`

Operation id: `format`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Format a SQL file

sqlfmt on the editor text in `sql`, or on the saved file when `sql` is absent. `unchanged` is true when the text was already formatted. A project `pyproject.toml` `[tool.sqlfmt]` is honoured.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtFormatRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no |  |
| `path` | string | yes |  |

**Response 200 (application/json)**: `DbtFormatResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `formatted` | string | yes |  |
| `unchanged` | boolean | yes | The formatter output equals the input. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request: bad path or body, a path that is not a .sql file, input over 1 MiB, a run over the 30 s deadline, or a tool failure (`lint_failed` / `format_failed`, one line, no traceback) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned; `session_busy`: two lint or format runs are already in flight |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/branch`

Operation id: `git_create_branch`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Create and check out a git branch

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCreateBranchRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `from` | string, nullable | no | Start point; defaults to the current `HEAD`. The new branch is checked out. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/branches`

Operation id: `git_branches`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List git branches

Local and remote-tracking branches.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitBranchesDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `current` | string | yes |  |
| `branches` | DbtGitBranchDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/checkout`

Operation id: `git_checkout`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Check out a git branch

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCheckoutRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `branch` | string | yes |  |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the checkout would overwrite uncommitted changes |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/commit`

Operation id: `git_commit`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Commit changes

422 `protected_branch` on the project's default branch: create a branch first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCommitRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `message` | string | yes |  |
| `paths` | string[], nullable | no | Paths to commit; absent commits every change. Refused on the protected branch. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `protected_branch`: the current branch is the project's protected default branch |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/diff`

Operation id: `git_diff`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get git diff of a file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitDiffDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `status` | DbtGitStatusFlag | yes | Git status flag of a path. |
| `old_text` | string, nullable | no | `HEAD` version; absent for an added file. |
| `new_text` | string, nullable | no | Working-tree version; absent for a deleted file. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/prune`

Operation id: `git_prune`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Prune merged and stale git branches

Removes local branches already merged into the default branch and stale remote-tracking refs.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/pull`

Operation id: `git_pull`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Pull from the git remote

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitPullRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `rebase` | boolean, nullable | no | Rebase instead of merge. Defaults to false. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/push`

Operation id: `git_push`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Push the current branch

422 `protected_branch` on the project's default branch.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitPushRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `set_upstream` | boolean, nullable | no | Create the upstream when the branch has none. Defaults to true. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `protected_branch`: the current branch is the project's protected default branch |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/revert`

Operation id: `git_revert`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Discard working-tree changes

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitRevertRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `paths` | string[], nullable | no | Paths whose working-tree changes are discarded; absent reverts every change. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/status`

Operation id: `git_status`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get git status

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitStatusDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `branch` | string | yes |  |
| `upstream` | string, nullable | no |  |
| `protected_branch` | boolean | yes |  |
| `ahead` | integer (int32) | yes |  |
| `behind` | integer (int32) | yes |  |
| `changes` | DbtGitChangeDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations`

Operation id: `list_invocations`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List dbt invocations

Newest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `limit` | query | integer (int32) | no | Page size, default 50, at most 200 |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/invocations`

Operation id: `start_invocation`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Run a dbt command

argv is built server-side from an allowlist; the run is queued and returned immediately.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtStartInvocationRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `command` | DbtCommand | yes | Allowlisted dbt commands. argv is built server-side; free-form shell is never accepted. |
| `select` | string, nullable | no | dbt node selection, e.g. `+orders_enriched` or `tag:daily`. |
| `flags` | object, nullable | no | Allowlisted flags (`full_refresh`, `fail_fast`, `threads`, `defer`, ...); unknown keys answer 400. |

**Response 202 (application/json)**: `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

| Status | Meaning |
|---|---|
| 202 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}`

Operation id: `get_invocation`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt invocation

Summary and per-node results.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtInvocationDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |
| `results` | DbtNodeResultDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/cancel`

Operation id: `cancel_invocation`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Cancel a dbt invocation

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/logs`

Operation id: `invocation_logs`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Stream dbt invocation logs

`text/event-stream`, one event per log line; after completion the full log is replayed and the stream closes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `after` | query | integer (int64) | no | Resume after this `seq` |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `DbtLogLineDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `seq` | integer (int64) | yes | Monotonic per invocation; reconnect with `?after=&lt;seq>`. |
| `ts` | string (date-time) | yes |  |
| `level` | string | yes | `debug`, `info`, `warn` or `error`. |
| `message` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream` of log lines (`DbtLogLineDto` as JSON data) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/lint`

Operation id: `lint`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Lint a SQL file

sqlfluff (jinja templater, not the dbt templater, so no warehouse connection is needed) on the editor text in `sql`, or on the saved file when `sql` is absent. The project `.sqlfluff` wins over the egret defaults (dialect trino). With `fix` the response also carries `fixed_sql`; `diagnostics` always describe the input text.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtLintRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no | Unsaved editor text; when absent the saved file at `path` is linted. |
| `path` | string | yes |  |
| `fix` | boolean, nullable | no | Apply sqlfluff fixes and return the fixed text. |

**Response 200 (application/json)**: `DbtLintResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `diagnostics` | DbtLintDiagnosticDto[] | yes |  |
| `fixed_sql` | string, nullable | no | Fixed text; set only when the request asked for `fix`. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request: bad path or body, a path that is not a .sql file, input over 1 MiB, a run over the 30 s deadline, or a tool failure (`lint_failed` / `format_failed`, one line, no traceback) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned; `session_busy`: two lint or format runs are already in flight |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/index`

Operation id: `manifest_index`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt manifest index

Models, sources, macros and columns for editor autocomplete. A session where nothing has been compiled yet answers 200 with empty `nodes` and `macros`, not an error.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtManifestIndexDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | DbtIndexNodeDto[] | yes | Models, seeds, snapshots and sources. |
| `macros` | DbtIndexMacroDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/lineage`

Operation id: `manifest_lineage`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt lineage graph

Nodes and edges from `manifest.json`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `select` | query | string | no | dbt node selection with graph operators, e.g. `2+model+2` |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtLineageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | DbtLineageNodeDto[] | yes |  |
| `edges` | DbtLineageEdgeDto[] | yes |  |
| `stale` | boolean | yes | The manifest was older than the working copy (not re-parsed yet). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/preview`

Operation id: `preview`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Preview a model or SQL

Compiles and runs the SQL with the caller's engine identity. Upstream models must exist in the personal schema (build them first).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPreviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no | Inline SQL (unsaved editor text accepted). One of `sql` or `path` is required. |
| `path` | string, nullable | no | A model or analysis file in the working copy; its saved content is compiled and run. |
| `selection` | string, nullable | no | Run only this part of the SQL; the full text still compiles. |
| `limit` | integer (int32), nullable | no | Row cap. Defaults to 500, at most 10000. |

**Response 200 (application/json)**: `DbtPreviewResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | ColumnMeta[] | yes |  |
| `rows` | object[][] | yes | Row-major cells aligned to `columns`. |
| `row_count` | integer (int64) | yes |  |
| `truncated` | boolean | yes | The row cap cut the result. |
| `compiled_sql` | string | yes | The SQL dbt compiled and ran. |
| `elapsed_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `upstream_not_built`: the engine reports a relation or schema that does not exist, and `details.missing` lists the upstream models to build (`details.build_select` is the selector; `POST …/session/build-upstream` builds them).... |
| 500 | Internal error |
| 503 | `dbt_not_configured`: dbt Studio is not enabled on this server (`dbt.launcher = none`). Or `session_tls_failed`: egret could not complete the TLS handshake with the session pod (the session is then `failed`; reopen it) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/test-connection`

Operation id: `test_project_connection`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace.

Test dbt project connection

Clone dry-run with the project's git credential, and engine reachability as the caller.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtTestConnectionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `git` | DbtProbeResult | yes | Clone dry-run (`git ls-remote`) with the project's credential. |
| `remote_default_branch` | string, nullable | no | Remote default branch, when the git probe succeeded. |
| `engine` | DbtProbeResult | yes | Engine reachable with the caller's own engine identity. |
| `engine_kind` | DbtEngineKind | yes | Engine family of the project's connection. |
| `adapter_ready` | boolean | yes | The dbt adapter for this engine can be bound to projects: Trino and StarRocks. |
| `capabilities` | DbtAdapterCapabilities | yes | What the dbt adapter supports for this project's engine and connection profile. These flags describe the engine's SQL paths and are only usable when `adapter_ready` is true. |
| `personal_schema_supported` | boolean | yes | The engine profile can enforce a personal schema (`write, create, manage`); false on OPA, embedded-catalog and iceberg-rest profiles, and on StarRocks, where a session start answers 422 `personal_schema_unsupported`. Kept for compatibility;... |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/runs`

Operation id: `list_workspace_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace.

List runs of every project in the workspace

Newest queued first. One keyset page over pipeline and job runs, backfills and CI runs; the cursor is opaque. CI rows need `dbt:cr:read`: without it they are left out, not refused. `hidden.ci` counts the CI runs the filters left out. `progress` (nodes dbt reported as finished, over those it announced) is set only while a pipeline or job run is `running`. `model` matches runs whose stored results hold a model with that name. `triggered_by.asset` names the asset of an `asset` run. A run with a stored reason it is not going on is `waiting` (a full pool, or an upstream asset): its `waiting` object has the kind, the pool or asset key, `since` and, for a pool, the 1-based `position` in its queue....

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `project` | query | string (uuid)[] | no | Repeat for several projects |
| `env` | query | string[] | no | Environment names (not ids: names repeat across projects); repeat |
| `kind` | query | DbtRunRowKind[] | no | Default `pipeline`, `job`, `backfill`; add `ci` to include CI runs |
| `pipeline` | query | string | no | Pipeline or job name |
| `model` | query | string | no | Runs that built a model with this `name` (or the last segment of its `unique_id`) |
| `status` | query | DbtRunStatus[] | no | Repeat. `waiting` is a queued run that has a stored wait reason (full pool or upstream asset); `queued` then means queued with no reason yet |
| `triggered_by` | query | DbtRunRowTrigger | no | Who or what started it |
| `partition` | query | string | no | `YYYY-MM-DD` |
| `parent_id` | query | string (uuid) | no | Child runs of a backfill |
| `since` | query | string (date-time) | no | Queued at or after (sent by the client; none by default) |
| `until` | query | string (date-time) | no | Queued before |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtWorkspaceRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtRunRowDto[] | yes |  |
| `next_cursor` | string, nullable | no | Opaque; an unusable one is refused with 400 `invalid_cursor`. |
| `sources` | DbtRunSource[] | yes |  |
| `hidden` | DbtHiddenRuns | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | `invalid_cursor`, or a filter that cannot be read (an unknown `kind`, `triggered_by` or `status`, a `partition` that is not `YYYY-MM-DD`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read and dbt:run:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |

