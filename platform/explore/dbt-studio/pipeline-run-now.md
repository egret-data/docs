---
sidebar_position: 18
---

# Run now and rerun

**Run now** starts a [pipeline](./pipelines) in one environment by hand. **Rerun** repeats a pipeline run that failed or timed out. Both run the copy stamped into the release the environment pins, never the branch.

:::note
Read from the platform routes and UI, not from a running stack. A server without a dbt executor answers `503 dbt_not_configured`. The screenshots are from the Playwright mock.
:::

## Permissions

Run now and rerun need `pipeline:manage` **and** `dbt:job:run`. Without them **Run now** is shown off and its tooltip names the missing permission; on a run's page the rerun buttons are off with **You need the pipeline:manage and dbt:job:run permissions to rerun.**

## Run now

1. Open the pipeline and pick the environment.
2. Press **Run now**. A pipeline without partitions or inputs asks `Run NAME in ENVIRONMENT now?`
3. Otherwise set **Day to run** (it starts on the latest day that is missing or failed), the pipeline's inputs and, if needed, **Full refresh**.
4. In production, a full refresh asks you to type the pipeline name to confirm.
5. Press **Start**. The run page opens.

![The Run now popover with Day to run and Full refresh](/img/platform/dbt-studio/run-now-light.png)

The **Day to run** error, in red under the field. The popover stays open. The mock answers `422 partition_invalid`, because the form itself already keeps you inside the allowed days:

![The Run now popover with the Day to run error](/img/platform/dbt-studio/run-now-day-error-light.png)

If a run is already going and the pipeline does not allow an overlap, or the day is already running, the message links to it with **Open it**.

## Rerun

![A failed run with Rerun from failed model and Rerun from start](/img/platform/dbt-studio/run-detail-failed-light.png)

On a failed or timed-out run, **Rerun from failed model** keeps the models that finished and runs only the rest, on the release that ran them. **Rerun from start** runs every step of the release the environment pins now. When the server cannot continue from the failed model (`retry_unavailable`: a newer release is pinned, results were deleted) the page says **This run cannot continue from the failed model. You can rerun it from the start.** and only **Rerun from start** stays on. **Rerun from failed model** is shown only when the run failed on a model or a test; for any other kind of failure the page offers **Rerun from start** alone. The rest of the run page is described in [A pipeline run](./pipelines#a-pipeline-run).

A rerun repeats the same environment, day and inputs. A full refresh is not inherited. Through the API, a rerun with full refresh on production is refused (`confirmation_required`), because the rerun request has no field for the pipeline name. The screen only sends where to start (`from`), so you cannot hit this from the UI; use **Run now** with the name typed.

## Variables in step parameters

Text parameters of a step can hold variables written `{{ name }}`: the `select` and `exclude` of a dbt step, the `asset` of a wait on an asset, and the `message` of a notification. They are filled in when the run is planned, from the run's day. In the `sql` of `sql.query` and `wait.sql` a variable is accepted only where a value goes: it becomes a prepared-statement parameter bound apart from the text, never pasted into the SQL (see [`sql.query`](./pipelines#sqlquery)).

| Variable | Value |
|---|---|
| `{{ ds }}`, `{{ partition }}` | The partition day, `YYYY-MM-DD` |
| `{{ logical_date }}` | The day the run stands for |
| `{{ data_interval_start }}`, `{{ data_interval_end }}` | The start and the end of the run's data interval |
| `{{ params.<name> }}` | An input of the pipeline given when the run starts |
| `{{ outputs.<step>.<key> }}` | An output of an earlier step. Validate accepts it, but a run refuses it for now: steps do not have outputs yet |

The partition day also reaches every dbt step as a dbt variable, `var('egret_partition')` by default. A pipeline can rename it with `partition_var` in its `partition` block (lowercase letters, digits and `_`; it cannot be the name of an input). The value of `select` and `exclude` is checked after it is filled in: it must be a single selector (letters, digits and `_ . : + @ * / ,`, up to 500 characters, not starting with `-`). A value such as `tag:a --full-refresh` is refused with `param_invalid` at that parameter, so an input can never add a flag to a dbt command. A template that is not closed or names an unknown variable is `param_invalid` at the path `steps[i].params.<key>`.

A value given to an input (or a default, or a partition value) cannot contain `{` or `}`: a run that would put one into a parameter is refused with `param_invalid`, so two inputs side by side cannot join into a call. That rule is for rendered text fields; in the `sql` of a statement a value is a typed bind sent apart from the text. The bind types are text, int, float, bool, null, date and timestamp: `params.<name>` keeps its type (an input is declared string, int or bool, so float and null cannot come from an input; an integer larger than i64 is refused with "too large for a bound number"), `{{ ds }}` and `{{ partition }}` bind as a `DATE`, and `{{ logical_date }}`, `{{ data_interval_start }}` and `{{ data_interval_end }}` bind as timestamps. A list or map value cannot be bound. `{{ secret('NAME') }}` is not a variable: it is left as written in the file, and the step that supports it (an HTTP step's headers and body) opens it when it runs. Only a call written in the pipeline file is opened, never one that came in as an input.

### Secrets of the environment

An environment can attach workspace secrets (see [Environments and jobs](./environments-and-jobs)); a run reads them as `DBT_ENV_SECRET_<NAME>`. In the run's log lines and error messages the value is replaced with `***` when it appears as one piece of text on one line. That is all the scrubbing there is: a value printed over several lines, encoded (base64, for example) or written to an artifact is **not** scrubbed. If a secret was deleted after the environment was saved, the run fails when it starts. A freshness run gets no secrets.

## Errors and what the screen says

| Code | Status | Where | The screen says |
|---|---|---|---|
| `partition_invalid` | 422 | Run now | That day is outside the range this pipeline can run. Shown under **Day to run**, the popover stays open |
| `partition_invalid` | 422 | Rerun | The message the server sent; the screen has no sentence of its own for it here, so an empty message gives **Could not rerun.** |
| `param_invalid` | 422 | Run now | The message the server sent: a text param of a step has a template that cannot be filled in for this run (for example a variable that does not exist). Fix the step in the editor, where the same problem is marked at the field. |
| `kind_not_supported` | 400 | Run now, rerun | This kind of run cannot be rerun from here. |
| `dbt_not_configured` | 503 | Run now, rerun | dbt Studio is not switched on for this server. An administrator needs to configure the part that runs dbt sessions. |

:::note `dbt_not_configured`
A server with no executor answers `503 dbt_not_configured`. A server older than this version answered `501 not_implemented`; for that, Run now says **This is not available on the server yet.** and Rerun says **This part of dbt Studio is not available on this server yet.**
:::

Other answers shown as sentences: `partition_running` (That day is already running.), `pipeline_overlap_skipped` (A run is already in progress.), `confirmation_required` (Type the pipeline name to confirm.), `pipeline_not_deployed` and `invalid_vars`. A code the screen does not know gives a general sentence, never the code.

## Limits and known issues


## Further reading

- [Backfills](./backfills)
- [Runs](./runs)
