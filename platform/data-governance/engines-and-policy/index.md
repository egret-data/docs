---
sidebar_position: 4
---

# Engines and policy

**Governance → Engine & policy** is where data-access policy reaches the query engines. Each engine downloads one **enforcement point**, a named bundle of Apache Ranger policies that egret compiles from the grants and rules you write. The API, server messages and older pages call it a **policy profile**. This page lists the engines and enforcement points; each engine has its own page for engine permissions, policies, overlaps, the Ranger plugin and advanced policies.

![Engine and policy: the provisioned docs-trino and the external trino-demo-ext, and three enforcement points without an engine](/img/platform/admin/gov-engines-index.png)

The area needs the **policy:read** permission. Writes are checked per control.

:::note
Egret is the Ranger admin for its engines. There is no separate Ranger server: the plugin inside Trino or StarRocks downloads the enforcement point from egret and enforces it, including row filters and column masks.
:::

## The Engine & policy list

The header counts **engines**, **enforcement points without an engine** and **manual policies** (written by hand). Two sections follow.

### Engines

| Column | Meaning |
|---|---|
| **Engine** | The engine name. Select it to open the engine page. |
| **Type** | Trino or StarRocks. |
| **Origin** | **Provisioned** for an engine egret runs, **External** for one you registered. |
| **Enforcement point** | The enforcement point the engine downloads, or *No enforcement point* with the hint *Bind an enforcement point in Control plane*. |
| **Plugin** | Whether the engine's plugin is up to date (**Up to date** for `docs-trino` on the demo stack). *Not judged: external*, *Not judged: not running* or *Not judged: no enforcement point* say why egret cannot tell: an external engine is not monitored, a stopped engine cannot download, and an engine with no enforcement point has nothing to download. |
| **Engine grants** | How many engine permissions are granted on the engine. |
| **Manual policies** | How many policies in the enforcement point were written by hand in Ranger rather than compiled by egret. |

### Enforcement points without an engine

Enforcement points that no engine downloads yet, with **Enforcement point**, **Type**, **Origin** (**Manual** for one you created, **Generated** for one provisioning created) and **Policies** columns. The enforcement point of a deleted provisioned engine stays here, with its policies. When every enforcement point is bound the section says *Every enforcement point is bound to an engine.* An enforcement point can be deleted from here: the confirmation says *The enforcement point and every policy in it are removed. No engine downloads it.*

## Create an enforcement point

Provisioned engines get their enforcement point automatically: provisioning `docs-trino` created the Trino enforcement point `docs-trino` and its tag service `docs-trino_tag`. For an engine you run yourself, you create the enforcement point first.

1. Press **New enforcement point**.
2. Enter a **Name**, for example `starrocks-prod`.
3. Choose the **Type**: **Trino**, **StarRocks** or **Tag**. A Tag enforcement point holds a Trino enforcement point's tag-based policies; no engine is bound to it.
4. For a Trino enforcement point, choose its **Tag service**: one of the existing Tag enforcement points, or **None**. The dialog says *An engine can be bound to a Trino enforcement point only once it names a tag service: the tag enforcement point its classification masks and row filters live in.*
5. Press **Create enforcement point**.

![The New enforcement point dialog: name lake-trino, type Trino, and the Tag service picker](/img/platform/admin/gov-new-profile.png)

To create the Tag enforcement point at the same time, press **New tag enforcement point** beside the picker. The dialog switches to a Tag enforcement point named `<name>_tag` (for `lake-trino`, `lake-trino_tag`). Press **Create enforcement point**: the dialog says *Tag enforcement point lake-trino_tag created.* and comes back to the Trino enforcement point with the new Tag enforcement point picked, and a second **Create enforcement point** creates it. These are two separate creates, so a refusal never leaves half a pair.

The enforcement point appears under **Enforcement points without an engine**, with origin **Manual**. Bind it to an engine on the engine's **Settings** tab in the Control Plane (see [Register an external engine](../../control-plane/query-engines/register-external.md)).

![The unbound enforcement point docs-external-policy with the 13 policies added by Seed default policies](/img/platform/admin/gov-profile.png)

### Give an enforcement point a tag service

