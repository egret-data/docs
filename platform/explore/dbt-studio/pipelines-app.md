---
sidebar_position: 2
---

# Pipelines app

**Pipelines** is its own app, next to **Explorer**, at `/pipelines/{workspace}`. Everything about dbt work for a workspace lives there: issues, projects, pull requests, deployments, pipelines, runs, health and the catalog.

![The Pipelines app on the Health page, with the Plan menu first in the sidebar](/img/platform/dbt-studio/pipelines-menu-light.png)

## Open it

The **Pipelines** button in the top bar, beside **Explorer**, opens the app for the workspace you are in. Switching workspace keeps you in the same app.

![The top bar with Explorer and Pipelines](/img/platform/dbt-studio/pipelines-header-switcher.png)

The button shows only when the workspace has the `dbt` feature on and you hold `dbt:read` in it. A platform admin who is not a member of the workspace does not get the button, as the workspace role decides.

## The menu

The sidebar starts with the **Plan** group, then **Pipelines**, **Build**, **Operate** and **Setup**:

| Group | Items |
| --- | --- |
| **Plan** | [**Issues**](./plan-work-with-issues), **Pull requests**, [**Projects**](./plan-work-with-issues#board-projects) (the board), [**Milestones**](./plan-work-with-issues#milestones) |
| **Pipelines** | **Home** |
| **Build** | [**Designs**](./designs) (disabled and marked *Soon* when the server does not offer designs or you do not hold `dbt:design:read`), **Develop**, **Deploy** |
| **Operate** | **Pipelines**, **Runs**, **Health**, **Assets & catalog** |
| **Setup** | **Connections**, **Settings** |

**Plan** comes first: Issues, Pull requests, Projects and Milestones. **Changes** is no longer under **Build**; its old address still opens **Pull requests**. Issues, Projects and Milestones show only when the planning API answers and the reader holds `dbt:plan:read`; while it does not, only **Pull requests** is left in the group.

Each group folds. **Connections** appears only for members who hold `dataset:read` or `query:run` in the workspace (any one is enough); for everyone else the item is left out of the menu, and opening its address shows a Forbidden page. **Pull requests** shows the number of open requests. In dark mode the menu is the same. **Legacy workflows** sits in its own **Legacy** group at the bottom when the workspace still has the workflows feature and the reader manages it.

**Issues**, the board, milestones, labels, the `Closes EG-9` keywords and the `c` and `/` shortcuts are described in [Plan work with issues](./plan-work-with-issues).

![The same page in dark mode](/img/platform/dbt-studio/pipelines-menu-dark.png)

Concurrency pools stay under **Explore → Workspace settings → Pipelines** for now; they are not in this menu.

## Home and the flow

**Home** shows the flow once, as a row of steps above your work: **Design**, **Develop**, **Pull requests**, **Deploy**, **Operate**. Each step is a link to its page. A step you do not have the permission for is shown as plain text, not a link.

![Pipelines Home with the flow row above My work](/img/platform/dbt-studio/pipelines-home-stepper.png)

## Connections

**Setup → Connections** lists the databases a pipeline step can use: name, type, host and status. It is read-only. **Manage connections** opens **Workspace settings → Connections**, where you add, edit or test one; the button is disabled for anyone who is not a workspace admin. You need `dataset:read` or `query:run` to see this page, the same permission the databases list asks for. A member who may only run queries or read datasets (not a workspace admin) sees the name and type, without host or status. When you switch to a workspace where you hold neither, you land on the pipelines list instead of an empty Connections page. The list shows databases only; engines and where each connection is used are not shown yet.

![Connections in the Pipelines app](/img/platform/dbt-studio/pipelines-connections.png)

## Addresses and old links

| Screen | Address |
| --- | --- |
| Issues | `/pipelines/{workspace}/issues` |
| An issue | `/pipelines/{workspace}/issues/{key}` |
| The board (Projects) | `/pipelines/{workspace}/board` |
| Milestones | `/pipelines/{workspace}/milestones` |
| Pull requests | `/pipelines/{workspace}/changes` |
| A pull request | `/pipelines/{workspace}/changes/{project}/{number}` |
| Pipelines list | `/pipelines/{workspace}` |
| Projects | `/pipelines/{workspace}/projects` |
| A project | `/pipelines/{workspace}/projects/{project}` |
| Runs | `/pipelines/{workspace}/runs` |
| A run | `/pipelines/{workspace}/runs/{project}/{run}` |
| Health | `/pipelines/{workspace}/health` |
| Connections | `/pipelines/{workspace}/connections` |
| Assets & catalog | `/pipelines/{workspace}/catalog` |

Old addresses `/explore/{workspace}/dbt/...` and `/explore/{workspace}/pipelines/...` redirect to the same page under `/pipelines/{workspace}`. The query string and the anchor are kept, so bookmarks and links already sent keep working.

Links the server writes (alert emails, pull request notices, deployment messages) now point to `/pipelines/{workspace}/...`. Links stored before this change still open, through the redirect.
