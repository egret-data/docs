---
sidebar_position: 5
---

# Shared objects

**Workspace settings → Access → Shared objects** is a workspace-wide roll-up of everything that has been shared with someone: dashboards, charts, datasets, folders, saved queries, data apps, Egret Sheets workbooks, workflows and alerts (which also covers reports), and who holds a grant on each. It is the place to audit sharing and to change it in one spot.

![The Shared objects page: five shares on a dashboard, a chart and a dataset, one of them denied](/img/platform/admin/ws-shares.png)

Only workspace admins can view shares. The page is hidden from everyone else's settings menu; opened by its address it shows *You don't have access to this section.* with *Only a workspace admin can view the shared objects.* Until something is shared the page shows *Nothing shared in this workspace yet.*

## The roll-up

There is one row per **object and principal** pair. A summary strip counts the **shares**, the **objects** and the **denied** shares. Two filters narrow the list: by object **kind** (only the kinds present are offered) and by **effect** (allow or blocked).

| Column | Meaning |
|---|---|
| **Object** | The kind badge (for example `dashboard`) and the object's name. |
| **Principal** | The user's email or group's name, with a **User** or **Group** badge. |
| **Role** | `ws_viewer` (can view) or `ws_editor` (can edit and manage). |
| **Effect** | **Allow**, or **Deny** for a blocked share: a deny blocks the principal on this object. |
| **Expires** | The expiry date, or a dash. An expired share shows an **Expired** badge. |

Columns are sortable. A null expiry sorts last.

## What a block covers

A **Deny** share (a blocked share) removes the principal's access to that one object, and to the objects inside it when the object is a folder. It wins over any role the person holds in the workspace, and over any other share. Deleting a folder that still has an active Blocked grant is refused with `409` (`folder_has_blocks`) until its Blocked grants are removed, so deleting a folder never lifts a block. Renaming or deleting a folder, and moving an object into a folder, also needs write access to that folder (`403 folder_write_required`).

| Where | What a blocked person sees |
|---|---|
| Dataset | `403` on the dataset, its preview and its usage tab, and the dataset is missing from the dataset list. |
| Anything that runs a query on the dataset | `403` from `POST /charts/run`, `POST /charts/data`, a saved chart's data and a dashboard card's data. A chart cannot be created on, or moved to, a blocked dataset. |
| Chart, dashboard, saved query | `403` on the object, and it is missing from its list. A chart whose dataset is blocked for you stays listed, but its settings (the column names of the blocked dataset) are not returned, and you cannot duplicate it. |
| Scheduled reports and alerts | A report or alert whose chart, dashboard or target reads a blocked dataset cannot be saved (`403`) if **any** of its owners is blocked. A schedule saved earlier is checked at each run against the **run owner** only, which is the first owner by email. If that owner is blocked, the run is recorded as an error ("owner is Blocked on a dataset this schedule reads") and nothing is queried, rendered or sent, including by **Run now** and for PNG and PDF reports. A schedule with several owners where only a later owner is blocked still runs as the first owner. Data API and dbt alerts read no dataset and are not affected. |
| Folder | Everything in the folder is treated as blocked. |

A person who has only a share on a chart or a dashboard (and no access to its dataset) still reads that chart or dashboard. A block on the dataset is the one thing that stops it. A block counts when the person is blocked directly or through a group, and stops counting when its expiry passes.

## Share an object

Sharing is done on the object, not on this page: open the object's **Share** control (for a dataset, chart, dashboard, folder, saved query, data app, Egret Sheets workbook, workflow or alert), choose a user or group, a role, and optionally an expiry. The share then appears here. Sharing a workflow or an alert grants that one object to the recipient even if they have no workspace-wide workflow or alert permission; a shared `dataapi_alert` still requires the recipient to be able to read its Data API endpoint.

You can also create a share through the API, which is how the demo's example was made:

```bash
curl -X PUT "$BASE/api/ws/docs-sandbox/objects/dashboard/$ID/grants" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b "$COOKIES" \
  -d '{"principal_type":"group","principal_id":"data-team","role":"ws_editor","expires_at":"2026-12-31T00:00:00Z"}'
```

