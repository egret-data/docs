---
sidebar_position: 1
---

# Register an external engine

Register an external engine when you run Trino or StarRocks yourself and want egret to manage its data-access policy. Egret does not provision, restart or monitor a registered engine. It holds a record, so that an enforcement point can be bound to the engine and you can read the Ranger plugin configuration to install on it.

![The Register external engine form: Engine, Ranger and Enforcement point sections](/img/platform/admin/cp-engine-register.png)

You need **engine:create**. Binding an enforcement point also needs **policy:read**, and declaring catalogs needs **catalog_registry:read**.

## Register an engine

1. Go to **Control Plane → Infrastructure → Engines** and press **Register external engine**.
2. Fill in the **Engine** section: **Name**, **Engine type**, **Host** and **Port**.
3. Under **Ranger**, choose the **Plugin version**.
4. Under **Enforcement point**, bind an enforcement point or leave **No enforcement point yet**.
5. Under **Catalogs**, tick the registry catalogs the engine serves.
6. Press **Register engine**.

The button stays disabled until the form is valid. The hint under it reads *Enter a name, a host, a port and a plugin version (the version as x.y.z) to register.*

## Fields

### Engine

| Field | Meaning |
|---|---|
| **Name** | Lower-case letters, digits and hyphens, up to 63 characters. |
| **Engine type** | **Trino** or **StarRocks**. |
| **Host** | A host name or IP address: no scheme, port or path. |
| **Port** | Trino's HTTP port, or for StarRocks the FE query port (usually 9030). |

### Ranger

| Field | Meaning |
|---|---|
| **Plugin version** | The Ranger plugin version running on the engine. The list offers `2.5.0` and `2.8.0` for Trino, plus **Other…**, which asks for **Other plugin version** (three numbers, like `2.6.0`: *Write the version as three numbers, like 2.6.0.*). |

Egret proves migrations and explains access only for Trino with plugin 2.5.0 or 2.8.0 and StarRocks with 2.8.0 or 2.9.0. Any other version is recorded as you declare it, and those features refuse on this engine.

### Enforcement point

*Bind a Trino enforcement point now, or leave it and bind one later from the engine's Settings tab. An enforcement point can belong to one engine.* The list shows **No enforcement point yet**, then each Trino enforcement point, marking those already taken (for example *docs-trino — bound to docs-trino*). A Trino enforcement point with no tag service is listed but cannot be chosen, marked *… — no tag service: give it one on its Advanced tab*, because egret would refuse to bind it. An enforcement point already bound to another engine cannot be chosen again. If binding would make two mask or row-filter rules decide one column differently, egret refuses and changes nothing, and the form says *Nothing was changed. Resolve one of the two, then try again.*

For a StarRocks engine, picking an enforcement point shows a warning under the picker (since platform #822): official StarRocks images serve the metadata tables of Iceberg tables without asking Ranger, so anyone who can log in to the engine can read row counts, partition values, data file paths and column bounds of every table in its Iceberg catalogs, whatever the enforcement point says, and apply no mask or row filter to prepared statements; official images and Egret's earlier patched images also apply none through the HTTP SQL API or Arrow Flight SQL, let anyone read object storage through `FILES()` and let a masked or filtered user store a table's rows in the clear in a materialized view; images before `4.1.7-egret.4` also show a filtered user the statistics of hidden rows through `EXPLAIN COSTS` and let anyone reach object storage with the cluster's own identity through loads, exports and `SELECT INTO OUTFILE` without keys (KI-340, KI-345 to KI-348, KI-350, KI-351; widened in platform #827 and #832). Run the external engine on Egret's patched image `ghcr.io/egret-data/egret-starrocks-fe` `4.1.7-egret.4` or later, which fixes all of them; the warning stays, because Egret cannot see which image an external engine runs.

![Register external engine with type StarRocks and an enforcement point picked: the StarRocks security warning under Enforcement point](/img/platform/admin/cp-register-sr-warning.png)

:::note
A Trino enforcement point needs a tag service to be bound. Pick one when you create the enforcement point with **New enforcement point**, or set it later on the enforcement point's **Advanced** tab (see [Engines and policy](../../data-governance/engines-and-policy/index.md#create-an-enforcement-point)).
:::

### Catalogs

*Declare which registry catalogs this engine serves, so grants on them reach its enforcement point. egret does not create these catalogs on your engine — create them there with the same names.* Without **catalog_registry:read** the list is replaced by *Listing catalogs needs the catalog_registry:read permission, which your account does not have. You can register the engine now and declare catalogs later.*

For an egret warehouse, you create the catalog on your engine yourself with a Catalog Client from the catalog's **Connect** tab. The client's role decides what the engine may do: with only **read** grants, the storage credentials the catalog vends are read-only, so the engine can query the tables but its writes fail at the object store with *access denied*. Give the role **write** or **manage** if the engine writes. See [Storage credentials follow the grant](../catalogs/catalog-detail.md#storage-credentials-follow-the-grant).

## After you register

A dialog, *Engine registered: save its Ranger credential*, shows the engine's Ranger credential once: *Copy it now: egret shows this password once.* Its button depends on the enforcement point:

- With an enforcement point bound, **Open plugin configuration** takes you to the engine's **Plugin config** tab.
- Without one, **Bind an enforcement point** takes you to the engine's **Settings** tab, because the plugin configuration names the enforcement point's Ranger service and cannot be shown yet. **Plugin config** on such an engine says *No enforcement point is bound to this engine yet. The plugin configuration names the enforcement point's Ranger service, so bind an enforcement point first.* with an **Open Settings** button.

The tabs are **Overview**, **Catalogs**, **Plugin config** and **Settings**. Then:

1. **Settings**: bind an enforcement point that has a tag service, and press **Save changes**.
2. **Plugin config**: copy the files to your engine and restart it (see [Ranger plugin](../../data-governance/engines-and-policy/ranger-plugin.md)).
3. **Catalogs**: declare more catalogs, or detach.
4. In **Governance → Engine & policy**, grant engine permissions and review policies.

If a warning appears on **Plugin config**, read it before leaving; it names settings, such as an unreachable download URL, that will stop the engine from downloading policy.

## Example: register the demo Trino

On the Docker demo stack the seeded Trino (`trino-demo`, port `8080`) can be registered as an external engine:

1. **Register external engine**, **Name** `trino-demo-ext`, **Engine type** Trino, **Host** `trino-demo`, **Port** `8080`.
2. **Plugin version** `2.8.0`, **Enforcement point** **No enforcement point yet**, tick `tpch_bench` under **Catalogs**.
3. **Register engine**.

Bind a Trino enforcement point that has a tag service afterwards on **Settings**, for example one created with **New enforcement point** and **New tag enforcement point**. An enforcement point with no tag service, such as `docs-external-policy`, is listed disabled with *— no tag service: give it one on its Advanced tab* until you give it one on its **Advanced** tab. The demo Trino has no Ranger plugin installed, so the record is for policy authoring only: nothing is enforced on that engine.

## Limits and known issues

- Egret holds a record only: it does not monitor the engine, so the page shows no health status.
- An engine name cannot be changed after registration; remove the record and register again.

## Further reading

- [Engine detail](./engine-detail.md)
- [Ranger plugin](../../data-governance/engines-and-policy/ranger-plugin.md)
- [Engines and policy](../../data-governance/engines-and-policy/index.md)
