---
sidebar_position: 3
---

# Flow and webhook triggers

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

A **Flow** trigger starts a flow when other flows end. A **Webhook** trigger starts a flow when an outside system calls a URL. Both are declared under `triggers:` and listed on the [Triggers](./index.md) page.

## Flow triggers

```yaml
id: after-heartbeat
namespace: docs.demo
description: Runs after every successful nightly-heartbeat execution.
tasks:
  - id: react
    type: io.kestra.plugin.core.log.Log
    message: The heartbeat finished successfully
triggers:
  - id: on_heartbeat
    type: io.kestra.plugin.core.trigger.Flow
    states:
      - SUCCESS
    dependsOn:
      - namespace: docs.demo
        flowId: nightly-heartbeat
```

Each time `nightly-heartbeat` ended `SUCCESS`, this flow started once. The new execution's **Trigger** column says **Flow trigger**, and the upstream execution lists it under **Child executions**.

| Property | What it does | Default |
|---|---|---|
| `states` | The end states that count. | all end states |
| `dependsOn` | A list of upstream flows. Each entry takes `namespace`, `flowId`, `states`, `labels` and `when`. | none |
| `mode` | `ALL`, `ANY` or `AT_LEAST` (with `minSatisfied`): how many `dependsOn` entries must be met. | `ALL` |
| `window` | The time window in which the entries must be met: `every`, `offset`, `lookback`, `deadline`, `from`, `to`, `timezone`. | a fixed duration |
| `when` | An extra condition. | `true` |
| `inputs`, `labels` | Values passed to the new execution. | none |

:::warning Always restrict a flow trigger
A Flow trigger with no `dependsOn` and no `when` fires on every execution that ends in the workspace, including its own. Two such flows can trigger each other without end. Name the upstream flow in `dependsOn`.
:::

A trigger on `states: [FAILED]` starts once for each failed attempt when the source task has a `retry:`: the execution is `FAILED` before it is `RETRYING`.

Upstream flows that live in the same workspace are resolved when you save. A flow trigger that names a flow that does not exist saves without a warning and never fires. The **Triggers** drawer shows the **Flow trigger** section: the states heard, whether it is **Listening**, the mode, the window, and each condition as *Met* or *Not met* in the window that is open now. A condition that is met fires the trigger and the window closes, so on the demo stack `docs.demo.nightly-heartbeat` showed *Not met* and *No window is open* again after the heartbeat had run three times and started `after-heartbeat` each time.

![The details drawer of a flow trigger: states heard, listening, mode, window and the dependsOn condition](/img/platform/workflows/trigger-flow-details.png) The **Dependencies** tab of a namespace draws the link as a dashed arrow ([Namespaces](../namespaces/index.md)).

### Stop after a failure (`stopAfter`)

A Flow trigger also honours `stopAfter`: a list of execution end states that switches the trigger off. When an execution the Flow trigger started ends in one of them, the trigger is disabled and listens no more until you switch it on again.

```yaml
triggers:
  - id: after-heartbeat
    type: io.kestra.plugin.core.trigger.Flow
    states: [SUCCESS]
    stopAfter: [FAILED]
```

This is an egret extension: upstream Kestra does not act on `stopAfter` for Flow (or webhook) triggers, while egret honours it for every trigger type.

## Webhook triggers

```yaml
id: order-webhook
namespace: docs.demo
inputs:
  - id: source
    type: STRING
    defaults: unknown
tasks:
  - id: handle
    type: io.kestra.plugin.core.log.Log
    message: "Order received from {{ inputs.source }}"
triggers:
  - id: incoming
    type: io.kestra.plugin.core.trigger.Webhook
    key: orders-demo-key
    inputs:
      source: webhook
```

The trigger's URL path is `/workflows/v1/{workspace}/executions/webhook/{namespace}/{flowId}/{key}`; for this flow it is `/workflows/v1/default/executions/webhook/docs.demo/order-webhook/orders-demo-key`. The drawer shows it with the key hidden, a **Reveal** button and a **Copy** button, and says *This path is served by the egret backend, at whatever host your operator exposes for webhooks.*

![The details drawer of a webhook trigger with the key hidden and the Reveal and Copy buttons](/img/platform/workflows/trigger-webhook-details.png) The key in the path is the only credential and the endpoint needs no login, so treat the key as a secret.

:::note Off by default, opt-in route for the Helm chart
Webhooks are disabled unless the operator sets `EGRET_WORKFLOW__WEBHOOKS_ENABLED=true` (the Helm value `workflow.webhooksEnabled=true` sets that variable and the edge route). When off, the routes are not mounted: the URL answers 404, and the **Triggers** page says *Webhooks are off on this server; their URLs answer 404.* The Docker demo stack runs with webhooks off, so what follows comes from the source and the API, not from a live call.

When `workflow.webhooksEnabled` is true, the chart routes **only** `/workflows/v1/` to the backend — on the Helm ingress and on the frontend nginx — and never the broader `/workflows/` path. With the ingress disabled, the frontend Pod mounts a location snippet only for that value. For a proxy of your own, route `/workflows/v1/` to the backend service and nothing wider. When the value is off, neither edge changes.

The endpoint is anonymous by design: this route adds no authentication. The **key in the URL** is the only credential, so treat the key as a secret. The backend protects the surface with:

- a **rate limit** of 60 attempts per 60 s per `(workspace, namespace, flow)` target, counting every attempt whether the key matches or not and answering 429 when the budget is spent;
- a **concurrency bulkhead** of 16 in-flight webhook requests and a 256 KiB body cap.

Both limits are in-process: with N replicas a caller gets N times the stated rate, and both reset when the process restarts.
:::

