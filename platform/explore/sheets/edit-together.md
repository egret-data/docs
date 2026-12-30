---
sidebar_position: 4.6
---

# Edit together

**Edit together** is off by default: one person edits a workbook at a time, as [Work together in a workbook](./working-together.md)
describes. A workspace admin can turn it on for the workspace; up to 20 people then edit the same workbook together. Nobody
waits for control, every change is sent as it is made, and each person undoes only their own changes.

![A workbook edited together: the initials of Lan and Minh beside the menus, Lan's selection outlined solid and Minh's dashed with their names, and a dot on the Plan tab](/img/platform/sheets/edit-together-light.png)

## Edit together {#edit-together}

With **Edit together** on:

- There is no edit control: **Ask to edit**, **Take over**, **Done editing** and the line under the toolbar are gone. Your
  first change is sent at once.
- At most 20 people may save a change in the same minute: the server counts the people who changed the workbook in the last
  60 seconds, and reading never counts. When 20 others are already editing, your change waits and the page says *20 people
  are editing. You can read along; editing opens when someone stops.* The page tries again by itself (at most every 30
  seconds) and sends the change when a place frees; the sheet is read-only until then.
- The people on the workbook are shown next to the menus as initials in their colour: at most 5, then **+N**. Press them to
  open the list of people. Each line has the person's name, the sheet they are on, and **viewing** or **editing**; press a
  line to go to their cell (or table or pivot), on their sheet if it is another one. Your own second browser tab is in the
  list as **You, another tab**.
- A dot on a sheet tab means someone is on that sheet. Your open sheet is your own: nobody else's click moves you to another
  sheet.
- Their selection has a 2 px outline in their colour and their name beside it while it moves; the name hides after 3 seconds
  without a move. The outline is solid while they are reading and dashed while they are typing in a cell.
- When someone inserts or deletes rows or columns, or cuts and pastes cells, changes of yours that are waiting (typed but not
  saved yet) move to their new places; a cell inside a cut block follows the block, also to another sheet, where its waiting
  text is shown on that sheet. When a deleted row or column removes its place, or a merge hides it, that cell is left out and
  the answer names who did it and how many cells had no place, for example *Lan deleted those rows, so 2 of your changes had
  no place.* or *Lan merged those cells, so 2 of your changes had no place.* A cell left out this way is not added to the
  copy list below; copy it before it is lost.
- If two people change the same cell, the last change saved wins. When a cell you changed is overwritten, it flashes with an
  outline in the other person's colour for about a second, and the status bar says *Lan changed C4*. If you are still typing
  in that cell, your text stays in the editor; Enter saves yours after theirs.
