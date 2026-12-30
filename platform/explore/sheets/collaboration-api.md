---
sidebar_position: 10
---

# Editing and comments API

Scripts and API clients can reserve a workbook while they edit it, follow its changes live, and read and write comments.

The workbook screen uses the same endpoints; [Work together in a workbook](./working-together.md) shows what people see there.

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
committing an import. Comments, exports, refreshes, moving between folders and moving to the Trash do not.

| Your write | Answer while someone holds the lease |
|---|---|
| With the right `lease_id` | Accepted, and the lease is extended |
| Without the header | `409 edit_locked`; `details.state` says who is editing |
| With a `lease_id` that is no longer valid | `409 edit_lost` |

:::warning A lease also stops people in the browser
While your client holds the lease, people on the workbook screen see *(your name) is editing* and cannot save changes. Release
the lease as soon as you finish.
:::

### Getting control from someone else

Each call below starts a **hand-over**: the holder has 10 seconds to finish. Call `start` when they release the lease or when
the 10 seconds are over (`handover.ready` is `true`). The lease is then kept for you for 30 seconds.

| Call | Who may use it | What happens |
|---|---|---|
| `POST /{id}/edit/take-over` | The workbook's creator, or `sheet:manage`; both need write access | The hand-over starts at once |
| `POST /{id}/edit/requests` | Anyone who can edit the workbook | The hand-over starts when the holder agrees (`/edit/requests/{request}/answer`). If they have not answered for 60 seconds and changed nothing for 5 minutes, your next `start` begins it; that call still answers `409 edit_locked` |
| `POST /{id}/edit/move-here` | The holder, from another client | The hand-over of your own lease starts at once |

`GET /{id}/edit?client=<uuid>` tells who is editing and what you may do. Its `can.comment` is `true` when you
may write comments in this workbook: you have `sheet:comment`, or you can edit the workbook.

### Retrying a write safely

Send a new UUID in `X-Egret-Sheet-Write` with each write. If the answer gets lost, repeat the call with the same UUID. A
`409 version_conflict` with `details.applied: true` means your write was saved: read the workbook again and do not repeat it.

## Editing together {#editing-together}

In a workspace with **Edit together** on ([Edit together](./edit-together.md)), up to 20 people write the same workbook at
once. No client holds a lease. `GET /{id}/edit?client=<uuid>` then carries `"mode": "coedit"` (absent when one person edits
at a time): `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` is
false. The lease calls above answer `409 coedit_off`.

A co-editing write is `POST /{id}/tabs/{tab}/cells` with `base_rev` and `client` in the body, and a new UUID in
`X-Egret-Sheet-Write`, instead of `If-Match`:

| Field | Meaning |
|---|---|
| `base_rev` | The workbook `rev` the ops were made on. The server moves them past every later change |
| `client` | The browser tab's UUID, as in the stream; required with `base_rev`. Not the nil UUID |
| `undo` | `true` takes back your own write whose rev is `base_rev`; nothing another person changed since is removed or replaced: cells and inserted lines they touched stay as they are and are listed in `dropped`, and a whole thing they touched answers `409 op_rejected` (`reason: changed`) |
| `X-Egret-Sheet-Write` | A UUID for this write, required with `base_rev`. Sending the same one again retries the write instead of making another |

The answer carries the new `rev`, `rebased: true` when the ops were moved, and `dropped` for the ops that could not be moved
(`reason` is `deleted`, `merged` or `changed_by_other`, with `by` the person whose change was kept). With `base_rev` the
answers are `409 op_rejected` (`details` is the op index, reason and person), `409 version_too_old` (`details.current_rev`),
`409 coedit_full` (`details.limit: 20`) and `409 coedit_off` (send `If-Match` instead). Sending `If-Match` beside `base_rev`
is allowed only when the two are equal. In this mode `PUT /{id}` changes only the name; any other document change answers
`409 coedit_active`.

