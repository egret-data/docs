---
sidebar_position: 5
---

# Expressions and templating

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

Almost every string in a flow can hold an expression: the text between `{{` and `}}`. Egret renders expressions with a port of Kestra's Pebble template language, so most Kestra expressions work unchanged. This page lists what is available, with the results seen when each was run on a demo instance, and what is not supported yet.

## Write an expression

```yaml
tasks:
  - id: say_hello
    type: io.kestra.plugin.core.log.Log
    message: "{{ vars.greeting }}, {{ inputs.customer | upper }}! Today is {{ now() | date('yyyy-MM-dd') }}."
```

An expression has a value, optionally followed by filters (`| upper`) and function calls (`now()`). A value can be a name from the context, a literal or a calculation.

| You write | You get |
|---|---|
| `{{ 1 + 2 * 3 }}` | `7` |
| `{{ 10 / 4 }}` | `2.5` |
| `{{ 7 % 3 }}` | `1` |
| `{{ 'a' ~ 'b' }}` | `ab` (join text) |
| `{{ true and not false }}` | `true` |
| `{{ 'x' in ['x', 'y'] }}` and `{{ 'x' isIn ['x', 'y'] }}` | `true` |
| `{{ vars.n > 2 ? 'big' : 'small' }}` | `big` (ternary) |
| `{{ vars.missing ?? 'fallback' }}` | `fallback` (when the value is missing or null) |
| `{{ vars.missing ??? 'undef' }}` | `undef` (only when the attribute is missing) |

Text and numbers keep their type: `{{ inputs.orders + 1 }}` adds when `orders` is an `INT` input. Use double quotes around the YAML string and single quotes inside the expression, as above, so the YAML stays valid.

### Statements

`{% %}` blocks work for control structures and loops:

```yaml
- id: list_items
  type: io.kestra.plugin.core.log.Log
  message: |
    {% for i in inputs.items %}[{{ i }}]{% endfor %}
```

With `items` set to `["a", "b", "c"]` this prints `[a][b][c]`.

## What a task can read

These names are available when a task renders. All of them were confirmed in a run.

