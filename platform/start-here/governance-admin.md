---
sidebar_position: 4
---

# Start here as a governance admin

For platform and workspace administrators who manage people, engines, access policies and classifications.

1. **Set up workspaces and members.** Create or open a workspace in the [Control Plane](../control-plane/workspaces/index.md) and add people or groups under [Members](../workspace-settings/members).
2. **Connect engines and approve access.** Register query engines under [Query engines](../control-plane/query-engines/index.md), connect workspaces to them in [Connections](../workspace-settings/databases), and review the queue in [Access requests](../workspace-settings/access-requests).
3. **Grant and check data access.** Give access to catalogs with [Grants](../data-governance/data/grants) and confirm what people see with [Explain access](../data-governance/data/explain-access).
4. **Classify data and gate it.** Create tags in [Classifications](../data-governance/classifications/index.md) and turn a tag into a gate with a [Clearance](../data-governance/classifications/clearance).
5. **Mask columns and filter rows.** Apply column masks and row filters in [Masks and row filters](../data-governance/data/masks-and-filters).
6. **Review who did what.** Read changes and refused requests in the [Audit log](../control-plane/audit-log), visible to platform admins only.

## Deploy and operate

- [Authentication setup](../deploy-operate/authentication) — single sign-on with Keycloak and the local administrator login.
- [Security hardening](../deploy-operate/security-hardening) — the checklist before a deployment is reachable by others.
- [Backup and restore](../deploy-operate/backup-restore) — what to back up and how to verify a restore.
- [Upgrades and migrations](../deploy-operate/upgrade) — moving a deployment to a newer version.
