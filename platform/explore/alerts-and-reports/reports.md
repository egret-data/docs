---
sidebar_position: 3
---

# Reports

A report delivers a dashboard or a chart to a list of recipients on a schedule, so people who never open Egret still see the numbers. Use a report for the Monday sales summary or a daily CSV of one chart's data.

![The Reports tab with five reports, all of them active](/img/platform/alerts/reports-list.png)

## Create a report

1. Go to **Explore → Alerts & Reports**, open the **Reports** tab and press **+ Report**.
2. On **General**, name the report and choose its owners.
3. On **Contents**, choose what to deliver and in which format.
4. On **Schedule**, choose when it runs. See [Schedules and limits](./schedules).
5. On **Notification**, add destinations and write the message. See [Notifications](./notifications).
6. Press **Create**.

The **General** tab is the same as for an [alert](./create-an-alert#general). A report has no condition: it delivers on every run. You can also start a report from a dashboard: **Subscribe…** in the dashboard's row menu or the dashboard page's **⋯** menu opens this form with the dashboard already chosen.

## Contents

![The Contents tab: Deliver, Dashboard, Format and + Add another](/img/platform/alerts/editor-report.png)

| Setting | What it does |
|---|---|
| **Deliver** | **A dashboard** or **A chart**. |
| **Dashboard** or **Chart** | The object to deliver. The label follows the choice above. |
| **Also include dashboard** or **Also include chart** (via **+ Add another**) | Adds another object of the same kind as an extra page of the same document. One report cannot mix dashboards and charts. |
| **Format** | **PNG image**, **PDF**, **CSV data** or **Text**. A dashboard can only be **PNG image** or **PDF**: the picker hides **CSV data** and **Text** once **Deliver** is **A dashboard**. |

![The Format picker for a dashboard report: only PNG image and PDF are offered, with the rule under Format](/img/platform/alerts/editor-report-format.png)

### Formats

| Format | What recipients get | Needs the renderer |
|---|---|---|
| **PNG image** | The picture inside the email body, not as a file. | Yes |
| **PDF** | A file attached to the email and named after the report, for example `leadership-weekly-pack.pdf`. Several objects are always delivered as one PDF with one sheet per object, so the format switches to PDF when you add a second object. The sheets are A4, and the page is laid out at the sheet's width, so text and charts print at full size. | Yes |
| **CSV data** | The data behind the chart as an attached `.csv` file with a header row. Charts only. | No |
| **Text** | The data as a plain table in the message body, one row per line, for example `F \| 1,035,681,023.49`. Charts only. | No |

CSV and text read the chart's query result directly and write numbers the way the chart's table shows them by default: rounded to at most three decimals, with trailing zeros dropped. Integers keep every digit.

| Format | Example |
|---|---|
| **Text** | `1,035,681,023.49`, digits grouped |
| **CSV data** | `1035681023.49`, not grouped, so a spreadsheet reads it as a number whatever its locale |

A column's own format settings (decimals, currency, prefix and so on) are not applied; only the table's defaults are. Round or format the value in the chart's SQL if you need something else.

## What recipients get

A report sends one email to all the addresses of an email destination. The subject is your **Email subject**, or `[egret] <report name> report` when you leave it blank. When the name already ends in the word *report*, the subject is `[egret] <report name>`, so `Weekly report` does not mail as `Weekly report report`. The body has the report name as a heading, your **Opening note**, the result (the picture for PNG, a line saying the file is attached for PDF and CSV, the table for text), your **Closing note**, and an **Open in egret** button that links to the first object. The plain-text part of the email carries the opening note, the result and the closing note in that order, leaving out an empty note.

![A PNG report of the Executive summary dashboard as it arrives, in the demo stack's Mailpit inbox](/img/platform/alerts/mail-report-png.png)

![A two-dashboard PDF report as it arrives: the message with the PDF attached](/img/platform/alerts/mail-report-pdf.png)

![A text report: the chart's three rows in the message body](/img/platform/alerts/mail-report-text.png)

### PNG and PDF need the renderer

Charts and dashboards are drawn in a browser, so PNG and PDF reports are produced by a separate rendering service (`egret-renderer`). Egret asks it to open a print page for each object ([what the print page draws](../dashboards/export-and-reports#scheduled-report-rendering)), waits until every chart has drawn, and captures the page. If the service is not deployed or cannot be reached, the run fails and the run log shows the cause, for example `render failed: error sending request for url (http://renderer:8080/render)`.

:::note Demo stack
The Docker demo stack runs the renderer and sends every email to Mailpit (`http://localhost:8025`), which is where the pictures on this page come from. Nothing leaves the machine.
:::

On the demo stack a one-dashboard PNG took about 10 seconds, and the six-card **Sales performance** dashboard about 20 seconds as a PDF. The renderer draws the objects of a multi-object PDF one after the other and waits up to 20 seconds for each page to finish drawing, so Egret's time limit grows with the number of objects: **30 seconds per object, plus 30 seconds** (60 seconds for one object, 90 for two, 180 for five). A five-dashboard PDF that took 36.9 seconds was delivered.

A render that runs past the limit fails with `render failed: the renderer did not finish within 90s for 2 page(s) (timeout)`. A page that never signals it is ready fails earlier with the renderer's own message, for example `print page … did not signal readiness within 20000ms (timeout)`: a dashboard with many cards can hit this, so split it or deliver fewer cards.

## A worked example

These reports were created on the demo workspace and run with **Run now** and on their schedule:

| Report | Deliver | Format | Result |
|---|---|---|---|
| **Revenue by status CSV** | Chart **Revenue by status** | **CSV data** | **Success**. `finance@example.com` received `revenue-by-status-csv.csv`. |
| **Revenue by status (text)** | Chart **Revenue by status** | **Text** | **Success**. The three rows were in the message body. |
| **Executive summary snapshot** | Dashboard **Executive summary** | **PNG image** | **Success**. The picture was in the message body. |
| **Leadership weekly pack** | Dashboards **Executive summary** and **Weekly sales review** | **PDF** | **Success**. A two-page PDF, one dashboard per page, rendered in about 26 seconds. |
| **Sales performance weekly digest** | Dashboards **Sales performance** and **Executive summary** | **PDF** | **Error** on every run before platform #726, when the time limit was a fixed 30 seconds. |

A successful run shows **Notification sent** in the run log's **Detail** column; a failed one shows the error. See [Run history](./run-history).

## Reports and grace

Reports ignore the grace period. A report that runs on its schedule always delivers.

## Limits and known issues

- A report that delivers a dashboard cannot be **CSV data** or **Text**, because a dashboard has no single table. Creating or updating one through the form or the API answers `422` with code `report_format_invalid`. Reports saved before this rule with a dashboard and CSV or text never rendered (every run failed with *report is missing its chart*); an upgrade moves them to **PDF** and **pauses** them so a previously failing schedule does not start mailing PDFs, so check the format and re-enable each one by hand (KI-186).
- CSV and text reports apply the table's default number format, not a column's own format settings (KI-266).
- Report subjects accept the same placeholders as alerts, for example `Weekly sales overview - {{date}}`.

## Further reading

- [Notifications](./notifications)
- [Dashboards](../dashboards)
- [Workspace settings → Notifications](../../workspace-settings/notifications)
