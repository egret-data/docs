---
sidebar_position: 10
---

# Editing and comments API

Scripts and API clients can reserve a workbook while they edit it, follow its changes live, and read and write comments.

:::note API only
The workbook screen does not use these endpoints yet. It saves as before, and shows no comments and no "who is editing".
:::

All paths below start with `/api/v1/ws/{ws}/sheets`. Calls that change something need the `X-Egret-CSRF` header. Every field
and status is in the [Egret Sheets API](../../reference/rest-api/sheets.md) reference.

## One editor at a time {#edit-lease}

An **edit lease** reserves a workbook for one client. It is optional: while nobody holds a lease, writes work exactly as
before, with `If-Match` and no other header.

1. Make up a UUID for your client and keep it while you work.
2. `POST /{id}/edit/start` with `{"client": "<uuid>"}`. The answer holds your `lease_id`. Keep it secret: nobody else is shown it.
3. Send `X-Egret-Sheet-Lease: <lease_id>` with every write.
4. `POST /{id}/edit/renew` with `client` and `lease_id` every 15 seconds. A lease ends 60 seconds after the last renewal or
   accepted write.
5. `POST /{id}/edit/release` when you are done.

These writes check the lease: saving the workbook (`PUT /{id}`), cell edits (`/tabs/{tab}/cells`), restoring a version and
committing an import. Comments, exports, refreshes and moving to the Trash do not.

| Your write | Answer while someone holds the lease |
|---|---|
| With the right `lease_id` | Accepted, and the lease is extended |
| Without the header | `409 edit_locked`; `details.state` says who is editing |
| With a `lease_id` that is no longer valid | `409 edit_lost` |

:::warning A lease also stops people in the browser
While your client holds the lease, a person who edits the workbook on the screen gets *This workbook changed elsewhere. Your
edit is kept as an unsaved copy.* Release the lease as soon as you finish.
:::

### Getting control from someone else

Each call below starts a **hand-over**: the holder has 10 seconds to finish. Call `start` when they release the lease or when
the 10 seconds are over (`handover.ready` is `true`). The lease is then kept for you for 30 seconds.

| Call | Who may use it | What happens |
|---|---|---|
| `POST /{id}/edit/take-over` | The workbook's creator, or `sheet:manage`; both need write access | The hand-over starts at once |
| `POST /{id}/edit/requests` | Anyone who can edit the workbook | The hand-over starts when the holder agrees (`/edit/requests/{request}/answer`). If they have not answered for 60 seconds and changed nothing for 5 minutes, your next `start` begins it; that call still answers `409 edit_locked` |
| `POST /{id}/edit/move-here` | The holder, from another client | The hand-over of your own lease starts at once |

`GET /{id}/edit?client=<uuid>` tells who is editing and what you may do. Its `can.comment` is always `false` in this release;
it does not describe what the comment endpoints allow.

### Retrying a write safely

Send a new UUID in `X-Egret-Sheet-Write` with each write. If the answer gets lost, repeat the call with the same UUID. A
`409 version_conflict` with `details.applied: true` means your write was saved: read the workbook again and do not repeat it.

## Live stream {#live-stream}

`GET /{id}/stream?client=<uuid>` is a stream of server-sent events. It says **that** something changed, never a value: read
the change through the usual endpoints, which apply your own row filters and masks.

| Event | Meaning |
|---|---|
| `hello` | First event: who is editing and the current revision |
| `state` | The lease changed |
| `rev` | The workbook was saved. Wait at least `refresh_min_ms` between two reads |
| `refresh` | The data tabs were refreshed for everyone |
| `comments` | A comment changed |
| `trashed`, `revoked` | The workbook is in the Trash or deleted, or you lost access. The stream ends |
| `bye` | The stream ends. Connect again after `retry_ms` |

Ignore events you do not know. A stream lasts at most 30 minutes, and your access is checked again every 30 seconds.

One API server process serves at most `max_streams` streams ([Configuration keys](../../reference/configuration-keys.md#sheets)),
100 per workbook and 10 per person and workbook. Above that the answer is `429 too_many_streams`: call `GET /{id}/edit` every
few seconds instead. Do the same on `503 stream_not_ready`.

## Comments {#comments}

A comment thread sits on a cell or a row of a **sheet tab**.

```bash
curl -X POST "$BASE/api/v1/ws/sales/sheets/$ID/comments" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"rev": 12, "anchor": {"kind": "cell", "tab": "t1", "r": 0, "c": 2}, "body": "Is this the final number?", "mentions": []}'
```

`rev` is the workbook's current revision (its `ETag`). Rows and columns count from 0. If rows, columns or tabs changed since
that revision, the answer is `409 place_moved`: read the workbook again and pick the place again.

:::warning Comments do not follow their cell yet
A thread keeps its row and column. When rows or columns are inserted, deleted or moved, it stays at the old address.
:::

| Action | Who |
|---|---|
| Read | Anyone who can read the workbook |
| Write, reply | `sheet:comment`, or write access to the workbook; read access is needed too |
| Edit | The author, while they may still comment |
| Delete | The author, the workbook's creator, or `sheet:manage` |
| Resolve, reopen | The author of the thread, anyone who can edit the workbook, or its creator |

| Limit | Value | Answer above it |
|---|---|---|
| Threads per workbook | 1,000 | `409 comment_limit` |
| Comments per thread | 100 | `409 comment_limit` |
| Length of a comment | 4,000 characters | `400 invalid_input` |
| People mentioned in a comment | 20 | `400 invalid_input` |
| New comments per person and workbook | 30 per minute on each API server process | `429 comment_rate` |

Comments on rows of a connected table are not available: `/comments/rows` and `/tables/{object}/row-key` answer `501`.

### Mentions {#mentions}

Write `@[<user id>]` in the text and put the same id in `mentions`. `GET /{id}/mention-candidates?q=` finds people. A person
who cannot open the workbook cannot be mentioned (`400 mention_no_access`).

`GET /mentions` lists your own mentions and `POST /mentions/read` marks them read. A mention is removed 90 days after it was
read, and 180 days after it was written at the latest.

### Mention mail {#mention-mail}

Egret sends a mail to a mentioned person through the workspace's
[SMTP settings](../../workspace-settings/notifications.md#email-smtp). It holds the author's name, the workbook's name and a
link, never the text of the comment or a cell address.

- It leaves about a minute or two after the comment was written.
- There is no mail when the comment was deleted, the mention was already read, the person can no longer open the workbook, or
  the workspace has no mail server.
- One person gets at most one mail per thread in 10 minutes.
- A mail that fails is tried 3 times. In rare cases, such as a server restart while sending, a mail can arrive twice.

## Further reading

- [Egret Sheets API](../../reference/rest-api/sheets.md)
- [Permissions](../../reference/permissions.md)
- [Settings and limits](./settings.md)