```bash
curl -X POST "$BASE/api/v1/ws/sales/sheets/$ID/tabs/s1/cells" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" \
  -H "X-Egret-Sheet-Write: 0b7e3c1d-52a4-4f0e-9d3b-6a1f2c8e7d90" -b cookies.txt \
  -d '{"base_rev": 4182, "client": "77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f",
       "ops": [{"op": "set", "r": 11, "c": 2, "input": "=SUM(A1:A9)"}]}'
```

### Presence {#presence}

`POST /{id}/presence` says where a browser tab is, in a workbook that is edited together. The body is `client`, `tab`, `sel`
(a cell range or null) and `editing` (a cell editor is open); the answer is `204`. Presence is kept in memory only, never
stored or logged, and a tab that sends nothing for 30 seconds is gone. Do not retry a lost call: the next one replaces it.
Others receive it on their stream as `presence`. It needs read access.

## Live stream {#live-stream}

`GET /{id}/stream?client=<uuid>` is a stream of server-sent events. It says **that** something changed, never a value: read
the change through the usual endpoints, which apply your own row filters and masks. Where the workbook is edited together,
`from=<rev>` sends the `edits` after that rev first.

| Event | Meaning |
|---|---|
| `hello` | First event: who is editing and the current revision |
| `state` | The lease changed |
| `rev` | The workbook was saved. Wait at least `refresh_min_ms` between two reads. When `layout_rev` or `doc_rev` went up, open the tab again; otherwise read its cells. A table that was sorted or filtered, or a pivot that was changed, moves `doc_rev` |
| `refresh` | The data tabs were refreshed for everyone |
| `comments` | A comment changed |
| `edits` | Edited together: someone wrote. `rev` after the write, `author`, `client`, the `steps` in order (`lines`, `moved`, `cells`, `sheet`, `doc`) and `refresh_min_ms`. It says where something moved or changed, never a value: read the cells through the usual routes |
| `presence` | Edited together: where a browser tab is. `client`, `user`, `color` (0–7, the same for all tabs of a person), `tab`, `sel`, `object` (a table or pivot, whose place in there is not said), `editing` and `left`. All but `client` are null when `left` is true |
| `resync` | Edited together: the `edits` in between cannot be had; read the workbook again. `reason` is `too_old` (`from` is older than the log, or the stream fell behind), `restored` (a version was restored) or `mode` (editing together was turned on or off) |
| `trashed`, `revoked` | The workbook is in the Trash or deleted, or you lost access. The stream ends |
| `bye` | The stream ends. Connect again after `retry_ms` |

```text
event: edits
data: {"rev":4190,"author":{"id":"9a4c2f10-7b1e-4c7a-8f35-2d90b6e1a4c3","name":"Lan"},"client":"77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f","steps":[{"step":"lines","tab":"s1","axis":"rows","at":3,"count":2,"insert":true},{"step":"cells","tab":"s1","ranges":[{"r0":3,"c0":0,"r1":4,"c1":2}]}],"refresh_min_ms":250}
```

```text
event: presence
data: {"client":"77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f","user":{"id":"9a4c2f10-7b1e-4c7a-8f35-2d90b6e1a4c3","name":"Lan"},"color":3,"tab":"s1","sel":{"r0":6,"c0":1,"r1":6,"c1":1},"object":null,"editing":true,"left":false}
```

```text
event: resync
data: {"reason":"restored"}
```

Ignore events you do not know. A stream lasts at most 30 minutes, and your access is checked again every 30 seconds.

