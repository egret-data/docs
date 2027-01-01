---
sidebar_position: 10
---

# Token signing keys

Egret signs the tokens that machines use: engines reading the catalog, [Data API](../reference/rest-api/data-api)
clients, dbt runs and catalog clients. Each token is an RS256 signature that the verifier checks against the public key
set at `/.well-known/jwks.json`. This page is for platform administrators who look after those keys.

## Where the keys are kept

The keys live in the metadata database. The private key of each is encrypted with `EGRET_SECRETS__MASTER_KEY`, so a
database backup is only usable together with that master key; see [Backup and restore](./backup-restore). With no master
key configured the private key is not encrypted and the server says so in its log at startup. With a changed or missing
master key the server cannot issue tokens, and it does not replace the key by itself; see
[The master key was lost or changed](#master-key-lost).

## Rotate the key

Rotation needs `platform_admin` and is written to the [audit log](../control-plane/audit-log) as `signing_key:rotate`.
There is no button in the web application; use the [Signing keys API](../reference/rest-api/control-plane-signing-keys).

```bash
BASE=https://egret.example.com
curl -s -c jar.txt -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"…"}' "$BASE/api/auth/login"
CSRF=$(awk '$6=="egret_csrf"{print $7}' jar.txt)

curl -s -b jar.txt -H "X-Egret-CSRF: $CSRF" -H 'Content-Type: application/json' \
  -d '{}' "$BASE/api/control-plane/signing-keys/rotate"

curl -s -b jar.txt "$BASE/api/control-plane/signing-keys"   # watch the states
```

What happens next, with no further action:

| When | New key | Old key |
|---|---|---|
| At once | `pending`: published, does not sign yet | `signing` |
| After 20 minutes | `signing` | `published`: still verifies the tokens it signed |
| 4 hours 20 minutes after that | `signing` | `retired`: removed from the key set; its private key is deleted at the next server start or rotation |

The 20 minutes give engines time to read the new public key before they meet a token signed with it. The 4 hours 20
minutes outlast the longest token Egret issues (a [dbt engine token](../reference/configuration-keys), at most 4 hours).
A second rotation while a key is `pending` is refused with `409`.

## Replace the key at once

Send `{"immediate": true}` when the old key must not be trusted any longer. The new key signs at once and every other key
is retired:

- Egret, including its catalog and Data API, rejects tokens signed with the old keys from that moment.
- An engine goes on using the key set it has read. Until it reads it again it rejects **new** tokens and still accepts old
  ones. **Restart the engines** to apply the change at once.

## The master key was lost or changed {#master-key-lost}

The server still starts, and logs one error: *the token signing key cannot be opened*. It issues no token until you do one
of two things. First check that every server has the same `EGRET_SECRETS__MASTER_KEY`, and that it is set: if only one
server has a wrong one, correct it there. Replacing the key from that server would retire the key the others use.

- **Restore the key.** If you have the previous `EGRET_SECRETS__MASTER_KEY`, set it again and restart. Nothing is lost.
- **Replace the signing key.** Sign in, [replace the key at once](#replace-the-key-at-once) with `{"immediate": true}`, and
  restart the engines. Listing the keys and this rotation do not need the old master key.

Replacing the signing key does not bring back anything else that was encrypted with the old master key. Enter these again:
secrets (workspace secrets included), the credentials of storage and database connections, webhook signing secrets, the
Slack and SMTP settings, and saved secret inputs of workflows.

## What the engines do

| Verifier | How it learns of a new key |
|---|---|
| Egret catalog and Data API | Reads the current keys on every request. |
| Trino | Reads the key set at startup and every 15 minutes. It does not read it again because a token names an unknown key. |
| StarRocks | Keeps the key set in a cache and reads it again when a token names an unknown key. Read from StarRocks' code; not tested with a rotation. |
| OPA | Not affected: engines do not use these tokens to talk to it. |