| Name | What it is | Example |
|---|---|---|
| `inputs` | The flow's input values. | `{{ inputs.customer }}` |
| `vars` | The flow's `variables:`, plus any set by `SetVariables`. | `{{ vars.env }}` |
| `outputs` | Outputs of tasks that have finished. | `{{ outputs.summary.value }}` |
| `labels` | The execution's labels. | `{{ labels.team }}` |
| `flow` | The flow: `id`, `namespace`. | `{{ flow.id }}` |
| `execution` | The execution: `id`, `startDate`, `state`. | `{{ execution.id }}` |
| `task` | The current task: `id`, `type`. | `{{ task.type }}` |
| `taskrun` | The current task run: `id`, and `value` inside a loop. | `{{ taskrun.id }}` |
| `item` | In a `Loop`: `value`, `index`, and `key` for a map. | `{{ item.value }}` |
| `parent`, `parents` | The enclosing task run or runs, inside nested tasks. | |
| `kv('key')` | A value from the namespace's KV store. | `{{ kv('support_email') }}` |
| `trigger` | The trigger that started the run. Absent when no trigger did. See [The `trigger` variable](#the-trigger-variable). | `{{ trigger.date }}` |

A name that does not exist stops the task with an *undefined value* error unless you give a fallback with `??`. Two reasons you might hit it: the task you read has not finished yet, or the name is not provided. `trigger` exists only in a run a trigger started. These are **not** provided today: `envs`, `globals`, `execution.originalId` and `flow.revision`.

An id with a dash needs brackets: `{{ outputs['first-task'].value }}`. The editor refuses the dotted form.

## The `trigger` variable

When a trigger starts a flow, the flow's tasks can read `{{ trigger.* }}`. The fields depend on the trigger type.

| Trigger | Fields |
|---|---|
| Schedule | `trigger.date`, `trigger.next`, `trigger.previous` (RFC 3339 timestamps) |
| Webhook | `trigger.body` (the posted body; absent for a `GET` or an empty body), `trigger.headers.<name>` and `trigger.parameters.<name>` (each a list of values) |
| Flow | `trigger.outputs.<x>`, `trigger.executionId`, `trigger.namespace`, `trigger.flowId`, `trigger.state`, `trigger.startDate`, `trigger.endDate`, `trigger.executionLabels`, and the other fields of the triggering execution |

Every trigger type also sets `trigger._context.id` (the trigger's id) and `trigger._context.type` (the trigger's class name).

```yaml
id: nightly-report
namespace: docs.demo
tasks:
  - id: say-when
    type: io.kestra.plugin.core.log.Log
    message: "Fired for {{ trigger.date }}, next at {{ trigger.next }}"
triggers:
  - id: nightly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 2 * * *"
```

```yaml
id: order-intake
namespace: docs.demo
tasks:
  - id: show-body
    type: io.kestra.plugin.core.log.Log
    message: "Received {{ trigger.body }} from {{ trigger.headers['user-agent'][0] }}"
triggers:
  - id: incoming
    type: io.kestra.plugin.core.trigger.Webhook
    key: orders-demo-key
```

Rules:

- `trigger` is **absent** in a run that no trigger started: a `Subflow` child, or an execution a person or the API started before the read-only change. Reading `{{ trigger.x }}` there fails to render. Guard it with `??` if the flow can start both ways.
- A **Replay** of a run a trigger started keeps `trigger.*`, with the same values as the original.
- A Flow trigger's own `when:` and `inputs:` are evaluated before the fired run exists, so they do **not** see `trigger.*`. The variable is for the fired flow's tasks. Inside a Flow trigger's `inputs:`, `{{ trigger.outputs }}` still works as described in [Flow and webhook triggers](../triggers/flow-and-webhook.md).

## Filters

Apply a filter with `|`. These are registered:

| Group | Filters |
|---|---|
| Text | `capitalize`, `title`, `upper`, `lower`, `trim`, `replace`, `escape`, `escapeChar`, `slugify`, `startsWith`, `endsWith`, `split`, `substringBefore`, `substringBeforeLast`, `substringAfter`, `substringAfterLast`, `indent`, `nindent`, `urldecode` |
| Regular expressions | `regexExtract`, `regexMatch`, `regexReplace` |
| Numbers | `abs`, `number`, `format` |
| Lists and maps | `first`, `last`, `join`, `length`, `reverse`, `sort`, `slice`, `distinct`, `flatten`, `chunk`, `keys`, `values` |
| Dates and time | `date`, `dateAdd`, `timestamp`, `timestampMilli`, `timestampMicro`, `timestampNano` |
| Formats and hashes | `toJson`, `toIon`, `yaml`, `jq`, `md5`, `sha1`, `sha512` |
| Other | `default`, `string`, `className` |

Verified examples:

| Expression | Result |
|---|---|
| `{{ inputs.name \| upper }}` | `EGRET WORKFLOWS` |
| `{{ inputs.name \| title }}` | `Egret Workflows` |
| `{{ 'egret workflows' \| slugify }}` | `egret-workflows` |
| `{{ inputs.nothing \| default('fallback') }}` | `fallback` |
| `{{ inputs.items \| join('-') }}` | `a-b-c` |
| `{{ '2026-10-19T08:30:00Z' \| date('yyyy/MM/dd HH:mm') }}` | `2026/10/19 08:30` |
| `{{ '2026-10-19' \| date('EEEE') }}` | `Monday` |
| `{{ 'order-1042' \| regexExtract('[0-9]+') }}` | `1042` |
| `{{ 'a1b2' \| regexReplace('[0-9]', '#') }}` | `a#b#` |
| `{{ '%05d' \| format(42) }}` | `00042` |
| `{{ inputs.items \| toJson }}` | `["a","b","c"]` |
| `{{ '{"a":1}' \| jq('.a') \| first }}` | `1` |

Date patterns follow Java's `DateTimeFormatter`, so `yyyy-MM-dd HH:mm:ss` and `EEEE` behave as in Kestra. The filters `urlencode`, `base64encode` and `base64decode` are not available yet. The `number` filter accepts only text input.

## Functions

| Group | Functions |
|---|---|
| Time | `now()`, `dayOfMonth`, `dayOfWeek`, `hourOfDay`, `monthOfYear`, `isWeekend`, `isDayWeekInMonth`, `isLastWorkingDay`, `isPublicHoliday` (needs a country code) |
| Identifiers and numbers | `uuid()`, `id()`, `ksuid()`, `nanoId()`, `randomInt(lower, upper)`, `randomPort()`, `range(from, to)` (inclusive) |
| Parsing | `fromJson`, `fromIon`, `yaml` |
| Execution | `tasksWithState('SUCCESS')`, `loopOutputs`, `fetchContext`, `printContext` |
| Storage and files | `read`, `fileSize`, `fileExists`, `isFileEmpty`, `fileURI` (these read execution files) |
| Store | `kv('key')` |

The time, identifier, parsing and `kv` functions were run on a demo instance. `fileExists` and its siblings answer for files an execution wrote, and refuse other URIs. Not supported yet: `max`, `min`, `currentEachOutput`, `render` and `errorLogs` (each answers *not implemented yet* and fails the task). `http()` is refused on purpose, because an expression renders inside the control plane and a request from there would leave from the server's own network. `secret()` resolves on Kestra plugin tasks and on the surfaces listed in [Where `secret()` works](#where-secret-works) below; everywhere else the editor reports `secret_outside_plugin_task`. A flow that calls it also needs the `workflow:use_secrets` permission to be saved, on every surface.

## Where `secret()` works

`secret('name')` reads a workspace secret. It resolves in these places, and a value it hands out is masked (`******`) in the execution's logs and in a failed run's message:

- the properties of a Kestra plugin task;
- the `message:` of a `Log`;
- a task's `runIf:` (only the true or false verdict is stored, never the rendered text);
- a flow input's `defaults:`. The value is **sealed** like a [`SECRET` input](./inputs-and-outputs.md#secret-inputs): stored encrypted, shown as `******`, and revealed only to the execution's own expressions;
- the `inputs:` of a Webhook trigger, and the `inputs:` and `when:` of a Flow trigger (inputs are sealed, `when` stores only its verdict);
- the **`env:` map of a script task** (a shell, script or commands task such as `io.kestra.plugin.scripts.*`, `egret.container` or `egret.script.python`). See [Secrets in a script task](#secrets-in-a-script-task).

It is still **refused** in these places, because each would write the value where a reader without `workflow:use_secrets` could read it: a KV `Set` or `Put` value or key, a flow or task output `value:`, `Return.format`, a script task's `commands`, `script`, `beforeCommands` and `inputFiles` (only its `env:` is allowed), a Webhook's `key:`, a Schedule trigger's templated `inputs:`, and a `dependsOn` condition's `when:`. A Pause's `onResume` input defaults are refused too. The editor reports `secret_outside_plugin_task` for them when you save.

:::caution
Do not build a `secret()` name from request data a caller controls. In a Webhook trigger's `inputs:`, `{{ secret(body.name) }}` lets whoever calls the webhook choose which workspace secret is read into the (sealed) input. The value stays sealed and masked, but name the secret literally, as in `secret('NAME')`.
:::

## Secrets in a script task

A script task takes a secret through its `env:` map only. Put the secret in `env:` and read the environment variable in your command. `secret()` stays refused inside `commands:`, `script:`, `beforeCommands:`, `inputFiles:` and the other fields of the task.

```yaml
- id: call-api
  type: io.kestra.plugin.scripts.shell.Commands
  containerImage: curlimages/curl:8.10.1
  env:
    API_TOKEN: "{{ secret('API_TOKEN') }}"
  commands:
    - curl -sf -H "Authorization: Bearer $API_TOKEN" https://api.example.com/v1/health
```

The value is masked (`******`) in the task's stdout and stderr logs. How it reaches the container depends on the runner:

- **Kubernetes runner:** Egret creates a per-task Kubernetes `Secret` and the pod refers to it with `secretKeyRef`, so the pod spec (`kubectl get pod -o yaml`) shows a reference, not the value. The `Secret` is owned by the pod and is garbage-collected with it. The engine's service account needs the `create` right on Secrets in the task namespace; see [Kubernetes](../../deploy-operate/kubernetes.md#task-runner-permissions).
- **Docker runner:** the value goes through `--env-file`, so it stays off the host's process list.

:::caution
On the Docker runner the value **is still visible with `docker inspect`** on the container, to anyone who can reach the Docker daemon (KI-365). A secret value that contains a newline is **refused** on the Docker runner. Use the Kubernetes runner for multi-line secrets such as PEM keys or JSON credentials.
:::

Known limits:

- A `secret()` in an input default resolves only when a run starts from a Schedule or a Webhook trigger. On a `Subflow` child, a **Replay** with replaced inputs, a Pause `onResume` and a Flow-trigger fire, the default stays raw and the run fails at render with the `secret()` refusal. Nothing leaks (KI-363).
- If the secret store is unavailable, a Flow trigger whose `when:` calls `secret()` cannot render, and the event is skipped instead of retried. Nothing leaks (KI-364).

## How rendering behaves

- **Rendering repeats.** A value that renders to text that itself contains an expression is rendered again, up to 100 times.
- **Strict variables.** A missing name is an error, not an empty string. Use `??` for optional values.
- **Raw text.** Wrap text in `{% raw %}` … `{% endraw %}` to print braces literally.
- **Output limits.** A rendered value has a size cap, and a task fails with a message naming the cap when it is crossed.
- **Errors.** A failing expression fails its task with a message such as `undefined value (in <string>:1)`, shown in the **Logs** tab.

:::tip
Test an expression before you build on it: put it in a `Log` task with `allowFailure: true` in a saved flow and let a trigger start a run — a Schedule or a Webhook — then read the line in the **Logs** tab. Legacy workflows are read-only in the UI and in the API, so neither the **Run** button nor the start route works.
:::

## Limits and known issues

- `YAML` inputs are text in expressions.
- `errorLogs()`, `render()`, `max()` and `min()` fail. See [Retries, errors and timeouts](./error-handling.md) for how to react to a failure without `errorLogs()`.

## Further reading

- [Inputs and outputs](./inputs-and-outputs.md)
- [Flow YAML reference](./yaml-reference.md)
- [Kestra's documentation](https://kestra.io/docs), for the language itself
