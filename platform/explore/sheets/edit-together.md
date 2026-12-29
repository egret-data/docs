---
sidebar_position: 4.6
---

# Edit together

**Edit together** is off by default: one person edits a workbook at a time, as [Work together in a workbook](./working-together.md)
describes. A workspace admin can turn it on for the workspace; up to 20 people then edit the same workbook at once. Nobody
waits for control, every change is saved as it is made, and each person undoes only their own changes.

![A workbook edited together: the initials of Lan and Minh beside the menus, Lan's selection outlined solid and Minh's dashed with their names, and a dot on the Plan tab](/img/platform/sheets/edit-together-light.png)

## Edit together {#edit-together}

With **Edit together** on:

- There is no edit control: **Ask to edit**, **Take over**, **Done editing** and the line under the toolbar are gone. Your
  first change is saved at once.
- At most 20 people edit one workbook at the same time. Someone who opens it while 20 others are editing reads along and sees
  *20 people are editing. You can read along; editing opens when someone stops.* Editing opens for them by itself when a
  place frees. Reading alone never takes a place.
- The people on the workbook are shown next to the menus as initials in their colour: at most 5, then **+N**. Press them to
  open the list of people. Each line has the person's name, the sheet they are on, and **viewing** or **editing**; press a
  line to go to their cell (or table or pivot), on their sheet if it is another one. Your own second browser tab is in the
  list as **You, another tab**.
- A dot on a sheet tab means someone is on that sheet. Your open sheet is your own: nobody else's click moves you to another
  sheet.
- Their selection has an outline in their colour with their name beside it, for three seconds: solid while they are reading,
  dashed while they are typing in a cell.
- When rows, columns, tabs or blocks are inserted, deleted, moved or changed by someone else, your changes that wait to be
  saved move to their new places. If one loses its place, it is left out and the message names who did it and how many of
  your changes were affected, for example *Lan deleted those rows, so 2 of your changes had no place.*
- If two people change the same cell, the last change saved wins. When a cell you changed is overwritten, it flashes in the
  other person's colour and the status bar says *Lan changed C4*. If you are still typing in that cell, your text stays in the
  editor; Enter saves yours after theirs.
- Deleting a sheet that someone typed on since your page loaded is refused, and the message names them: *Lan changed this at
  the same time. Your change was not made.* If they only had the sheet open without typing, it is deleted and their screen
  opens the next sheet. A change that no longer fits for another reason (a merge, a table that now stands there) is refused
  with a message too, and nothing of it is saved.
- A change that was not saved keeps its text in the list above the grid for you to copy.

![The people list open over the grid: Lan on Plan viewing and Minh on Plan editing](/img/platform/sheets/people-here-light.png)

## Undo when others edit {#undo}

**Undo** and **Redo** (Ctrl+Z and Ctrl+Y, in the **Edit** menu and on the toolbar) work on your own changes only: cell
changes and sheet changes in the order you made them, across the sheet tabs of the workbook. Other people's changes never
enter your undo history.

