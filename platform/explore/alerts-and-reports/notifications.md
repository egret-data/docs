---
sidebar_position: 5
---

# Notifications

The **Notification** tab says who hears about an alert or report, through which channels, and what the message says. The email server and the Slack app themselves are configured once per workspace under [Workspace settings → Notifications](../../workspace-settings/notifications); this tab only chooses where each item sends.

The tab is one `Setting | Details | Value` table: a **Deliver to** group with one row per destination and an **Add a destination** row, then the **Message** group and, for an alert only, the **Attachment** and **Delivery** groups. A row whose explanation is longer than one line shows the first line in **Details** and the rest behind an info button beside it.

![The Notification tab with an email, a webhook and a Slack destination](/img/platform/alerts/editor-destinations.png)

## Deliver to

On the **Add a destination** row, press **Add delivery method** and choose **Email**, **Slack** or **Webhook**. Each destination becomes a row of the **Deliver to** group, named by its kind; you can add several, including several of the same kind, and remove one with the trash icon beside its first field. An item with no destination still runs and records its result, but tells nobody: the **Add a destination** row then reads *None yet: runs are recorded, but nobody is told.*

### Email

| Field | What it does |
|---|---|
| **Addresses** | Comma-separated recipients, for example `ops@example.com, data-team@example.com`. |