A Trino enforcement point with no tag service cannot be bound to an engine: egret refuses with *policy profile … has no usable tag service … so every tag-based column mask and row filter would silently compile to nothing*, and the engine pickers list such an enforcement point disabled. To give an existing enforcement point one, open it and use the **Tag service** section of its **Advanced** tab (see [Hand-written policies](./policy-editor.md#tag-service)). Only an unbound enforcement point you created can be changed there; for an enforcement point an engine downloads, unbind the engine first.

## The engine page

Select an engine to open its page. The header shows the engine name, its **Type** badge, **Provisioned** or **External**, the bound **Enforcement point**, the **Ranger plugin** version, and **Open in Control plane**. For an external engine a note reads *egret compiles this engine's policies but cannot see whether the external engine downloads them.*

For a StarRocks engine bound to an enforcement point, a warning under the header says that official StarRocks images serve the metadata tables of Iceberg tables (`$files`, `$partitions`, `$snapshots` and the others) without asking Ranger, so anyone who can log in to the engine can read row counts, partition values, data file paths and each column's lowest and highest values for every table of an attached Iceberg catalog, whatever the enforcement point's grants, masks, row filters and classifications say, and apply no mask or row filter to prepared statements; official images and Egret's earlier patched images also apply none through the HTTP SQL API or Arrow Flight SQL, let anyone read object storage through `FILES()` and let a masked or filtered user store a table's rows in the clear in a materialized view; images before `4.1.7-egret.4` also show a filtered user the statistics of hidden rows through `EXPLAIN COSTS` and let anyone reach object storage with the cluster's own identity through loads, exports and `SELECT INTO OUTFILE` without keys (KI-340, KI-345 to KI-348, KI-350, KI-351). It advises running the engine on Egret's patched image `ghcr.io/egret-data/egret-starrocks-fe` `4.1.7-egret.4` or later, or giving StarRocks logins only to people who may see these values and serving masked or filtered data through Trino (since platform #822, widened in #827 and #832). With **engine:read**, it is not shown for a provisioned engine on Egret's patched image `ghcr.io/egret-data/egret-starrocks-fe` `4.1.7-egret.4` or later (the default for new engines since platform #832), which fixes all of them; it is shown for an engine still on `4.1.7-egret.1` or `4.1.7-egret.3`; an external engine always shows it, because Egret does not know its image.

![The Governance page of the external StarRocks engine docs-starrocks: the warning that official StarRocks images serve Iceberg metadata tables without asking Ranger and apply no mask or row filter to prepared statements, above the tabs](/img/platform/admin/gov-engine-starrocks-warning.png)

The tabs are:

| Tab | What it is for | Page |
|---|---|---|
| **Engine permissions** | Grant capabilities such as impersonating a user. | [Engine permissions](./engine-permissions.md) |
| **Policies** | Every policy in the enforcement point, by source. | [Policies and overlaps](./policies-and-overlaps.md) |
| **Overlaps** | Mask and row-filter rules that collide. | [Policies and overlaps](./policies-and-overlaps.md#the-overlaps-tab) |
| **Plugin** | Files and settings to install the Ranger plugin. | [Ranger plugin](./ranger-plugin.md) |
| **Advanced** | Hand-written policies, default policies and, for a Trino enforcement point, its tag service. | [Hand-written policies](./policy-editor.md) |
| **Migrate** | Move hand-written policies into the permission model. | [Migrate policies](./migrate.md) |

**Migrate** appears only while the enforcement point holds a hand-written policy. An unbound enforcement point has its own page with the frame of an engine page, but without **Engine permissions** and **Plugin**. A bound enforcement point has no page of its own: its URL redirects to its engine.

![The Policies tab of docs-trino: 36 policies, 19 compiled by egret and 17 seeded by egret](/img/platform/admin/gov-engine-policies.png)

## Make an engine serve a catalog

Policies reach an engine only for the catalogs it serves. In **Control plane → Engines → *engine* → Catalogs**, attach the catalog (provisioned engine) or declare it (external engine). The Data page's **Engines** line then shows the engine, and the Governance overview stops reporting *catalog is attached to no engine*. See [Engine detail](../../control-plane/query-engines/engine-detail.md).

## How a change reaches the engine

1. You save a grant, rule, clearance or engine permission.
2. Egret recompiles every enforcement point it touches, in the same transaction. A compile that fails rolls the write back.
3. The engine's plugin polls egret on an interval (30 seconds by default) and downloads the new policy set. Until then the engine enforces the previous one. The engine's **Plugin** tab shows the version each plugin last reported; confirmation takes two polls, about a minute.

On StarRocks a table change recompiles too: a create, rename, register, undrop or column change of a table that carries a classification with a clearance on the whole table recompiles the StarRocks enforcement points bound to its catalog, and a change whose recompile would be refused is refused at the Iceberg commit (see [Clearance](../classifications/clearance.md#on-columns-or-on-a-whole-table)). A rename of a classified table or column, on either engine, recompiles Trino and StarRocks and is held until their plugins serve the result (see [Renames and drops](../classifications/tagging.md#renames-and-drops)). So is a rename that copies a deny grant, mask or row filter to the new name; its allow grants move after the commit and reach the engines at their next poll (see [Renames and drops](../data/grants.md#renames-and-drops) on the Grants page). Egret also recompiles, at every start and one enforcement point at a time, each StarRocks enforcement point that reaches a whole-table classification with a clearance or one selected by a row-filter rule; a refusal there keeps the enforcement point's previous compile and shows as **Enforcement point compile failed** on the Governance overview.

Changing the enforcement point bound to an engine recompiles both the old and the new enforcement point. If that would leave two mask or row-filter rules deciding one column differently, egret refuses and changes nothing.

## Limits and known issues

- Egret cannot see whether an external engine downloads its enforcement point. The Governance overview's plugin checks are *Not judged* for external engines.
- Enforcement points created in the console cannot be bound to Trino engines (see the warning above).

## Further reading

- [How permissions work](../concepts.md)
- [Ranger plugin](./ranger-plugin.md)
- [Control plane: Engines](../../control-plane/query-engines/index.md)
