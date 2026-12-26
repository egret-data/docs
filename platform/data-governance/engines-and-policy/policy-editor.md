---
sidebar_position: 3
---

# Hand-written policies

Most policies in an enforcement point are compiled by egret from your grants and rules. A **hand-written policy** is a raw Apache Ranger policy you write yourself in the **Advanced** tab. Use it for the few things the permission model cannot express, and prefer [grants](../data/grants.md), [rules](../data/masks-and-filters.md) and [engine permissions](./engine-permissions.md) for everything else.

![The Advanced tab of the provisioned engine docs-trino: egret compiles this enforcement point, so new manual policies are refused; its Tag service section names docs-trino_tag](/img/platform/admin/gov-engine-advanced.png)

The tab opens with a fixed warning: *Manual policies are outside egret's model: egret does not recompile them, does not check overlaps with grants, and Data and People pages will mark them manual. Prefer Engine permissions or grants on Data.*

Creating, editing and deleting need **policy:create**, **policy:update** and **policy:delete**. An engine that downloads no enforcement point shows *This engine downloads no enforcement point, so it has no policy.*

## Create a policy

1. Open the engine (or unbound enforcement point) page and select **Advanced**.
2. Press **Create policy** and choose **Access**, **Masking** or **Row filter**. **By tag** appears too when the enforcement point has a tag service.
3. Fill the editor (below) and press **Save**.

:::note
Once egret compiles an enforcement point, new hand-written policies on it are refused: *egret compiles this enforcement point, so new manual policies are refused. Existing ones can still be edited, enabled, disabled and deleted.* Hand-written policies are therefore mainly for enforcement points of engines that egret does not compile for, and for policies that existed before.
:::

**Seed default policies** adds egret's default Trino set (*group admin: all access*). Existing policies are not changed. On an empty unbound Trino enforcement point it adds 13 policies (`all - catalog`, `all - function` and so on), and the tab says *Added 13 default policies. They are egret-seeded, so they are listed on the Policies tab, not here.* If the enforcement point already has policies, it says *No default policy was added: the enforcement point already has policies.* The sentence stays on the tab after the toast is gone. The seeded policies are listed on the **Policies** tab as **egret-seeded**, not under **Manual policies**: with no hand-written policy, the list reads *This enforcement point has no manual policy.* and *Its 13 egret-seeded policies are listed on the Policies tab.* (or the egret-compiled ones, for an enforcement point egret compiles).

The **Manual policies** table lists each policy with its **Name**, **Type**, **Resource** (for example `finance_pg.*.*.*`) and whether it is **Enabled**. Select a name to open it in the editor.

### Example: a hand-written access policy

On the demo stack, on the unbound Trino enforcement point `docs-legacy-trino` (created through the API with a tag service):

1. **Advanced → Create policy → Access**.
2. **Policy name** `legacy: analysts read finance_pg`.
3. In **Resource**, type `finance_pg` in **Catalog** and press Enter. Keep `*` for **Schema**, **Table** and **Column**; the compact path reads `finance_pg.*.*.*`.
4. In **Permissions → Allow conditions**, type `member-sso` under **Users** and press Enter, then **Add permissions**, tick `select` and confirm with the check mark.
5. **Save**. You return to **Advanced**, and the enforcement point now has a **Migrate** tab.

A policy that also allows `use` and `show` is listed on **Migrate** as **Blocked**, because the permission model has only read and write (see [Migrate policies](./migrate.md)).

## Tag service

A Trino enforcement point's **Advanced** tab ends with a **Tag service** section: the Tag enforcement point that holds this enforcement point's tag-based policies (classification masks, row filters and clearances). The section says *The tag enforcement point that holds this enforcement point's tag-based policies. Only an enforcement point of type Tag can be named.*, and, while there is none, *This enforcement point has no tag service, so no engine can be bound to it: classification masks and row filters would reach nothing.*

To set, change or remove it on an unbound enforcement point you created:

1. Open the enforcement point and select **Advanced**.
2. Under **Tag service**, choose a Tag enforcement point, or **None** to remove it. With no Tag enforcement point yet, the section says *There is no tag enforcement point yet. Create one with New enforcement point on Engine & policy, type Tag.*
3. Press **Save tag service**. The section says *Tag service set to lake-trino_tag.* or *Tag service removed.*

This needs **policy:update** (`PUT /api/control-plane/policies/services/{service}/tag-service`, body `{"tagService": "<tag profile>"}` or `{"tagService": null}`). The change raises the enforcement point's policy version and the tag versions of the old and new tag services, and **Recent changes** on the Governance overview records it as *Administrator set the tag service of profile lake-trino to lake-trino_tag* (or *changed … from … to …*, *removed the tag service … of profile …*).

The section is read-only, showing *Tag service:* and the current value, in three cases:

| Case | What it says |
|---|---|
| An engine downloads the enforcement point | *An engine downloads this enforcement point, so its tag service is not changed here. Unbind the engine to change it.* The API answers 409: *enforcement point … is downloaded by …: changing its tag service would swap the tag policies that engine enforces. Unbind the engine, change the tag service, then bind it again* |
| Egret compiles the enforcement point (a provisioned engine's) | *egret compiles this enforcement point, so its tag service is not changed here.* The API answers 409: *enforcement point … is compiled by egret's permission model, which files its tag rules into the tag service it names; its tag service is not changed by hand* |
| You lack **policy:update** | The current value only. |

The API also refuses a tag service on an enforcement point that is not a Trino enforcement point, an empty name, and a name that is not a Tag enforcement point, and changes nothing.

## The policy editor

The editor is a page with a header and three sections in a side list: **Resource**, **Permissions** (**Masking** or **Row filter** for those types) and **Details**. Each shows a count of what is set.

![The policy editor for the hand-written access policy legacy: analysts read finance_pg, Resource section](/img/platform/admin/gov-policy-editor.png)

### Header

| Control | Notes |
|---|---|
| **Policy name** | Required: *Required to save.* A tooltip says *Enter a policy name* until it is set. |
| Type badge | `access`, `masking` or `rowfilter`. |
| **Enabled** | Switches the policy on or off. A disabled policy stays in the enforcement point but is not enforced. |
| **Cancel**, **Save** | Save is disabled until the name and the required resource level are valid. |

### Resource

The text above the fields says *The resource this policy applies to. Use \* for wildcards.* Two modes:

- **By resource**: set the levels **Catalog**, **Schema**, **Table** and **Column**. The first level is required, and the help says *Name a catalog. It is required: \* here would cover every catalog this enforcement point serves.* Type a value or `*` and press Enter to add it; a level can hold several values. The icon beside each level adds include or exclude and recursive options. **Add resource** adds another resource to the policy. The resource shown above the fields is the compact path, for example `catalog.*.*.*`.
- **By tag**: pick a classification tag (*Select a tag…*). The help says *The classification tag this policy applies to. Ranger resolves the tag service from this enforcement point automatically.*

A tag policy whose tag value holds a wildcard, for example one written through the API, applies to more tags than the pattern reads: the engines pick tag policies by the text before the first `*`, `?` or `{`, so `*i` applies to every tag and `p*x` to every tag that starts with `p`. A recursive or exclude tag value widens it too. A classification's **Manual policies** tab lists such a policy with **Wider than its pattern** (see [Manual policies](../classifications/index.md#manual-policies)).

### Permissions

For an access policy:

- **Deny everything else not explicitly allowed** is a switch.
- **Allow conditions** is a table with the columns **Roles**, **Groups**, **Users**, **Permissions** and **Delegate admin**. **Add row** adds a condition. **Exclude from allow** adds exceptions.
- **Deny conditions** has the same shape for deny items.

For a masking or row-filter policy the section edits the mask or the filter items instead.

:::warning
Roles and groups named in a hand-written policy match nobody on engines egret serves, because egret runs no usersync and serves no roles download. Name users. The group `public` is the exception. See [How permissions work](../concepts.md#what-does-not-reach-the-engine).
:::

![The Permissions section: member-sso allowed select, with Add row, Exclude from allow and Deny conditions](/img/platform/admin/gov-policy-editor-permissions.png)

### Details

| Field | Meaning |
|---|---|
| **Description** | Free text. |
| **Override** | The policy's allow or deny wins over conflicting normal policies. |
| **Labels** | Free labels. |

## Edit a policy owned by the permission model

A compiled policy opens read-only with the message *This policy is owned by the permission model.* Change the grant or rule it came from instead. If you save a stored policy in a way that widens it, egret asks first: **Saving will widen this stored policy**, listing what becomes granted, with **Keep the policy as stored** and **Widen and save**.

When a save changes the order of another policy, the editor tells you (*This save changed the order of 1 other policy*).

## Delete a policy

Deleting a hand-written policy asks *This policy will be permanently removed from Ranger.* The engine drops it at its next plugin download.

## Limits and known issues

- Egret does not check hand-written policies against grants, so they can overlap compiled rules. The **Overlaps** tab reports mask and row-filter collisions with them.
- Migrating hand-written policies into the permission model is covered in [Migrate policies](./migrate.md).
- egret never rewrites a hand-written policy. A rename of a table or view that an enabled hand-written policy names literally with a deny, a mask, a row filter or an exclusion list is refused with a 409 naming the policy (*hand-written Ranger policies name sales.orders with a deny, mask, row filter or exclusion list: …; egret does not rewrite hand-written policies: edit or migrate them first.*). Edit the policy, or [migrate it](./migrate.md) into grants and rules, which follow renames, and rename again. A policy that only allows the table by its literal name does not refuse the rename: it keeps naming the old name, and **Recent changes** records *… hand-written policy lake-trino/orders-read still names sales.orders*. See [Renames and drops](../data/grants.md#renames-and-drops).
- A hand-written policy that reaches a table only through a pattern is checked at a rename with Ranger's own matching: when it has a deny, a mask, a row filter or an exclusion list and reaches the old name but not the new one, the rename is refused with a 409 naming it (*hand-written Ranger policies with a deny, mask, row filter or exclusion list reach sales.orders through a name pattern and would not reach sales.archive the same way: …*). A policy with an exclusion list that would newly reach the new name refuses it too. A pattern policy that only allows is recorded in **Recent changes**.
- A hand-written tag policy with a wildcard, recursive or exclude value applies to every tag that starts with the text before its first wildcard (every tag for a leading wildcard or an exclude). This is how Ranger looks up tag policies, not an egret limit. See [How the engines pick tag policies](../classifications/index.md#how-the-engines-pick-tag-policies).

## Further reading

- [Policies and overlaps](./policies-and-overlaps.md)
- [Migrate policies](./migrate.md)