`principal_id` is a user's email, a group's name or a UUID. For a block, send `role: "ws_editor"` with `effect: "deny"`.

## Change or remove a share

A user or group has one role on an object. Sharing the object with them again, or picking another role in the dialog, **replaces** the role they had: a person changed from **Editor** to **Viewer** can no longer change the object. The rules are the same for every kind of object:

- **Changing the role in the dialog keeps the expiry.**
- **Adding someone who already has access** replaces both their role and their expiry with what you enter. A blank **Access expires** means no expiry.
- **In the API**, a `PUT` without `expires_at` clears the expiry that was stored. Send the current `expires_at` to keep it.
- **A block is separate.** Giving a blocked person a role does not lift the block, which wins until you remove it or it expires.

In earlier releases:

- **A role change added the new role beside the old one**, and the higher role stayed in force. A person whose share was changed then can still be listed twice on the object, and upgrading does not change those rows. To clean up, open the object's sharing dialog and remove the row they should not have.
- **Adding someone again with the same role and a new expiry was silently ignored**, so the share kept the expiry it had, or none. Recheck the expiry of shares that were meant to end, and add the person again with the right date.

To find the objects where a user or group still has more than one role, run this read-only query on the Egret metadata database (PostgreSQL). It covers every workspace. Review each row by hand, because the data does not say which role was meant. The query does not find ignored expiries.

```sql
SELECT ag.object_type, ag.scope_id AS object_id, ag.principal_type,
       COALESCE(u.email::text, g.name) AS principal,
       string_agg(r.name || COALESCE(' until ' || ag.expires_at::text, ''), ', ' ORDER BY ag.created_at) AS roles
FROM access_grants ag JOIN roles r ON r.id = ag.role_id
LEFT JOIN users u ON ag.principal_type = 'user' AND u.id = ag.principal_id
LEFT JOIN groups g ON ag.principal_type = 'group' AND g.id = ag.principal_id
WHERE ag.scope_type = 'object' AND ag.effect = 'allow' AND r.name IN ('ws_viewer', 'ws_editor')
GROUP BY 1, 2, 3, 4 HAVING count(*) > 1;
```

Open the **⋯** menu on a row (**Actions for \<object\>**):

| Action | Does |
|---|---|
| **Manage sharing…** | Opens the object's own sharing dialog, where you can change roles, block or remove principals, and add someone again to change their expiry. |
| **Who can access?** | Opens the [Access Explorer](../control-plane/access-control/access-explorer.md) for this object, so you see everyone who can reach it and why. |

## Trashed objects

A trashed object cannot gain access, but the shares it already has can still be cleaned up:

- Sharing or tagging a trashed dataset, chart, dashboard, Egret Sheets workbook, data app, workflow or alert answers
  **404**, even for a workspace admin. Restore the object first. Saved queries and folders have no Trash.
- Listing, removing and untagging still work on a trashed object for anyone who can manage it, so a share made before the
  object was trashed can be revoked without restoring it.
- The object's tag list (`GET /api/ws/{workspace}/objects/{kind}/{id}/tags`) answers **404** for a trashed object to a
  reader who cannot manage it, the same as opening the object itself. People who can manage the object still see its
  tags.
- Someone who cannot manage the object gets the same answer for a trashed object as for a live one (usually **403**), so
  the answer never shows that an object is in the Trash.

## Example

The dashboard *Finance KPIs* is shared with the group `data-team` as `ws_editor` until 2026-12-31, and with `tester@egret.local` as `ws_viewer` with no expiry. The page shows two rows, both for *Finance KPIs*, and one carries an expiry date.

## Shares and workspace roles

A share adds access on one object for one user or group. Workspace roles (see [Members](./members.md)) apply to the whole workspace, and shares add to them: the Access Explorer shows both kinds for a person, one as a workspace role and one as a shared object.

## Limits and known issues

- The page is read-only; changes happen through the object's sharing dialog.
- Shares do not appear for the data plane. Table and column access is managed in Governance.

## Further reading

- [Members](./members.md)
- [Access Explorer](../control-plane/access-control/access-explorer.md)
- [How permissions work](../data-governance/concepts.md)
