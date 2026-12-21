---
sidebar_position: 3
---

# Secrets

A **secret** is a named, stored credential that other settings reference by name instead of holding the value themselves: the secret access key of a storage connection, the password of a JDBC catalog, the password of a database connection. **Control Plane → Infrastructure → Secrets** manages them. **Values are never displayed** after you save them.

![The Secrets list: the secrets you created and the ones egret creates for engines and catalog clients](/img/platform/admin/cp-secrets.png)

You need **secret:read** to open the page; creating, rotating and deleting need the matching permissions.

## The secret list

A strip counts the **secrets**.

The list also shows the secrets egret creates and manages itself: `engine-internal-<engine id>-…` (the Trino internal-communication secret), `engine-monitor-…` (the egret-monitor password for the native Trino monitor), `engine-tls-…` (the coordinator keystore) for every provisioned engine, the StarRocks root and Trino delegator passwords, and `catalog-client-…` (a Catalog Client credential an engine presents to egret's catalog). The page says *Secrets marked System are created by egret for engines and catalogs and are managed with them.* A long system-generated name such as `engine-ranger-…` is truncated in the list (the full name is in the tooltip) while the **Name** column takes whatever width the table leaves, and **Delete** stays pinned at the right edge on a narrow screen. Below `sm` the list keeps **Name**, **Used by** and **Delete**; **Type**, **Description** and **Created** are hidden there — the search still matches them, and the secret's own page (which the name opens) shows them.

![The Secrets list at 390 px: the long system secret name truncates, with Used by and Delete in view](/img/platform/admin/cp-secrets-390.png)

### System secrets

A secret egret manages carries a **System** badge next to its name, in the list and on its page. Egret rotates and deletes it together with the engine or catalog that created it, so you cannot change it by hand:

- **Edit**, **Rotate value** and **Delete** are disabled, with the reason *Managed by egret: it is rotated and deleted with the engine or catalog that created it.*
- The API refuses a rename, a rotation or a delete with 409: *«name» is managed by egret: it is rotated and deleted with the engine or catalog that created it, not here*. The 409 body carries `code: secret_system_managed`. The secret's `system_managed` field is `true`.
- No secret picker offers it: the **Secret** fields of storage and database connections, the catalog **Password secret** pickers and the engine create and security forms leave it out.

| Column | Meaning |
|---|---|
| **Name** | The secret name, with its keys underneath (for example `password`, `username`). Select it to open the secret. |
| **Type** | The secret type, for example `Opaque` or `kubernetes.io/basic-auth`. |
| **Description** | Free text, or a dash. |
| **Used by** | How many references it has: storage connections, query databases, catalogs, engine catalog attachments and dbt projects that use it as their git credential. Press the count in a row that is in use to see what holds it (see [Delete a secret](#delete-a-secret)). |
| **Created** | The creation date. |

## Add a secret

1. Press **Add secret**. The dialog is *Create a global named secret that storage and database connections can reference.*
2. Type the **Name**, for example `prod-s3-secret`, and an optional **Description**.
3. Choose the **Type**.
4. Under **Data**, press **Add key** and fill a key and a value for each entry. The value field hides what you type.
5. Press **Add secret**.

![The Add secret dialog with a key and a hidden value](/img/platform/admin/cp-secret-add.png)

### Types

| Type | Use it for |
|---|---|
| **Opaque** | Any set of keys you define, for example `password` or `token`. |
| **kubernetes.io/basic-auth** | A `username` and `password` pair, for example S3 access credentials. |
| **kubernetes.io/tls** | A TLS certificate and key. |
| **kubernetes.io/dockerconfigjson** | Registry credentials. |
| **kubernetes.io/ssh-auth** | An SSH private key. |

## The secret page

![A secret's details: name, description, type and keys; no values](/img/platform/admin/cp-secret-detail.png)

The header shows the name, type and *USED BY n reference(s)*, with **Rotate value** and **Delete**. Tabs:

| Tab | What it shows |
|---|---|
| **Overview** | The **Details** table, with metadata only: **Name**, **Description**, **Type**, **Keys**, **Used by** and **Created**. *Metadata for this secret. Values are never shown — use Rotate value to replace them.* **Edit** changes the editable metadata. |
| **Used by** | *Everything that references this secret. It cannot be deleted while any of these remain.* The references are grouped by kind: **Storage connections**, **Catalogs**, **Engine catalog attachments**, **Query databases** and **dbt projects**, each with its count. Storage connections, catalogs and engine attachments link to their page (an engine attachment is listed as *engine / catalog* and links to the engine). Query databases and dbt projects belong to a workspace, so they are shown as text, without a link. With none: *Nothing uses this secret.* |

![The Used by tab of a secret, with references grouped by kind](/img/platform/admin/cp-secret-used-by.png)

The list always has as many entries as the **Used by** count. It shows names only, never a value. You need the `secret:read` permission to see it. A storage connection link needs the `storage:read` permission, a catalog link needs `catalog_registry:read` and an engine link needs `engine:read` (platform admins have all three); without the permission the name is shown as plain text, not a link.

## Rotate a secret

Rotate when a credential changes, or on a schedule. Everything that references the secret picks the new value up.

1. Open the secret and press **Rotate value**.
2. In **Rotate «\<name\>»**, write the new values for each key. The dialog says *Write new values for this \<type\> secret. Connections referencing it pick up the new credentials immediately.*
3. Press **Rotate value**.

![The Rotate dialog for an opaque secret](/img/platform/admin/cp-secret-rotate.png)

## Delete a secret

Press **Delete** on the list or the secret page. A secret that is in use cannot be deleted: the **Used by** count must be zero. On a secret that is in use the button still opens: instead of the confirmation it shows **Can’t delete «name»** with the list of what still references it. Remove or change each of those references first (detach the secret from the connection, catalog or engine, or change or delete the [dbt project](../explore/dbt-studio/index.md#the-git-credential) that uses it as its git credential), then delete the secret. A **System** secret cannot be deleted here at all ([System secrets](#system-secrets)). If a delete is refused for that reason (409), the error message is shown as a notification and the **Can’t delete** box does not open; that box is only for a secret that is still in use.

![The Can't delete dialog listing what still uses the secret](/img/platform/admin/cp-secret-in-use.png)

If something was attached after you opened the page, the delete is refused with 409 and the same list opens. The refusal reads *secret is in use by N reference(s)*; over the API it is a 409 with `code: secret_in_use`.

:::warning
A secret is a platform-wide object. Rotating it changes the credential for every connection that references it.
:::

## Use a secret

- In a **storage connection**: the **Secret** field.
- In a **catalog** (JDBC, Elasticsearch): **Password secret**.
- In a **database connection** of a workspace: the **Secret** selector (see [Connections](../workspace-settings/databases.md)).

While the secret list is loading, or when loading it fails, the picker shows the selected secret as *Selected secret: \<name\> (\<id\>)*, or *Selected secret: \<id\>* when its name is not known yet. Once the list loads, a secret that has been deleted or is a **System** secret cannot stay selected: the picker shows *This secret no longer exists — pick another* and clears the selection, and you must pick another secret before the form can be saved.

## Limits and known issues

- Values cannot be read back, only replaced.
- Names are global across the platform.
- Secrets that existed before the **System** flag was introduced are marked from the engines and catalogs that point at them, and from the name and description of a minted secret. A minted secret that nothing points at any more and whose name or description was changed by hand is not marked.

## Further reading

- [Storage](./storage/index.md)
- [Create a catalog](./catalogs/create-catalog.md)
- [Connections](../workspace-settings/databases.md)