All addresses on one email destination receive a single message. For an alert the triggering rows are attached as a CSV file named after the alert, for example `urgent-open-orders-exist.csv`. Sending needs SMTP configured for the workspace; without it the run is an **Error** with `email: smtp is not configured for this workspace` in its detail. What an email looks like is shown in [Create an alert](./create-an-alert#what-the-recipient-gets) and [Reports](./reports#what-recipients-get).

### Slack

| Field | What it does |
|---|---|
| **Channel** | The channel to post to, for example `#data-alerts`. |

The credential lives in the workspace's Slack app, set in **Workspace settings → Notifications**. The bot needs the `chat:write` permission and an invite to the channel. Slack receives the message text only, not the rows. Without a configured app the run is an **Error** with `slack #channel: no slack bot token is configured for this destination`. If no other destination took the message, no grace period starts, so the next scheduled run tries again.

:::note Demo stack
The demo workspace has no Slack app, because a working one needs a real Slack workspace and bot token. A Slack destination there records the error above; posting to a channel could not be observed.
:::

### Webhook

| Field | What it does |
|---|---|
| **URL** | The endpoint Egret sends a `POST` to. |
| **Signing secret** | Optional. When set, each request carries an `X-Egret-Signature` header with the hex HMAC-SHA256 of the request body, so the receiver can check it came from Egret. A stored secret shows as **Unchanged**; **Remove the stored secret** clears it on save. |

The request body is JSON:

```json
{
  "schedule": "Pending orders above 100",
  "schedule_id": "712ee132-5284-4d0f-9534-067005936311",
  "type": "alert",
  "state": "success",
  "value": 363.0,
  "triggered_at": "2026-10-19T16:18:48.753805Z",
  "rows": [{ "n": 363 }]
}
```

The field names are fixed. `type` names the kind of item (`alert`, `dataapi_alert` or `report`), `state` is the run state, `value` is the measured number, and `rows` holds the triggering rows as JSON objects. A report sends the same shape with `value` and `rows` set to `null`. The payload shape comes from the source: on the demo stack the only receivers Egret may reach are public hosts, and a public test endpoint (`https://example.com/egret-hook`) answered `405`, so no request body was captured.

Verify a signature by computing the HMAC-SHA256 of the raw body with your secret and comparing it, in constant time, with the header:

```bash
printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$SECRET"
```

Webhook delivery has guard rails:

- The request times out after 10 seconds, and redirects are **not** followed, because a redirect would be a second destination that bypasses the checks.
- A destination that resolves to a private, loopback or link-local address is refused before any request is sent: `webhook host resolves to a blocked address (127.0.0.1): loopback`, or for a container on the same Docker network `webhook host resolves to a blocked address (172.24.0.5): private`. An operator can allow specific in-cluster hosts with the `automation.webhook_allow_hosts` setting. The editor says so under the webhook **URL** field; the allowlist itself stays an operator setting.
- A response that is not `2xx` is recorded with its status, for example `webhook example.com: webhook returned 405`.

In the run log a webhook is named by its host only (`webhook example.com: …`), never by its full URL, because the path or query of a webhook URL often carries its secret.

## Message

| Setting | What it does | Default |
|---|---|---|
| **Email subject** | The subject line. Placeholders: `{{date}}`, `{{time}}`, `{{datetime}}`, `{{day}}`, `{{month}}`, `{{year}}`, `{{weekday}}`, `{{name}}`. Dates and times use the schedule's timezone. Under the box, **Sends as** previews the subject with today's values. | `[egret] name triggered` for an alert, `[egret] name report` for a report (`[egret] name` when the name already ends in the word *report*) |
| **Opening note** | Plain text above the result, at the top of the notification. Say why the alert exists and who to ask. | Empty |
| **Closing note** | Plain text below the result, before the **Open in egret** button. Say what to do about it. | Empty |

The notes appear in both the HTML and the plain-text part of the email, for every kind of alert — an engine alert with or without a chart or dashboard attachment, a dbt alert and a Data API alert — and for reports. In the plain-text part, which some mail clients show, the opening note comes first, then the result line, then the closing note. An empty note is left out.

## Attachment

For an **alert**, **Also show a chart or dashboard** attaches a rendering of a chart or dashboard next to the numbers.

| Setting | What it does |
|---|---|
| **Attachment object type** | **A dashboard** or **A chart**. |
| **Attachment object** | Which one. |
| **Attachment format** | **PNG image, shown here in the message** or **PDF, as a file**. |
| **Image width (px)**, **Image height (px)** | Override the size of a PNG attachment. They take effect only when both are set; leave either blank and both fall back to the default size. A PDF attachment uses neither: it is laid out on A4 sheets (see [Export, reports and print](../dashboards/export-and-reports#scheduled-report-rendering)). |

A PNG attachment is shown inside the message between the opening note and the result, as in the example on [Create an alert](./create-an-alert#what-the-recipient-gets); a PDF arrives as a file. Rendering a chart or dashboard needs the rendering service and adds the render time to the run (about 25 seconds for the four-card **Order operations** dashboard on the demo stack); see [Reports](./reports#png-and-pdf-need-the-renderer).

![The Notification tab of an existing alert: email and webhook destinations, subject, notes and a dashboard attachment](/img/platform/alerts/editor-attachment.png)

## Delivery

### Don't send when there are no rows

For an alert, tick this to skip the notification when the query returned no rows. The run still happens and is recorded as **Not triggered**; only the message is skipped.

The **Delivery** group and this setting are shown for alerts only. Reports and Data API alerts do not read it, so their Notification tab does not offer it; a value already stored on one of them (for example through the API) is kept and sent back unchanged when you save.

## When delivery fails

Egret tries every destination of a run, even after one has failed. A run is **Success** only when every destination took the message; otherwise it is **Error**, the item counts as failing in the list, and the run log's **Detail** column names each destination that failed, for example `webhook 127.0.0.1: webhook host resolves to a blocked address (127.0.0.1): loopback; slack #ops: no slack bot token is configured for this destination`.

A mail server that does not accept a message within 30 seconds counts as failed.

What happens next depends on whether anyone received the message:

| Outcome of the run | State | Grace period |
|---|---|---|
| Every destination took the message | **Success** | Starts |
| Some destinations took it, others failed | **Error** | Starts, so the recipients who got it are not sent the same message again on every run |
| Every destination failed | **Error** | Does not start: the next scheduled run tries again |

An item with no destination at all counts as delivered. A note about a message that did go out, such as an attachment that was skipped, is shown in **Detail** but does not make the run an **Error**. See [Run history](./run-history).

## Limits and known issues

- Webhooks to loopback and private addresses are blocked unless an operator allow-lists the host, so a local receiver cannot be used for testing without that setting; the editor says so under the URL field. The demo stack does not set it.
- Slack messages do not carry the rows. Slack delivery was not observed on the demo stack (no Slack app).

## Further reading

- [Workspace settings → Notifications](../../workspace-settings/notifications)
- [Run history](./run-history)
