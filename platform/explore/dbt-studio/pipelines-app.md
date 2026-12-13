---
sidebar_position: 2
---

# Pipelines app

**Pipelines** is its own app, next to **Explorer**, at `/pipelines/{workspace}`. Everything about dbt work for a workspace lives there: projects, change requests, deployments, pipelines, runs, health and the catalog.

![The Pipelines app on the Health page, with the sidebar in three groups](/img/platform/dbt-studio/pipelines-menu-light.png)

## Open it

The **Pipelines** button in the top bar, beside **Explorer**, opens the app for the workspace you are in. Switching workspace keeps you in the same app.

![The top bar with Explorer and Pipelines](/img/platform/dbt-studio/pipelines-header-switcher.png)

The button shows only when the workspace has the `dbt` feature on and you hold `dbt:read` in it. A platform admin who is not a member of the workspace does not get the button, as the workspace role decides.

## The menu

The sidebar has three groups under **Home**:

| Group | Items |
|---|---|
| **Build** | **Designs** (disabled, marked *Soon*), **Develop**, **Changes** |
| **Operate** | **Pipelines**, **Runs**, **Health**, **Assets & catalog** |
| **Setup** | **Settings** |

Each group folds. **Changes** shows the number of open requests. In dark mode the menu is the same.

![The same page in dark mode](/img/platform/dbt-studio/pipelines-menu-dark.png)

Concurrency pools stay under **Explore → Workspace settings** for now; they are not in this menu.

## Addresses and old links

| Screen | Address |
|---|---|
| Pipelines list | `/pipelines/{workspace}` |
| Projects | `/pipelines/{workspace}/projects` |
| A project | `/pipelines/{workspace}/projects/{project}` |
| Runs | `/pipelines/{workspace}/runs` |
| A run | `/pipelines/{workspace}/runs/{project}/{run}` |
| Changes | `/pipelines/{workspace}/changes` |
| Health | `/pipelines/{workspace}/health` |
| Assets & catalog | `/pipelines/{workspace}/catalog` |

Old addresses `/explore/{workspace}/dbt/...` and `/explore/{workspace}/pipelines/...` redirect to the same page under `/pipelines/{workspace}`. The query string and the anchor are kept, so bookmarks and links already sent keep working.

Links the server writes (alert emails, change request notices, deployment messages) now point to `/pipelines/{workspace}/...`. Links stored before this change still open, through the redirect.
