---
sidebar_position: 7
---

# Your first dbt run

This tutorial takes you from a fresh demo stack to a green dbt run. You open the sample project `jaffle-shop`, build it in your own schema, then run the job `build_all` and watch it succeed in **Runs**. It takes about 10 minutes.

You need the [demo stack](./quick-start) running (`just demo-up`). Sign in at [http://egret.localtest.me:8080](http://egret.localtest.me:8080) with **Admin sign-in (break-glass)**: `admin@egret.local` / `Admin12345!`. The local administrator is in the workspace `default` and holds every dbt permission, so every step works as written.

The sample project `jaffle-shop` is served from a git host stub inside the demo network, so nothing leaves your machine. The seed also created the environment `dev_demo` (catalog `memory`, schema `jaffle_shop`) and the job `build_all`, which runs `dbt build`.

## 1. Open the Pipelines app

Press **Pipelines** in the top bar, next to **Explorer**. **Pipelines** is the app for everything dbt: projects, pull requests, deployments, runs and health. See [Pipelines app](../explore/dbt-studio/pipelines-app).

![The top bar with Pipelines selected and the Pipelines Home page (My work) with the Plan, Pipelines, Build, Operate and Setup menu](/img/platform/ops/get-started/first-dbt-run-home.png)

## 2. Open the sample project

Under **Build**, press **Develop** and open `jaffle-shop`. On the project page press **Open Studio**. Studio starts a private session for you with a clone of the repository; the first start can take a minute. If the session fails to start, press **Try again**.

![Studio with jaffle-shop open: the file explorer, the editor showing customers.sql and the console with the Results, Compiled code, Lineage, Problems and Commands tabs](/img/platform/ops/get-started/first-dbt-run-studio.png)

## 3. Run `dbt build` in your own schema

In the `$` command box at the top, type `dbt build` and press **Run**. Every command in Studio runs as you and writes only to your personal schema, so you cannot break anything shared. The **Commands** tab shows each model and test as it finishes.

![The Commands tab after a successful dbt build: three models built and two tests passed](/img/platform/ops/get-started/first-dbt-run-build.png)

Models and tests that pass are green. If a model fails, the log under it says why; the [Studio guide](../explore/dbt-studio) lists the common errors.

## 4. Run the job `build_all`

A **job** runs dbt commands in an **environment**, on a schedule or on demand. The seed made one, `build_all`, in `dev_demo`.

1. Go back to the project's page and open the **Jobs** tab.
2. Find `build_all` and press the play icon (tooltip **Run now**).

![The Jobs tab with build_all in dev_demo and the Run now play icon](/img/platform/ops/get-started/first-dbt-run-jobs.png)

Your browser opens the run page: the run shows **Running** and its **build** step starts as **Queued**. For the job's fields and schedule, see [Environments and jobs](../explore/dbt-studio/environments-and-jobs).

## 5. See the green run

Press **Runs** in the sidebar. The newest row is your run of `build_all`, with the status **Succeeded** when it finishes (a few seconds, because the job starts its own dbt process). Open it to read the log of each step; the run page shows the same run as **Success**.

![The Runs list with the newest build_all run at the status Succeeded](/img/platform/ops/get-started/first-dbt-run-runs.png)

That is a complete loop: edit and build in Studio, then run the same project as a job in an environment. See [Runs](../explore/dbt-studio/runs) for what a run page shows.

## What next

- [Connect your own repository](../explore/dbt-studio/connect-your-repo) to run your own dbt project.
- [Environments and jobs](../explore/dbt-studio/environments-and-jobs): schedules, notifications and run-as accounts.
- [Health](../explore/dbt-studio/health) and [Backfills](../explore/dbt-studio/backfills): keep a project in good shape.
- [Your first dashboard](./first-dashboard): chart the data the project built.

If something goes wrong, [Run the demo stack](./run-the-demo-stack#troubleshooting) lists the common problems; `just demo-logs egret` shows the server's log.
