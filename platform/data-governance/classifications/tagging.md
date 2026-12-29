---
sidebar_position: 2
---

# Tagging data and BI objects

A tag does nothing until it is applied. This page covers how to apply a tag to the tables and columns of an egret catalog and to BI objects, and how to write a **tag-based rule** so a mask or row filter follows the tag wherever it is applied.

![The Add classification dialog for the started_at column, with the list of classifications open](/img/platform/admin/gov-add-tag.png)

## Tag a table or a column

Tags attach to tables and columns in egret-managed catalogs (Iceberg warehouses). Tagging needs the permission to update catalogs (**catalog_registry:update**) and **tag:read** to list the tags.

1. Open **Governance → Data** and select the table.
2. To tag the table, press **Add classification** in the header. To tag a column, select the column in **Columns** and press **Add classification** in the column panel.
3. In **Add classification**, open **Classification** and choose one. Classifications already on the object are not offered; if there are none left the dialog says *Every classification is already on this table.* (or *column*). With none defined it says *No classifications are defined yet.*
4. Press **Add classification**. A toast says *Classification attached.*

When the attach needs your attention, a warning toast takes the place of the success toast. This happens when a classification with a [clearance](./clearance.md#on-columns-or-on-a-whole-table) is attached to a whole object that a StarRocks engine serves and that is not a table in the catalog. The attach succeeds in both cases below; the tag control under **Browse** shows the same warnings.

- **A name the catalog does not have** (an unknown name, or a table not created yet): the warning says that a direct read is refused, but a view over the table shows the values until the table exists in the catalog, when egret writes the column masks.
- **A view** (since platform #820): the warning says that the name is a view, not a table. On StarRocks the clearance compiles only a select deny on the view's name, which egret has not measured StarRocks applying to a view, and no column masks, now or later, because egret builds masks from a table's columns. To protect what the view shows, classify the table the view reads: that table's masks hold through the views over it.

![Confidential attached to analytics.sessions_archive, a name the catalog does not have: the warning toast says the masks take effect once the table exists](/img/platform/admin/gov-attach-notice-table.png)

![Confidential attached to the view analytics.revenue_by_country: the warning toast says the name is a view, not a table, and to classify the table it reads](/img/platform/admin/gov-attach-notice-view.png)

![The Data page for the sessions table: header, engine docs-trino, and the Columns list with classifications and rules](/img/platform/admin/gov-table-overview.png)

The tag then appears in the **Tags** column of the table's **Columns** list, in the object header for a table-level tag, and in the column panel. A long classification name is truncated in the chip (with the full name and key in the tooltip) so the remove × stays visible. You can also tag from **Control plane → Catalogs → \<catalog\> → Browse**, where each table and column has a tag control.

![A long classification name truncated in the table header chip, with the remove button in view](/img/platform/admin/gov-classification-chip.png)

:::note
A tag applied to a table reaches its columns for policy purposes: engines roll tags up the resource hierarchy. A tag applied to a column does not show up when you explain access for the table. Ask about the column.
:::

When you add a classification to a whole table, the dialog says: *On a whole table, this classification counts for clearance on every column. A rule that masks by classification needs it on columns, not on the table.* Trino and StarRocks both enforce the [clearance](./clearance.md#on-columns-or-on-a-whole-table) and a classification row filter for a table-level classification. A row filter by classification also filters a table where the classification is only on columns, on both engines (since platform #818; see [Masks and row filters](../data/masks-and-filters.md#row-filters-by-classification)).

A mask rule that names a classification already on a whole table is refused. The refusal names that table and lists the other tables the classification is on, up to 49; past that it says the list is cut short.

On a catalog egret does not manage the button is disabled with *Tags can be added to egret-managed catalogs only*.

## Tag a BI object

Datasets, charts and dashboards are tagged from their own list or page: open the object's actions and choose **Tags**, which opens *Tags for "\<name\>"* with the description *Classify this dataset with tags.* Pick a tag in **Add tag** and remove one with its **Remove \<tag\>** button. The count shows in the **BI objects** column of the Classifications list.

## Rules that select a tag

A rule can select **by tag** instead of by path. It then applies to every table or column that carries the tag, now and in the future. This is how you mask all personal data without listing each column.

1. Open any table, select **Masks & filters**, and press **Add rule**.
2. Choose **Kind** (**Mask a column** or **Filter rows**), name it, and set the **Mask type** or **Filter expression**.
3. Set **Selects by** to **Tag**, search for the tag, and pick it.
4. Preview, then **Create**.

The rule shows under **By tag** on every tagged table, for example *Hash personal data — tag Personal data (PII) — mask · MASK_HASH — On column user_id*, and in the engine's **Policies** tab as a masking policy on `tag: Personal data (PII)`. The tag page's **Rules** tab lists every rule selecting the tag, with columns **Rule**, **Kind**, **Reaches this tag** and **Exempt**.

On the demo stack the rule *Hash personal data* (Hash, exempt group `data-stewards`) made `member-sso` read `user_id` as a 64-character hash such as `B25935C0F9C4BB9A…`. It took effect after the next plugin download, within a minute of saving.

:::warning
A tag rule is catalog-unscoped: it recompiles every Trino and StarRocks enforcement point an engine uses. A compile failure on any enforcement point fails the save and rolls the rule back. The preview names the enforcement points first.
:::

Engines match a rule by its tag's **name**, so a rule written on another tag with the same name also applies. A Trino enforcement point must have a tag service for tag policies to compile; egret refuses to bind an enforcement point without one to an engine.

### Tag rules and explain

**Who can read?** on a column says, for each person and engine, what a tag rule does to them, for example *member-sso reads `user_id` as **hashed** (rule Hash personal data)*, or why they see the real value. Under **Which policies decided this** it lists the **Tags that could decide here** for the target. Tags populate only when the target names both a schema and a table, and a tag on a column does not appear when you ask about its table. See [Explain access](../data/explain-access.md).

## Renames and drops

Classifications are stored on the table's name. egret keeps them with the table when the table changes through its Iceberg catalog, which is the catalog Trino, StarRocks, Spark and PyIceberg use for an egret warehouse.

### Rename a table or a column

When you rename a classified table, for example `ALTER TABLE sales.orders RENAME TO sales.orders_v2`, its classifications move to the new name, on the table and on its columns. When you rename a classified column, for example `ALTER TABLE sales.orders_v2 RENAME COLUMN email TO mail`, the new column name gets the column's classifications and the old name keeps them: see [Column names of older versions](#column-names-of-older-versions). egret pairs columns by their Iceberg field id, so swapping two column names in one change works too; each name then carries the classifications of both. If their masks differ, the swap is refused, as two different masks cannot apply to one column. A rename into another schema of the same catalog works the same way.

egret holds the rename before the catalog commits it:

1. It copies the classifications to the new name, while the old name keeps them, and recompiles the Trino and StarRocks enforcement points of the catalog.
2. It waits until every Trino plugin bound to the catalog serves the new tag version and every StarRocks plugin the new policy version. An engine that uses [OPA](../engines-and-policy/index.md) asks egret for each decision, so egret waits until each of its own processes answers from the new rules, usually a few seconds.
3. It lets the catalog rename the table.
4. It removes the classifications from a table's old name (a column's old name keeps them), recompiles, and records the move in **Recent changes** on the [Governance overview](../overview.md#recent-changes).

With an engine that uses OPA:

- Do not rename protected tables or columns while egret is being upgraded. Processes of the older version do not report their rules, so a rename does not wait for them.
- A process that crashed holds renames back for up to 5 minutes: they are refused until its last report runs out.
- A process that has not been able to report its rules for 4 minutes denies every OPA request, and answers again once it can. If it then cannot build the current rules of an enforcement point, it keeps denying that point's requests until it can.

So the renamed table is protected from its first read under its new name, on both engines. The client waits meanwhile: about two StarRocks policy polls when a StarRocks engine is bound (36 to 56 seconds measured with the 30-second poll), and never more than 90 seconds. With no engine bound to the catalog there is nothing to wait for ([KI-310](../../known-limitations.md)).

### Column names of older versions

An Iceberg table keeps older versions (snapshots), and each is read with the column names it had when it was written. So egret keeps restrictions on both names of a renamed column: its classifications, its deny grants and its mask rules.

- **A restriction you add later covers the older names as well.** When you classify a renamed column, or write a mask rule or a deny grant on it, egret puts the restriction on the names that kept snapshots have for that column too, and the answer says so. It leaves a name alone when another column uses it today, or when that name already has a different mask, and reports it: restrict that name yourself, or expire the older versions. Rules written with a pattern cover only the names they match.
- **A change to a restriction reaches the older names.** When you change a mask rule or a deny grant on a renamed column, egret changes its copy on the older name in the same write, if the copy is still as the restriction was before the change. A copy that somebody has edited or removed by hand is left as it is, and so is a name that another column uses today. When what is there restricts less than the new restriction, the answer names that column (`older_names`): check it.
- **Removing a restriction from the new name leaves it on the older names.** This holds for a deny grant, a mask rule and a classification. The answer lists what is still there (`older_names`, outcome `kept`, or `unknown` when older versions could not be read). Remove it there too if you mean to. When a column of the table has that name today (`column_in_use`), what stays there restricts that column: leave it unless you mean to unprotect that column.
- **A new column that takes the old name is restricted too.** If you add a column `email` after the rename, the classifications kept on `email` apply to it. Remove them from `email` if the new column does not need them and no older version does.
- **Both names count** toward the limits on compiled rules of a StarRocks profile (500 columns for one rule, 1,000 policies for a profile). A rename that would exceed a limit is refused and nothing is renamed. A rename of another column to a kept name is refused too when the two have different masks: remove the kept one first.
- **Columns renamed before this version of egret** get their classifications on the older names once, when the server first starts, for names that kept snapshots have and today's table does not use. What you remove afterwards stays removed.

**To remove a kept name on purpose**, remove the classification from the old column name, or delete the rule or deny grant written on it. The API then answers `older_versions`: the columns that kept snapshots still have under that name, how many snapshots, when the newest was written, and the column's name today. While the list is not empty, wait until those snapshots have expired, or expire them (`ALTER TABLE … EXECUTE expire_snapshots(retention_threshold => '7d')` in Trino), before you remove the name. The same list is available beforehand: on the table's classifications (`older_version`), on a rule's effect (`olderVersions`), and in the answer of a rule preview. `checked: false` means that egret does not hold the catalog, or could not read it, and cannot tell.

The screens say the same:

- **Where used** marks a kept name **Kept for older versions** beside **Renamed to**, and says why.
- **Before you remove** a classification from a column, or delete a mask rule, the confirmation lists the older versions that still have the column: how many snapshots, when the newest was written, and the column's name today. **Browse**, which otherwise removes a classification at once, asks first in that case. When there is nothing to list, the dialog is unchanged. When egret cannot tell, for example on an external catalog, the confirmation says that it is not known, for a mask rule and for a classification on a column; **Browse** asks first then too. The preview of a new or edited rule or deny grant shows the same list.
- **After the change**, a warning repeats the list from the server's answer and stays until you close it. Deleting a deny grant shows the list only here, because nothing reads it beforehand.
- **The older names are reported too**, after a grant or rule is created, changed or deleted, and after a classification is removed from a column, in the same notice. The preview of a new or edited rule or grant says it beforehand. One line covers all the columns with the same outcome, and links to the rule or grant on the older name where there is one (it opens in a new tab). A notice that only says a restriction followed closes by itself; one that asks you to check something stays until you close it.
- **Deleting a whole classification** says that older versions lose its protection too, and names the old column names egret knows it is kept on for them. On a catalog egret cannot read, none are named.

| The notice says | What happened | Stays open |
| --- | --- | --- |
| *Also restricted on …* | The restriction was put on the older name as well. | No |
| *Also changed on …* | The copy on the older name followed the change. | No |
| *Not changed on … Check what restricts it.* | The older name does not carry the restriction as it now stands. | Yes |
| *Left as it is on …* | Another column has this name today, and what is on it is not as strict. | Yes |
| *Another mask stays on …* | Older versions are read under that mask. | Yes |
| *Still restricted on … Remove it there too if you mean to.* | Removing from the new name left this one, and no column has this name today. | Yes |
| *Still restricted on … A column of the table has this name today, and the restriction protects that column. Leave it unless you mean to unprotect that column.* | Removing from the new name left this one, and another column has the name today. | Yes |
| *egret cannot tell what other names older versions of the table have for …* | Older versions could not be read. | Yes |

A warning is stronger when the column still has the same name today, or when nothing on today's table shows that this name still protects the older versions.

![Where used: the column email, renamed to mail, marked Kept for older versions](/img/platform/governance/older-versions-where-used.png)

![Removing a classification: the dialog lists the column that three kept snapshots still have](/img/platform/governance/older-versions-remove-classification.png)

![Deleting a mask rule: the same list above the field that asks for the rule's name](/img/platform/governance/older-versions-delete-rule.png)

![After deleting a mask rule: the notice says which older names are still restricted, links to their rules, and names a column egret could not check](/img/platform/governance/older-names-notice.png)

![Deleting a classification: the dialog names the column kept for older versions](/img/platform/governance/older-versions-delete-classification.png)

The same applies when you drop a column: its restrictions stay on the name, and the list tells whether an older version still has the column.

**Row filters and custom masks** are different: their expression is SQL that egret does not rewrite. After you rename or swap a column, or a field inside a struct, change the expression. The check reads every identifier the expression names, including an escaped identifier (`U&"..."`). A reference to a whole struct or column counts when a field inside it was renamed, dropped or replaced, and a reference by position (`s[1]`) counts when the field order differs. A rule selected by a tag is checked on the tables its tag reaches. If a name the expression uses belonged to another column or field in an older version, the API says so with the reason `named_in_expression`, and the Governance overview warns by itself: the warning names the rule, the table, the name in the expression and how many kept snapshots have another field under that name. It goes when the expression, the schema or the kept versions change so that it no longer does. Give the field a name that no kept version has and use it in the expression, or expire the older versions. The warning does not block anyone and does not change what a query returns for the people the rule applies to; it is only a warning. Where egret does not hold the catalog or could not read its history, the answer and the overview say `not checked` (`checked: false`), never silence. Only a reader holding `policy:read` sees the warning, and it includes no row data.

A table replaced with `CREATE OR REPLACE TABLE` gets new columns, so nothing follows a column whose name changes in the replacement. Classify the new names.

egret holds only renames that need it:

| Change | Held |
|---|---|
| A table rename, when the table or one of its columns carries a classification | Yes |
| A column rename, when the column carries a classification | Yes |
| A column rename, when the table carries a classification on the whole table and a StarRocks engine is bound (StarRocks masks each column by name) | Yes |
| A rename that changes only upper and lower case | No |
| A rename of an unclassified table or column, an append, any other change | No |

A rename of a table or column that carries a deny grant, a mask or a row filter written on its path is held the same way, whether or not it is classified, and egret then also waits for Trino's policy version. See [Renames and drops](../data/grants.md#renames-and-drops) on the Grants page.

A table renamed onto a name that still carries classifications, for example one a steward attached before the table existed, keeps both sets.

While a rename is held:

- A classification added to or removed from either name is refused with a 409 and the code `table_change_held`: *a change to sales.orders (a rename, or a view commit) is being held while the engines confirm it; retry when it has finished (at most 90 s)*.
- Another classified rename in the same catalog, and a schema change or undrop of a table there that carries a whole-table classification with a clearance, wait up to 30 seconds, then are refused with a 409 to retry.

### When a rename is refused

A refused rename answers the Iceberg client with a 409 (`CommitFailedException`) whose message starts *egret refused the table change:*, and the table keeps its name. Trino prints the message as the query error.

| Cause | The message continues |
|---|---|
| The classifications cannot be compiled on the new name, for example a ceiling or a mask that conflicts with a path rule on the new name | *the table's classifications cannot move to sales.orders_v3: \<the compiler's reason\>. Nothing was renamed.* |
| A bound engine did not confirm within 90 seconds, for example it is stopped | *engines did not confirm the moved classifications within 90 s: \<plugin ids\>; check that the engines are running and that egret serves them their rules, then retry. Nothing was renamed.* egret removes the copied classifications. When no plugin has polled lately, the list reads `<no plugin has polled>`. For an engine on OPA it names the egret process that is behind, or reads `<no egret process answers this profile's OPA requests>`. After an engine is switched between Ranger and OPA, or an egret process is restarted, a rename can take up to 90 seconds once. |
| The new name belongs to a table in the catalog's **Recycle bin** | *the new name sales.tmp1 belongs to a dropped table in the recycle bin, and the catalog does not rename onto it; undrop that table, purge it, or choose another name. Nothing was renamed.* |
| The new schema has more than one level | *the table carries classifications and its new namespace has more than one level, where egret cannot keep them; use a single-level schema* |
| Another rename of the same name is being held | *another change to this table or its new name is being held; retry when it has finished (at most 90 s)* |
| egret is already holding 8 renames | *egret is holding 8 classified table changes already, its maximum; retry in a minute* |

The compile and recycle-bin refusals come at once. The engine refusal comes after 90 seconds. Run from SQL Lab, the rename stops earlier, at SQL Lab's 60-second query limit, and shows a timeout instead of egret's reason; egret still refuses it and removes the copy ([KI-310](../../known-limitations.md)). A hold that succeeds after more than 60 seconds shows the same timeout in SQL Lab, but the rename went through. For a rename, SQL Lab's timeout message says so: *This is a schema change: SQL Lab stopped waiting for it, but the engine may still complete it …*; check **Recent changes** or list the tables before you run it again.

### Drop a table or a namespace

- **Drop a table:** the classifications stay on its name. Where used marks the table **Dropped**, and the Governance overview reports it as information. Undrop it from the catalog's **Recycle bin** and it is classified again. On StarRocks a view over it can show real values until the plugin's next poll ([KI-305](../../known-limitations.md)).
- **Drop a table, then create another one under its name:** if you rename the new table away, its classifications move with it and are also kept on the old name, because the dropped table may still be undropped.
- **Drop a namespace with everything in it** (a recursive drop): egret removes every classification under the namespace, on its tables and columns, and the classifications its views carried. Views in other schemas that read its tables lose the classifications they derived from them. **Recent changes** records, for example, *Catalog client engine-docs-trino removed 12 classification assignments with namespace sales (namespace dropped)*. On a catalog with soft delete (one with a **Recycle bin**), the catalog refuses a recursive drop unless it is also forced (*Cannot recursively delete namespace with soft-deletion without force flag*), so the classifications go only with a forced drop, and stay when nothing was dropped. Only a Catalog Client with a catalog-level **write** or **manage** grant may drop a namespace recursively, as an engine's client can; see [What each operation needs](../../control-plane/catalogs/catalog-detail.md#what-each-operation-needs).
- **Drop an empty namespace:** nothing changes. The catalog refuses to drop a namespace that still holds a table, dropped or not.

### Classifications left on an old name

A rename made before this version of egret left its classifications on the old name. They do not move by themselves. The Governance overview reports them (*classifications on tables that do not exist*, *classifications on columns that do not exist*), and the classification's **Where used** tab marks the table **Not in the catalog** or the column **Renamed to mail** (see [Classifications](./index.md#the-tag-page)). Attach the classification to the new name, then remove it from the old one. For a column, **Renamed to** is egret's suggestion from the table's schema history: confirm it before you re-attach.

### Replace a table by renaming

A common way to replace a table is to rename it away and rename a new table into its place: `orders` to `orders_old`, then `orders_new` to `orders`. The classifications follow the table they are on, so they move to `orders_old`, and the new `orders` carries none. The Governance overview reports this (*table names a rename left unclassified under a new table*) with a link to `orders_old`, whose classifications you can then attach to `orders`.

:::tip
Classify `orders_new` before you rename it to `orders`. Its classifications then follow it into place, and the table name is never unclassified.
:::

### What else a rename carries

Grants, masks and row filters written on the table's path follow a rename too, by their own rules: restrictions are copied to the new name and also stay on the old one, allow grants move, and catalog grants move. A restriction written with a pattern the new name escapes, or a hand-written Ranger policy with a deny, mask, row filter or exclusion list that names the table or reaches it through a pattern the new name escapes, can refuse the rename. A view rename carries the view's grants, rules and catalog grants the same way. See [Renames and drops](../data/grants.md#renames-and-drops) on the Grants page.

These do not follow a rename:

- view definitions, datasets, charts and Data API SQL that name the old table: they fail until you change them.

**Recent changes** names the engine's catalog client as the one who moved the classifications, for example *Catalog client engine-docs-trino*, not the person whose query renamed the table: an engine reaches the catalog with its own client.

## Examples

- **Mask every personal column**: tag the columns *Personal data (PII)*, add one mask rule by that tag with type **Hash**, exempt the `data-stewards` group (the demo setup).
- **Restrict reads**: add a [clearance](./clearance.md) to *Confidential* so only the `data_steward` role can read objects carrying it (the demo setup on `finance.invoices`).

## Limits and known issues

- The tag page counts tagged BI objects only; data tags are visible on the Data page.
- A mask by tag on a column type the mask cannot apply to returns an engine error rather than a masked value.
- A classified rename is held for up to 90 seconds, and a silent bound engine makes it fail ([KI-310](../../known-limitations.md)). Run from SQL Lab, a hold longer than 60 seconds shows a timeout, which says that the rename may still complete.
- A classification with a clearance attached to a table that is not in the catalog yet leaves a StarRocks view over it unprotected until the table exists. The attach warns about it (since platform #818), and **Who can read?** says so on the table's columns. The warning is given at the attach only, not when a clearance is added later to a classification already on such a table.
- A classification with a clearance attached to a view gives that view no column masks on StarRocks, now or later. The attach warns about it (since platform #820). Classify the table the view reads instead.

## Further reading

- [Clearance](./clearance.md)
- [Masks and row filters](../data/masks-and-filters.md)
- [Explain access](../data/explain-access.md)