- An undo goes against the state its change was made on, and the server moves it past everything that happened since.
- A cell another person changed after your change is kept as they made it. The status bar says *1 cells were kept because
  Lan changed them.* (with the count and the person's name), and the rest of the undo applies.

![The status bar after an undo: 1 cells were kept because Lan changed them.](/img/platform/sheets/undo-kept-light.png)

- When a change can no longer be undone (a sheet or an object it changed is gone), it is refused, a message says why, and
  that step leaves your history; the next Undo works on the step before it.
- Undoing a sheet you deleted brings it back, with its objects, while the server still keeps its content. Undoing a delete
  of rows or columns also brings back text that someone else typed there after you deleted.
- Redo puts back what your undo took back, the same way: it is a new change and follows the same rules.
- The history keeps 100 steps. Reloading the page or a resync empties it.

## Who sees what {#who-sees-what}

Everyone sees the workbook as themselves.

- Every read runs under your own rights, so row filters and column masks apply to you, not to the person who made the
  change. Two people can see different numbers in the same cell of a formula that reads a connected table.
- The live stream that tells everyone a change happened carries places and the author only: which rows, columns or blocks
  moved, which ranges changed, and who made the change. It never carries a cell value, the text someone typed, a table's
  rules or filter, or an object's definition. Your browser reads the changed cells under your own rights after the event.
- What you select shows to others as a range of cells. When your selection is inside a connected table or a pivot, or on a
  data tab, others see only the table, the pivot or the tab, not the cells. Presence shows a person's name, colour, sheet
  tab and selection only: never a cell's contents or an email address.
- A dropped change, a refusal and a calculation error are shown to the writer only; the stream carries no error text.
- Comments follow their own rules; see [Comments](./working-together.md#comments).
- Your rights are checked on every read and write, and the stream checks them again every 30 seconds. When you lose access,
  the open page closes and clears what it showed: cells, kept text and people.

## Limits {#limits}

| Limit | Value | Over it |
|---|---|---|
| People editing one workbook | 20 | The next person reads along: *20 people are editing. You can read along; editing opens when someone stops.* Editing opens by itself when a place frees |
| Changes waiting while offline | 2,000 ops | Typing turns read-only until the connection returns and the queue drains |
| Changes in one request | 500 ops and 100,000 cells | The request is refused; nothing of it is saved |

An offline page shows *Offline. Your changes will be sent when you reconnect.* after 5 seconds without a connection. What you
typed stays on screen while you are offline, and each change is sent once, with the same write id, when the connection
returns.

![The grid with the Offline banner and the value 1500 waiting in B3](/img/platform/sheets/edit-together-offline-light.png)

### Reload and close {#reload-and-close}

What you typed and the server has not answered is kept in this browser tab.

| You | What happens to changes not yet sent |
|---|---|
| Reload the page | They stay in this browser tab and are sent again with the same write id, as long as the server still keeps the state they were made on. If that state is too old, they are listed above the grid for you to copy with **Copy all** or **Discard** |
| Close the tab | They are lost. The browser asks before you leave the page while anything is unsent |
| Sign out | They are cleared |

When you lose write access, or a change is based on a state that is too old, the sheet turns read-only and the changes that
did not reach the workbook are listed for you to copy:

![The read-only banner You can no longer edit this workbook. Your last changes are kept for you to copy., with 1 unsaved change B3: 1500 and the Copy all and Discard buttons](/img/platform/sheets/edit-together-kept-light.png)

:::note Speed is not measured yet
How soon another person sees a change, with 20 people editing, is not measured yet. This page will state it once it is.
:::

<!-- T17: replace the note above with the measured speed numbers. -->

## Turn on Edit together {#turn-on}

**Edit together** is a workspace setting, **Off** by default. A workspace admin with `sheet:manage` opens it at **Manage →
Workspace settings → Egret Sheets**, sets **Edit together** to **On** and presses **Save limits**. Saving needs
`workspace:manage_members` and sends `{"coedit": "on"}` to `PUT /api/v1/ws/{ws}/sheets/settings`.

![Workspace settings → Egret Sheets with the Edit together row set to Off](/img/platform/sheets/settings-edit-together-light.png)

The server refuses **On** while it keeps workbook documents at format 1 (`sheets.doc_schema = 1`): the page says *Editing
together needs document schema 2 (sheets.doc_schema)* and keeps your pick. The default format is 2. See
[Objects on a sheet](./objects.md) and
[Upgrade → Tables, pivots and charts stand on sheets](../../deploy-operate/upgrade.md#sheets-format-2).

### Order of an upgrade {#upgrade-order}

1. Upgrade every API server process first, with **Edit together** still **Off**. An old server does not know the setting and
   answers as before; while it is **Off**, workbooks behave exactly as with one editor at a time.
2. Set **Edit together** to **On** in each workspace once every server runs the new version.
3. Pages that were open during the change hear the new mode on their next stream check and reopen themselves; changes that
   wait stay waiting and are sent afterwards.
4. To turn it off again, set **Off**. An open page hears it, or the next write that carries the edit-together rev answers
   `409 coedit_off`; the page reopens in one-editor mode (*Editing together is off. Reload the page to continue.*, with
   **Reload** if needed) and lists what did not reach the workbook for you to copy. **Ask to edit**, **Take over** and
   **Done editing** come back.

## Further reading

- [Work together in a workbook](./working-together.md): one editor at a time, the default
- [Editing and comments API](./collaboration-api.md)
- [Settings and limits](./settings.md)