| Property | What it does | Default |
|---|---|---|
| `key` | The secret in the URL. It may be an expression such as `"{{ flow.id }}"`. | required |
| `inputs` | Values for the flow's inputs. They may read the request as `{{ trigger.body }}`, `{{ trigger.headers }}` and `{{ trigger.parameters }}`. | none |
| `when` | A condition checked per request. See [Ignore some requests](#ignore-some-requests-when). | `"true"` |
| `labels` | Labels added to the fired execution. See [Labels](#labels). | none |
| `stopAfter` | End states that switch the trigger off. See [Stop after a failure](#stop-after-a-failure-stopafter). | none |
| `wait`, `returnOutputs`, `responseCode`, `responseContentType` | Answer the request with the execution's result. See [Synchronous response](#synchronous-response). | `wait: false` |
| `fetchType` | What to do with the body. Storing it in internal storage (`STORE`) is not supported. | none |

The route accepts `GET`, `POST` and `PUT`. A request with a multipart body is refused with a message. A switched-off webhook answers 409 and starts nothing.

### Labels

The trigger's own `labels` are added to the execution a request fires. Values are rendered against the request: `{{ trigger.body }}`, `{{ trigger.headers.* }}` and `{{ trigger.parameters.* }}`. The effective order is the flow's labels, then the trigger's. A label whose template fails to render is left out; the execution still starts.

```yaml
triggers:
  - id: incoming
    type: io.kestra.plugin.core.trigger.Webhook
    key: orders-demo-key
    labels:
      - key: source
        value: "{{ trigger.headers['x-source'] }}"
      - key: tier
        value: gold
```

### Ignore some requests (`when`)

`when` is a condition evaluated when the request arrives, before `inputs:` are rendered. If it renders falsy, or fails to render, the call returns **HTTP 204 No Content** and no execution is created. A truthy or absent `when` fires normally.

```yaml
triggers:
  - id: incoming
    type: io.kestra.plugin.core.trigger.Webhook
    key: orders-demo-key
    when: "{{ trigger.body.event == 'order.created' }}"
```

### Stop after a failure (`stopAfter`)

`stopAfter` is a list of execution end states. When an execution this webhook started ends in one of them, the trigger is disabled, and later calls to its key answer 409 *the trigger is disabled* until you switch it on again.

```yaml
triggers:
  - id: incoming
    type: io.kestra.plugin.core.trigger.Webhook
    key: orders-demo-key
    stopAfter: [FAILED]
```

egret enforces the disable at the webhook route.

### Synchronous response

By default a call returns at once with the new execution in state `CREATED`. Set `wait: true` to hold the response open until the execution ends.

| Property | What it does | Default |
|---|---|---|
| `wait` | `true` holds the response until the execution ends. | `false` |
| `returnOutputs` | `true` makes the response body the flow's outputs map. | `false` |
| `responseCode` | The HTTP status. A template is rendered against the ended execution, so `{{ execution.outputs.<id> }}` and `{{ outputs.<task>.<field> }}` work. An invalid code yields 500. | 500 if the execution `FAILED`, otherwise 200 |
| `responseContentType` | The response `Content-Type` header. | JSON |

```yaml
id: order-hook
namespace: company.team
tasks:
  - id: handle
    type: io.kestra.plugin.core.log.Log
    message: "received {{ trigger.body }}"
outputs:
  - id: status
    type: STRING
    value: "201"
  - id: echo
    type: STRING
    value: "{{ trigger.body }}"
triggers:
  - id: hook
    type: io.kestra.plugin.core.trigger.Webhook
    key: order-key
    wait: true
    returnOutputs: true
    responseCode: "{{ execution.outputs.status }}"
```

The call waits for the run, then answers HTTP 201 with the body `{"status": "201", "echo": ...}`. The body comes from the flow's `outputs:` block. `responseCode` is rendered against the ended execution: `outputs` holds each task's outputs, and `execution` holds `{id, state, outputs}`, so flow outputs are read as `{{ execution.outputs.<id> }}`. A literal such as `responseCode: 201` also works.

#### Differences from Kestra

- The wait is capped at **55 seconds**; Kestra waits indefinitely. If the execution has not ended by then, egret returns the current, non-terminal execution with HTTP 200.
- egret polls the execution about once a second instead of subscribing to a stream, so a waited response can lag the real end by up to that interval.
- `responseContentType` sets the header. With `returnOutputs` the body is the JSON of the outputs map; egret does not re-serialise it into another text form.
- `responseCode` templates see `outputs` and `execution`, not Kestra's full run context.
- A task id used in `{{ outputs.<id> }}` must have no hyphen: the template engine reads `outputs.my-task` as a subtraction.
- `fetchType: STORE` and `multipart/form-data` bodies are still refused.

## Limits and known issues

- Task expressions read `trigger.*` (body, headers, parameters; see [The `trigger` variable](../flows/expressions.md#the-trigger-variable)). A Flow trigger's own `when:` and `inputs:` do not.
- Flow triggers fire from saved drafts; a draft with a Flow trigger listens at once.
- `{{ trigger.outputs }}` holds the triggering execution's [flow outputs](../flows/inputs-and-outputs.md#flow-outputs) and can be used in a Flow trigger's `inputs:` and in the fired flow's tasks. For a `dependsOn` trigger, the event's outputs are merged with the window's. If the merged outputs would pass 16 MiB the trigger does not fire on that event, the window is kept and the log names the sizes.

## Further reading

- [Triggers](./index.md)
- [Schedule triggers](./schedule.md)
- [Runtime and operations](../runtime.md)