- Deleting a sheet that someone typed on or put an object on after the state your change is based on is refused, and the
  message names them: *Lan changed this at the same time. Your change was not made.* If they only had the sheet open without
  changing anything, it is deleted and their screen opens the next sheet. A change that no longer fits for another reason
  (merging over someone else's text, or a table or pivot that now stands where you write or insert) is refused the same way:
  the whole batch is not saved and the message says why. A refused sheet change (rename, delete, add or move) is not saved
  and its message is shown; it is not added to the copy list.
- A cell change that was refused (because someone changed the same place first, or a table now stands there) keeps its text
  in the list above the grid for you to copy with **Copy all** or **Discard**. The kept list holds every change that did not
  reach the workbook: the open sheet's own above its grid, and the changes of the workbook's other sheet tabs (a closed or
  deleted sheet included) in a list above the workbook, each row starting with the sheet's name. In edited-together mode the
  list offers **Copy all** and **Discard**, not **Reapply**; **Discard** drops it at once.

![The people list open over the grid: people on Plan and Budget marked viewing or editing, and +1 beside the initials at the top](/img/platform/sheets/people-here-light.png)

## Undo when others edit {#undo}

**Undo** and **Redo** (Ctrl+Z and Ctrl+Y; Cmd+Z and Shift+Cmd+Z on a Mac; in the **Edit** menu and on the toolbar) work on
your own changes only: cell, sheet and object changes in the order you made them, across the sheet tabs of the workbook.
Other people's changes never enter your undo history.

- An undo goes against the state its change was made on, and the server moves it past everything that happened since.
- An undo never removes or replaces what somebody else has touched since. That work stays as they left it: the text and
  formatting of cells, merges, conditional formatting rules, bands, objects and a chart's own sheet, rows and columns of an
  inserted block (their cells, styles, bands, rules, objects anchored on them and comment threads), and a whole sheet
  (added, deleted, renamed or moved).
  - A whole sheet, rule, band, merge, line size, frozen panes or object someone else changed is refused: the status bar
    names who changed it, nothing is removed or replaced, and that step leaves your history.
  - Cells or inserted lines someone else touched are kept, the rest of the undo applies, and the status bar says how many
    were kept and names who changed them: *1 cell was kept because Lan changed them.* (for more than one, *2 cells were kept
    because Lan changed them.*).

![The status bar after an undo: 1 cell was kept because Lan changed them.](/img/platform/sheets/undo-kept-light.png)

- When a change can no longer be undone (a sheet or an object it changed is gone, or the workbook has moved more than 5,000
  changes since it), it is refused, a message says why, and that step leaves your history; the next Undo works on the step
  before it.
- Undoing a sheet you deleted brings it back, with its objects, for 24 hours after the delete. It checks again that you can
  read every data source the sheet reads, and if its name was taken it comes back as *Name (2)*. Undoing a delete of rows or
  columns puts the lines and their cells back, except lines or cells someone else changed since: those stay as they left
  them and are counted in the kept sentence with the person's name.
- Redo puts back what your undo took back, the same way: it is a new change and follows the same rules.
- The history keeps 100 steps. Reloading the page or a resync empties it.

## Who sees what {#who-sees-what}

Everyone sees the workbook as themselves.

- Every read runs under your own rights, so row filters and column masks apply to you, not to the person who made the
  change. Two people can see different numbers in the same cell of a formula that reads a connected table.
- The live stream that tells everyone a change happened carries only what changed, where and who: the workbook revision,
  the author, their browser-tab id, the sheet tab, line inserts and deletes, moved blocks, changed cell ranges, whether a
  sheet layout or the workbook document changed, and a minimum wait between reads. It never carries a cell value, the text
  someone typed, a table's rules or filter, or an object's definition. Your browser reads the changed cells under your own
  rights after the event.
- What you select shows to others as a range of cells. When your selection is inside a connected table or a pivot, or on a
  data tab, others see only the table, the pivot or the tab, not the cells. Presence shows a person's user id, display name
  (*Unnamed user* when a live person has no usable name, *Former user* when their account is gone), colour, sheet tab,
  selection or table or pivot, whether they are editing, and their browser-tab id: never a cell's contents, never an email
  address or a part of one.
- A dropped change, a refusal and a calculation error are shown to the writer only; the stream carries no error text.
- Comments follow their own rules; see [Comments](./working-together.md#comments).
- Your rights are checked on every read and write, and the stream checks them again every 30 seconds. When you lose access,
  the open page closes and clears what it showed: cells, kept text and people.

## What a viewer sees {#viewer}

A viewer (who can read a workbook but not write it) opens it in edited-together mode too. They see the same grid under their
own rights, the people initials, their selections and the dots on sheet tabs, and can press a person to jump to their place.
Their own place shows to others as **viewing**; they never take one of the 20 editing places and cannot change anything.
There is no **Ask to edit** while Edit together is on, and the page says *View only: you can read this workbook but not
change it.* A viewer can comment if their rights allow it (see [Comments](./working-together.md#comments)). When their
rights change, the next stream check applies them within 30 seconds.

## Limits {#limits}

| Limit | Value | Over it |
|---|---|---|
| People who can save in one minute | 20 | The next person's change waits: *20 people are editing. You can read along; editing opens when someone stops.* The page tries again by itself (at most every 30 seconds) and sends the change when a place frees. Reading never takes a place |
| Changes waiting while offline | 2,000 ops | Typing turns read-only and what is typed is listed to copy. It becomes editable again when a write gets through; the queue then drains |
| Changes in one request | 500 ops and 100,000 cells | The request is refused and nothing in it is saved. A larger paste or fill is split into several requests within these limits |
| Cells one reply reports | 20,000 | The reply lists no cells and says to reload; the page reads the sheet again |
| How far behind a waiting change may be | 5,000 changes and 24 hours | The server refuses it as too old; the page shows *This change is based on an old state of the workbook. Reload and enter it again.* and lists it to copy |

If a change cannot reach the server, its text stays on screen and the page retries it (after 1, 2, 4, 8 and 16 seconds, then
every 30 seconds) with the same write id, so the server applies it at most once. After 5 seconds without a successful write,
the banner says *Offline. Your changes will be sent when you reconnect.* A failed read says *The sheet could not be
refreshed. Trying again.*

![The grid with the Offline banner and the value 1500 waiting in B3](/img/platform/sheets/edit-together-offline-light.png)

### Reload and close {#reload-and-close}

Your changes that the server has not answered are kept in this browser tab (browser session storage, up to 1 MB). If too
much cannot be stored, the page says *Some of your changes are only in this tab: they are not kept if this page reloads or
closes, because this browser cannot store them all.*

| You | What happens to changes not yet sent |
|---|---|
| Reload the page | They stay in this browser tab and are sent again with the same write id, while the server still keeps the state they were made on (under 5,000 changes behind and less than 24 hours old). If it does not, they are listed above the grid to copy with **Copy all** or **Discard** |
| Close the tab | They are lost. The browser asks before you leave the page while anything is unsent or kept |
| Sign out | They are cleared |

When you lose write access, the sheet turns read-only and says *You can no longer edit this workbook. Your last changes are
kept for you to copy.* The changes that did not reach the workbook are listed for you to copy, on the open sheet and for the
workbook's other sheet tabs:

![The read-only banner You can no longer edit this workbook. Your last changes are kept for you to copy., with 1 unsaved change B3: 1500 and the Copy all and Discard buttons](/img/platform/sheets/edit-together-kept-light.png)

When a change is based on a state that is too old, or the setting was turned off, the message says so (*This change is based
on an old state of the workbook. Reload and enter it again.* or *Editing together is off. Reload the page to continue.*) with
**Reload**, and the changes that did not reach the workbook are listed to copy. What you type meanwhile is added to the list
and not sent until you reload the page.

:::note Speed is not measured yet
How soon another person sees a change, with 20 people editing, is not measured yet. This page will state it once it is.
:::

<!-- T17: replace the note above with the measured speed numbers. -->

## Scheduled refresh while people edit together {#refresh}

A scheduled refresh or **Run now** keeps working while Edit together is on. It moves the workbook's shared refresh point and
does not change any cell anyone typed, take an editing place, or stop anyone's change. The person who runs it reads the new
data on their screen at once. Another open page re-opens its data tab when it hears the new point, and its open sheet tab
reads the new data again quietly, keeping its scroll, selection, an open cell editor and text that has not been sent; it
opens no other tab. A chart tab stays as it is. See [Scheduled refreshes](./refresh.md).

## Version history {#version-history}

Versions work as [Autosave and versions](./index.md#autosave-and-versions) describes, with one difference: while Edit
together is on, saves by anyone within 60 seconds share one version (before, only the same person's saves did). Version 1
is never merged into. The version keeps everyone who wrote in it as its authors, the person who made its first change
first; `authors` in the API lists them.

**File → Version history → Restore** writes the old document back as a new version labelled *Restored from vN*. The server
records a reset: every open page reads the workbook again, resyncs, empties its undo history, and its unsent changes are not
applied; when refused they are listed to copy. In edited-together mode the restore is sent against the revision the page
heard from the stream: when the workbook changed a moment ago the server answers `409 version_conflict`, the page reads the
workbook again and says *The workbook changed a moment ago. Check it and restore again.*, and the restore goes over nothing.
A restore is checked against the workspace limits and your access to the sources; if it fails, nothing is restored.

## Turn on Edit together {#turn-on}

**Edit together** is a workspace setting, **Off** by default. A workspace admin with `sheet:manage` opens it at **Manage →
Workspace settings → Egret Sheets**, sets **Edit together** to **On** and presses **Save limits**. Saving needs
`workspace:manage_members`, and the page sends `coedit` set to `"on"` with the other limits to
`PUT /api/v1/ws/{ws}/sheets/settings`.

![Workspace settings → Egret Sheets with the Edit together row set to Off](/img/platform/sheets/settings-edit-together-light.png)

The server refuses **On** while it keeps workbook documents at format 1 (`sheets.doc_schema = 1`): the page shows the
server's message *invalid input: Editing together needs document schema 2 (sheets.doc_schema)* and keeps your pick. The
default format is 2. See [Objects on a sheet](./objects.md) and
[Upgrade → Tables, pivots and charts stand on sheets](../../deploy-operate/upgrade.md#sheets-format-2).

### Order of an upgrade {#upgrade-order}

1. Upgrade every API server process first, with **Edit together** still **Off**. While it is **Off**, workbooks and streams
   behave exactly as with one editor at a time; an old server answers as before.
2. Set **Edit together** to **On** in each workspace once every server runs the new version.
3. Pages that were open when it is set to **On** hear the new mode on their next stream check (within 30 seconds) and switch
   to edited-together mode without a reload. Text that was waiting in the one-editor queue is handed to the edited-together
   queue with the same write id, on the revision it was typed on. When that revision is too old or not known, or the text
   itself was refused, the text is not sent and is listed in the kept list to copy.
4. To turn it off again, set **Off**. An open page returns to one-editor mode at its next stream check (within 30 seconds),
   where **Ask to edit**, **Take over** and **Done editing** are back. Changes that were waiting in the edited-together
   queue are not sent in one-editor mode: they go to the one-editor kept list with **Copy all** and **Discard**, and the
   banner says *Editing together was turned off. Changes that were not saved are listed below.* (only *Editing together was
   turned off.* when nothing was waiting). A write that reaches the server after the change is refused with `409
   coedit_off`: the page shows *Editing together is off. Reload the page to continue.* with **Reload** and lists the changes
   that did not reach the workbook for you to copy.

## Further reading

- [Work together in a workbook](./working-together.md): one editor at a time, the default
- [Editing and comments API](./collaboration-api.md)
- [Settings and limits](./settings.md)