One API server process serves at most `max_streams` streams ([Configuration keys](../../reference/configuration-keys.md#sheets)),
100 per workbook and 10 per person and workbook. Above that the answer is `429 too_many_streams`: call `GET /{id}/edit` every
few seconds instead. Do the same on `503 stream_not_ready`.

## Comments {#comments}

A comment thread sits on a cell or a row of a **sheet tab**, or on a [row of a connected table](#comments-on-table-rows).

```bash
curl -X POST "$BASE/api/v1/ws/sales/sheets/$ID/comments" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"rev": 12, "anchor": {"kind": "cell", "tab": "t1", "r": 0, "c": 2}, "body": "Is this the final number?", "mentions": []}'
```

`rev` is the workbook's current revision (its `ETag`). Rows and columns count from 0. If rows, columns or tabs changed since
that revision, the answer is `409 place_moved`: read the workbook again and pick the place again.

A thread follows its cell when rows or columns are inserted or deleted and when cells are moved. When its row, column or cell
is deleted, the thread is kept and loses its place. The `inverse` of the edit puts it back: send it as the ops of the next
write, unchanged. It ends with a `comment_attach` op when threads moved.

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

### Comments on rows of a connected table {#comments-on-table-rows}

A row of a connected table has no fixed number: a refresh, a sort or a filter moves it, and each person sees other rows. So a
comment is tied to the row's **key**, one or more columns whose values name the row.

**Choose the key once per table**, with `PUT /{id}/tables/{object}/row-key` and `{"columns": ["order_id"]}`. `{object}` is the
data tab key or the id of the table object. You need write access to the workbook and access to the table.

- A key has 1 to 4 columns of type integer (`tinyint` to `bigint`), `varchar`, `date` or `uuid`.
- You cannot choose a column that you see masked, or one where Egret cannot tell (`400 invalid_input`).
- If two rows you see have the same key, the answer is `409 row_key_not_unique`. A table too large to check in 30 seconds is
  accepted without this check.

:::warning The key must be unique in the whole table
Egret checks the key only on the rows that you see. If a row filter hides rows from you, make sure yourself that no two rows of
the **whole** table share a key. Otherwise a person who sees a different row with the same key can read the comment, on the wrong
row. Egret cannot detect this.
:::

Changing the key affects new comments only. Older comments keep the columns and values they were written with.

**Write a comment** with `POST /{id}/comments` and an anchor for the row:

```json
{"rev": 12, "anchor": {"kind": "table_row", "object": "t1", "session": "<session>", "key": ["1042"], "column": null}, "body": "Refunded?", "mentions": []}
```

`session` is the one you got when you opened the table; send an empty string if you got none. `key` has one value per key
column, as text. A row with an empty key value, or a text longer than 256 characters, takes no comments. Before a key is chosen
the answer is `409 row_key_missing`.

**Read them** with `GET /{id}/comments/rows?object=t1&session=<session>`. The list of all comments, `GET /{id}/comments`, leaves
them out. `anchor.key` tells which of your loaded rows a thread belongs to. If the answer has `"unavailable": true`, the engine
could not look the rows up: the empty list does not mean that there are no comments. Try again later.

**Who sees a comment.** Egret looks the row up as the person who asks, with their own row filters and masks:

- A person who does not see the row does not get the comment, and is not told that there is one.
- When a row is deleted or hidden, or the table cannot be read, its comments disappear. They come back when the row does.
- A person who sees a key column masked cannot read or write row comments on that table. The same holds when Egret manages the
  masks of the catalog but cannot tell whether this column is masked for them.

Three things can still hint that *some* comment exists, never its text, author or row:

- the `comments` event of the live stream;
- the limit of 1,000 threads per workbook, which also counts threads you cannot see;
- the response time of `GET /{id}/comments/rows`, which grows with the number of comments it checks, and of `GET /mentions`,
  which asks the engine only when there is a mention on a row to check. Both also check the ones you cannot see.

### Mentions {#mentions}

Write `@[<user id>]` in the text and put the same id in `mentions`. `GET /{id}/mention-candidates?q=` finds people. A person
who cannot open the workbook cannot be mentioned (`400 mention_no_access`).

On a row of a connected table, use `POST /{id}/mention-candidates` with the `anchor` of the new comment, or the `thread` you
reply to: it finds only people who see that row. If you mention someone who can open the workbook but does not see the row, the
comment is saved and you get no error, but that person gets no entry in their mentions and no mail.

This call can ask the engine about up to 40 people, so each person may make 30 of them per minute on each API server process.
Above that the answer is `429`.

`GET /mentions` lists your own mentions and `POST /mentions/read` marks them read. A mention on a row of a connected table is in
the list only while you see the row, and only if the engine answers within 3 seconds. Marking all mentions read leaves the others
unread. A mention is removed 90 days after it was
read, and 180 days after it was written at the latest.

### Mention mail {#mention-mail}

Egret sends a mail to a mentioned person through the workspace's
[SMTP settings](../../workspace-settings/notifications.md#email-smtp). It holds the author's name, the workbook's name and a
link, never the text of the comment or a cell address.

- It leaves about a minute or two after the comment was written.
- There is no mail when the comment was deleted, the mention was already read, the person can no longer open the workbook, or
  the workspace has no mail server.
- For a comment on a row of a connected table, the person must see the row when the mail is sent. If the table cannot be read in 3
  tries, no mail is sent.
- One person gets at most one mail per thread in 10 minutes.
- A mail that fails is tried 3 times. In rare cases, such as a server restart while sending, a mail can arrive twice.

## Objects on a sheet {#sheet-objects}

A sheet tab can hold **objects**: connected tables, pivots and charts, each at a cell. A workbook document (`doc`) has a `schema`: `2`
when its tabs are all sheets with objects on them, `1` when data tabs, pivots and charts are tabs of their own, as in earlier releases.

By default the server answers schema 2 for every workbook, also for one that is still stored as schema 1, and stores schema 2 at the next
save. A client written for schema 1:

- finds no tab of `kind` `data`, `pivot` or `chart` any more. The **key of the old tab is the `id` of the object**, so
  `/tabs/{id}/open`, `/window`, `/count`, `/export` and `/viz/run` go on with it, and dashboard cards too. The key of the sheet around it is
  new, and `/count` on it answers `501 not_implemented`.
- may still send a schema 1 body. It is saved, and the answer is schema 2. As always a `PUT` replaces the whole document: objects that
  the body does not have are removed. The version history keeps the document from before.

An administrator can set [`doc_schema`](../../reference/configuration-keys.md#sheets) to `1`. Then:

| Workbook stored as | What happens |
|---|---|
| Schema 1 | It stays so. An object op on it, or a schema 2 body, answers `409 doc_schema`, and nothing is stored |
| Schema 2 | It stays so and can still be edited, objects included. A schema 1 body answers `409 doc_schema`: it would drop the objects |

`POST /{id}/tabs/{tab}/cells` takes the ops `object_insert`, `object_move`, `object_order`, `object_resize`, `object_update` and
`object_delete`. Opening the tab returns the `objects` on it. An object may not cover filled cells, merged cells or another table or
pivot: the answer is `409 object_overlap`, and `details.reason` says what is in the way. Every field is in the
[Egret Sheets API](../../reference/rest-api/sheets.md) reference.

A table reads its source as the person who asks, with their row filters and masks. Adding a source you may not read answers
`403 source_forbidden`, and nothing is saved. Inserting a table that does not exist with `auto_cols` answers `400 source_missing`.

### Floating charts {#floating-charts}

A chart lies above the cells and does not block them.

**Stacking order.** The order of `objects` is the stacking order of the charts: the last one is on top. `object_order` puts an
object at `index`; 0 is the bottom, and a number past the end is the top. The place it already has saves nothing: the revision stays
and `inverse` is empty. `object_move` takes an `index` too, for the place on the sheet the object goes to. Without it, an object that
goes to another sheet goes on top.

**Size.** `object_resize` sets `px`, from 120 × 80 to 4,000 × 4,000. `object_update` changes the name and the definition of a chart;
it ignores `px`, `fill_sheet` and `home`.

**Rows and columns.** A chart moves and sizes with the cells under it:

| Change to rows or columns | The chart |
|---|---|
| Inserted before its top left corner | Moves |
| Inserted inside it | Grows by their height or width |
| Deleted inside it | Shrinks by the part it covered, not below 120 × 80 |
| The row or column of its corner is deleted | Its corner takes the next one |
| Resized or hidden inside it | Grows or shrinks by the difference |

When charts change this way, `objects` in the answer has the full list of their sheet. `inverse` may then hold `object_move` and
`object_resize`: send the whole list back in its order to undo exactly. Do not size charts yourself after such an edit.

**A chart on its own sheet.** A chart with `fill_sheet` covers a sheet that is otherwise empty. Save the workbook document to put a
chart on its own sheet or to take it back. Nothing else fits on that sheet: the answer is `409 object_overlap`. The size of such a
chart does not change with rows and columns.

`home` is the sheet and the cell the chart came from. It follows the rows and columns you insert or delete on that sheet, so
`objects` in the answer can name the chart's own sheet, although you edited another one. When the home sheet is deleted, `home` keeps
its name and its cell. To set another `home`, send it with `object_move`; a chart without `fill_sheet` and `home` answers
`400 invalid_op`.

### On the workbook screen {#tables-on-the-screen}

What people see and can do with tables and pivots is in [Tables, pivots and charts on a sheet](./connected-tables.md).

## Conditional formatting and alternating colours {#conditional-formatting}

A **rule** sets bold, italic, underline, strikethrough, a text colour or a fill on the cells whose value matches. **Alternating
colours** give the rows of a range two fills in turn, with an optional header colour. For the workbook screen, see
[Conditional formatting and alternating colours](./conditional-formatting.md).

| Rule | On cells | On a connected table |
|---|---|---|
| Number: greater, less, equal, not equal, between, not between | Yes | Yes |
| Text: contains, does not contain, starts with, ends with, equals | Yes | Yes |
| Empty, not empty | Yes | Yes |
| Colour scale with two or three colours | Yes | Yes, without percentiles |
| Custom formula | Yes | No. Add a calculated column and colour that |

Number rules match numbers and dates, never text or blank cells. Text rules ignore case, and `*` and `?` are ordinary characters.

**Order.** Rules run from first to last. For each property the first matching rule wins, so one rule can set bold and a later one
the fill. A rule with `stop` ends the list for the cells it matches. A rule is stronger than the cell's own format, and that is
stronger than alternating colours.

**Change them.** Send `cond_insert`, `cond_update`, `cond_delete`, `cond_move`, `band_set` or `band_delete` to
`POST /{id}/tabs/{tab}/cells`. Give `object` for the rules of a table. You need write access; for a table's rules also read access to
its source (`403 source_forbidden`). Rules move with inserted, deleted and moved cells, but copy, paste and fill do not copy them.
When somebody changes a rule, the `rev` event of the [live stream](#live-stream) moves `doc_rev`: open the tab again to get it.

**Read the colours.** `POST /{id}/tabs/{tab}/cells/format-view` returns them for up to 5,000 cells. The rows of a table bring theirs
in `cond`. Drop an answer whose `rev` is not the one on your screen.

### Who sees which colours

- **Two people can see different colours for the same number.** Colours come from the values each person may see. The ends of a
  colour scale come from their own rows, so a row filter changes them.
- **Everyone who can open the workbook can read the rules on sheet cells**, with their numbers, text and formulas. Do not type a
  confidential number into one. The rules of a table are shown only to people who can read its source.
- If you point a table at another source and may not read the old one, its rules are removed.

A rule that cannot run for you colours nothing and is listed in `skipped`. The values of the cells are not affected.

| `reason` | Meaning |
|---|---|
| `masked` | The rule reads a column that is masked for you, directly or through other cells |
| `source_unavailable` | You may not read the source, it could not be read, the table has no such column, or a pivot has no result |
| `too_slow` | The rule took too long, or a scale is still loading. Ask again; custom formulas that ran out of time are tried again after a minute, or after an edit |
| `formula_error` | The formula gives an error in every cell |

### Custom formulas in rules

Write the formula for the top-left cell of the rule's first range, for example `=$A2>100`. It shifts for the other cells like a
copied formula. `TRUE` or a number other than 0 matches.

A rule is refused with `400 invalid_input` when its formula:

- reads a table, such as `Orders[Amount]`. Point it at a cell that reads the table;
- names a sheet that does not exist;
- uses a function Egret does not support on sheets;
- could never finish, such as `=FACT(A1+1)>1`.

`=A1>AVERAGE(A:A)` works: common functions such as `AVERAGE`, `MAX`, `MIN`, `COUNT` and `MEDIAN` read a whole column down to the last
used row.

### Limits of rules

| Limit | Value |
|---|---|
| Rules on a sheet, and on a table | 100 |
| Custom formula rules on a sheet | 10 |
| Ranges or columns of one rule | 20 |
| Text or formula of one rule | 255 characters |
| Alternating colours on a sheet | 20 ranges that do not overlap (`409 object_overlap`) |

An Excel file of a sheet tab holds its rules, and alternating colours as fills; an Excel import keeps the rules Egret has. See
[Rules in an Excel file](./import-export.md#rules-in-an-excel-file). The export job counts what it left out (`rules_not_exported`), the
import too (`rules_dropped`).

## Pivot output in cells {#pivot-cells}

A pivot object shows its result as cells from its anchor. Formulas, range charts and exports read those cells like any other;
a CSV or Excel file holds what the person who exports sees, and the error code of a pivot without a result.
The workbook screen shows them too: see [Pivots in cells](./connected-tables.md#pivots).

**Everyone sees their own.** The result is calculated as the person who asks, with their row filters and masks. Its values,
labels and size are never saved in the workbook. A lost permission takes effect within 60 seconds.

**Opening does not wait.** `open` returns the results it has and marks the rest `pending`. `pivots_pending: true` means that a
pivot this sheet shows, or one its formulas read on another sheet, is not calculated yet. Call
`POST /{id}/tabs/{tab}/pivots/run` with `"pivots": []`: it calculates them and returns the sheet again. An edit waits at most 2
seconds for a pivot.

| `state` | Meaning | At the anchor |
|---|---|---|
| `empty` | No value field, or nothing to group by | Nothing |
| `pending` | Not calculated yet for you | `#N/A` |
| `ok` | Shown | The result |
| `blocked` | It does not fit; `message` says what is in the way. Nothing is overwritten | `#SPILL!` |
| `too_many_cells` | Over a limit below; add a filter | `#N/A` |
| `error` | The run failed; `code` and `message` say why | `#N/A` |

**A formula never shows a number for a result that is not there.** While a pivot is pending, blocked or failed, every formula
that reads one of its cells shows `#N/A`, `IFERROR` and `COUNT` included, and so does every formula built on it:

- When Egret knows how large the pivot was for you in the last hour, this covers those cells.
- Before your first result, it covers every empty cell to the right of and below the anchor.
- When a pivot fails and its size is not known, it covers the columns the pivot would use (every column to the right when it has a
  column field), as far as the first filled cell, table or merged area in the way. A whole-column `SUM` there stays `#N/A` until the pivot works, is moved or is deleted.

### Editing around a pivot

| Action | Result |
|---|---|
| Type, paste, fill, move or merge into it; insert or delete lines through it | `409 object_overlap` |
| Move cells out of it, or fill from it | `409 object_overlap` |
| Clear over it | Clears typed cells only |
| Copy from it | Pastes values, not formats, from where the pivot stands when the copy runs. It counts as a data paste: `paste_from_data` applies and `sheet.paste` is audited. So does copying a formula that reads the pivot with `mode: values`. It does not need `sheet:export`; to stop it, set `paste_from_data` to `block` |
| Insert lines above or to the left | The pivot moves, and formulas follow |
| Move or delete a pivot that is `blocked` | Its `inverse` carries `blocked: true`: undo puts the pivot back without room, as it was |
| `pivot_toggle` | Opens or closes a group. The workbook stores a code for the group, not its label |

The size that counts is your own. If somebody types where your larger pivot would be, their cell stays and your pivot shows as
blocked.

**Group labels.** `pivot_toggle` stores codes only. Labels written into `pivot.collapsedRows` through the API, as a pivot tab
does, are stored as they are, and everyone who can open the workbook can read them. The next `pivot_toggle` turns the ones you
see in your own result into codes and drops the rest. Codes change with the source and the row fields, so groups open again when
you change those.

**Charts over a pivot.** A chart whose range holds a pivot without a result answers `409 pivot_unavailable`, or
`403 source_forbidden` when you may not read the pivot's source. The message gives the pivot's own reason, and
`details.pivot` its `id`, `state` and `code`. A dashboard tile shows the same sentence.

**Rows behind a cell.** `POST …/tabs/{pivot id}/viz/drill` takes `at` (`r` and `c` from the pivot's anchor) with the session of the
sheet the pivot stands on, or `cell` (the keys) with the session of its source table. Both return the same new sheet, not saved. A
heading, a label or a place outside the pivot answers `400` on `at`; a pivot without a result `409 pivot_unavailable`.
With `at`, send the `rev` of the cells you show: when the workbook has changed since, the answer is `409 version_conflict` and you read
the cells again. Without `rev`, the place is looked up in the pivot as it is now.

**Exports.** A pivot that is blocked, failed or not calculated in time leaves its error code in the file, and `#N/A` in the formulas
that read it. The job is still `done`, with one `pivot_without_result` warning for each such pivot; the downloads message on the
workbook screen shows it. [Connected tables](./import-export.md#connected-tables-in-the-file) on the sheet are read as the caller and are in
the file. Three warnings are about them, one for each table: `table_not_exported` (the caller may not read it, or nobody can),
`table_rows_not_exported` (a CSV has only its first rows or columns; `count` is the rows in the file) and `table_latest_data` (read at
later data than the session's). `POST …/tabs/{table id}/export` exports the table itself. In an Excel file the dates of
a pivot are real dates from March 1900 on; earlier dates, and groups by hour, are text.

`styles` on the pivot sets the look and number format of a part: `header`, `row_labels`, `values` (all, or one value field),
`subtotal` and `grand_total`. It stays when the pivot grows or shrinks. Totals use the number format of their value field unless
they have their own. Shares of a total show as percents with one decimal.

### Limits

| Limit | Value |
|---|---|
| Cells of one pivot, headers included | 50,000 |
| Pivot cells in one workbook, per person | 200,000 |
| Result rows of one run | [`viz_max_rows`](./settings.md#limits), at most 10,000; a larger result is not shown |
| Collapsed groups per pivot | 1,000 |

## Copy a table into cells {#extract}

**Extract** writes the rows of a connected table into cells, **update** runs it again, and **explode** replaces the table with
its rows. People do the same [on the workbook screen](./connected-tables.md#extract).

:::warning Everyone who opens the workbook sees the copied values
The rows are read as you, with your row filters. Once they are cells, other people see them without their own filters. Columns
masked for you are never copied.
:::

You need write access to the workbook, `sheet:export`, and read access to the table. The workspace setting
[`paste_from_data`](./settings.md#limits) must be `allow`. The table must come from a Trino connection.

1. Open the table: `POST /{id}/tabs/{object}/open`. Keep its `session`.
2. `POST /{id}/tabs/{tab}/extract/preview` with the table (`object`), its session (`source_session`), `mode`, the first cell
   (`at`), `header`, and `extract_id` (null, except to update). The answer has the size, the target `range`, what is in the way
   (`blocked_by`), and a `review`.
3. Send the op `extract`, `extract_update` or `explode` to `POST /{id}/tabs/{tab}/cells`, alone in its request, with that
   `review`. Put every id of `masked` in `skip_columns`. Put each id of `unknown`, columns Egret cannot tell about, in
   `skip_columns` or in `accept_unknown`.

If anything you reviewed changed in between, such as a mask, a filter or the number of rows, the answer is
`409 extract_review_changed` and nothing is written.

### Linked blocks

Set `link` to `true` in `extract` to be able to update the block later. The tab's `extracts` lists its linked blocks, without
the names of their columns. A block moves with inserted and deleted lines, and its link goes when the whole block is cleared.
`extract_unlink` removes the link and keeps the cells.

An update replaces the whole block, also what people typed in it. Every column keeps its place: one that is now masked for you, or
that the table no longer has, stays empty (`blank` in the preview), so a formula beside the block never reads another column. New
columns of the table do not join.

To undo, send the `inverse` of the answer unchanged. It never asks the source again. Its `extract_relink` op puts a link back. Only
you can use it, on the same sheet. It does nothing when the table is gone or somebody changed the cells since, and it gives no
right to the table.

### Limits and answers

| Limit | Value | Answer above it |
|---|---|---|
| Cells in one extract, with the header | 100,000 | `413 extract_too_large` |
| Text in one extract, measured as JSON | 16 MB | `413 extract_too_large` |
| Linked blocks on a sheet | 50 | `400 invalid_op` |
| Size of a normal request | About 1 MB | See [Large requests](#large-requests) |

| Answer | Meaning |
|---|---|
| `403 extract_forbidden` | You have no `sheet:export` |
| `403 extract_blocked` | The workspace sets `paste_from_data` to `block` |
| `403 source_forbidden` | You may not read the table |
| `409 extract_target_not_empty` | Something is in the way at `details.range` |
| `409 extract_source_gone` | The linked table is no longer in the workbook |

### Large requests {#large-requests}

Undoing an update sends the old values back, so a request to `/tabs/{tab}/cells` may be up to 20 MB. Above about 1 MB, these rules
apply:

- The request must have a `Content-Length`; without one the answer is `413 payload_too_large`.
- Your permission, the edit lease and `If-Match` are checked before the body is read.
- You can have one large request at a time, and each API server process handles two. Above that the answer is
  `429 too_many_large_edits`: try again in a moment.
- The body must arrive within 2 minutes (`408 body_timeout`).

A cell that several ops of a request write counts once towards the 100,000 cells one change can touch, as long as all ops together
write at most 500,000.

## Folders and bookmarks {#folders-and-bookmarks}

A workbook is listed in a **sheet folder** through its `folder_id`. Folders are the same generic folders the other
Explore lists use, at `/api/ws/{ws}/folders/sheets`; they need `sheet:read` to list and `sheet:write` to create. Renaming
or deleting a folder also needs write access to that folder (`sheet:write` checked on the folder), and creating or moving
a workbook into it needs write access to the target folder; a refused folder write answers `403 folder_write_required`.
Deleting a folder does not delete its workbooks: they move back to Uncategorized (`folder_id: null`). Deleting a folder
removes the allow shares on that folder, so they no longer apply to those workbooks; it never lifts a Block. A folder
that still has an active deny (Blocked) grant cannot be deleted: `DELETE` answers `409 folder_has_blocks` until those
grants are removed. A workbook whose folder was already deleted before this upgrade also keeps its Block: the upgrade
carries each deny on that gone folder to the workbook before clearing its `folder_id`. An expired deny does not block
the delete, and allow shares do not either; allow shares of a gone folder are not carried to its workbooks.

Move a workbook with `PATCH /{id}/folder` and `{"folder_id": "<folder uuid>"}` (or `null` for Uncategorized). Only the
workbook's creator or a caller with `sheet:manage` on it may move it, and the caller must also be allowed to write to the
workbook (`sheet:write`), and write access to the target folder. The folder must be a **sheet** folder of the same
workspace; anything else (another kind of folder, another workspace's folder or a missing id) answers `404`. Moving changes no document, history version, `rev`
(`ETag`) or edit lease, so an open editor keeps writing, except a person whose write right came from the old folder. The
server records a `sheet.folder` audit event with the workbook's version, the old folder (`old_folder_id`) and the new
`folder_id`.

A folder share reaches every workbook inside it: a workbook moved into a shared folder is readable by that share's people;
a share as Editor also lets them write. Moving it out takes those rights away again, which can end an editing session for
someone whose write right came from the old folder. A copy made with `POST /{id}/duplicate` keeps the source's folder
only when the caller may write in that folder; otherwise the copy is created in Uncategorized. An Editor who created a
workbook may still move it into a folder shared to them as Editor, as Charts does.

**Bookmarks** are personal. `POST /{id}/bookmark` adds one for the caller and `DELETE /{id}/bookmark` removes it; both need
read access to the workbook and are idempotent. Each list row carries the caller's `bookmarked` flag.

## Further reading

- [Egret Sheets API](../../reference/rest-api/sheets.md)
- [Permissions](../../reference/permissions.md)
- [Settings and limits](./settings.md)
