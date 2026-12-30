---
sidebar_position: 4.5
---

# Work together in a workbook

Several people can have a workbook open at the same time. One of them edits; the others follow the changes live and can ask
for a turn. This page covers who is editing, how to hand editing over, what happens to edits that could not be saved, and
comments and mentions.

:::note
**Edit together** is off by default, so this is how a workbook is edited: one person at a time. When a workspace admin turns
**Edit together** on, up to 20 people edit it together and no hand-over is needed; see [Edit together](./edit-together.md).
:::

## Who is editing {#who-is-editing}

You do not have to reserve a workbook. When nobody is editing, make your change: your first edit gives you control, and the
line under the toolbar says **You are editing**.

![The Budget 2027 workbook with You are editing and the Done editing button under the toolbar](/img/platform/sheets/sheets-edit-bar-you-light.png)

Control covers the whole workbook: its cells, formats, tabs, name and settings. The line tells you who has it:

| The line says | What it means |
|---|---|
| Nothing | Nobody is editing. Your first edit gives you control |
| **You are editing** | You have control. **Done editing** saves your changes and lets others edit |
| *Name* **is editing** | Someone else has control. The toolbar and menus are greyed out for you |
| **You are editing in another tab** | You opened the workbook twice. **Edit here** moves control to this tab |

Looking is not editing. Open any tab, scroll, or jump to a cell or a table with the name box: you do not get control, and you take it
from nobody. Each person has their own open tab. When you come back in the same browser, the workbook opens on the tab you looked at last.

You keep control while you work. It ends when you press **Done editing**, close the workbook, hand it over, or do nothing for
10 minutes with everything saved. If your browser or computer stops, others can edit after about a minute.

If you type in a cell while someone else is editing, the text stays in the cell editor and is not saved. Press Esc to drop it,
or keep it open and ask to edit.

## Ask for and hand over editing {#hand-over}

### Ask to edit

1. Press **Ask to edit** next to the name of the person who is editing.
2. The line says **Waiting for** *name* **to answer**. **Cancel** takes your request back.
3. When they agree, your screen loads their latest changes and says **You are editing**.

![Linh Tran is editing, with the Ask to edit button; the toolbar buttons are greyed out](/img/platform/sheets/sheets-ask-to-edit-light.png)

If they have not answered after a minute and have changed nothing for 5 minutes, control passes to you without an answer.

### Answer a request

When someone asks, a line with their name appears under **You are editing**:

- **Give control** saves your changes, the text in an open cell included, and hands the workbook over. You can read on, and ask
  for it back.
- **Keep editing** refuses the request. They can ask again.

![Minh Pham asks to edit, with the buttons Give control and Keep editing](/img/platform/sheets/sheets-edit-request-light.png)

### Take over

The person who created the workbook, and anyone with `sheet:manage`, see **Take over** instead of **Ask to edit** when they can
edit the workbook. After you confirm, the person who is editing has up to 10 seconds to save; then you have control.

![The dialog Take over from Minh Pham?, which says they get a few seconds to save, with Cancel and Take over](/img/platform/sheets/sheets-take-over-light.png)

If someone takes over from you, Egret saves what it can. Anything that did not get through is listed under
[Unsaved changes](#unsaved-changes).

## Follow changes live {#live}

While someone else edits a sheet tab, their changes appear on your screen about a second after they are saved. You do not need
to reload, and your scroll position stays where it is.

- You see your own data. A change is read again with your access, so row filters and column masks still apply to you.
- When rows, columns or tabs are added, moved or deleted, or a connected table is sorted or filtered, your screen opens the tab again and keeps your place.
- If the person editing deletes the tab you are reading, the next tab opens.
- If the live connection drops, it reconnects by itself.

## Unsaved changes {#unsaved-changes}

Edits can fail to reach the server, for example when the connection drops or someone takes over while you are offline. Egret
keeps them in your browser tab and lists them above the grid when you are back on that sheet tab:

![Unsaved changes: Budget!C4: 900 (now: 800) and Budget!D4: 990 (now: 950), with Reapply, Copy all and Discard](/img/platform/sheets/sheets-unsaved-list-light.png)

Each line shows the cell, what you typed and, after **now:**, what the cell holds at the moment.

| Button | What it does |
|---|---|
| **Reapply** | Types the listed changes in again. They replace what the cells hold now |
| **Copy all** | Copies the whole list as text, one cell per line |
| **Discard** | Asks first, then drops the list for good |

**Reapply** is missing when it could write to the wrong place, and the list says why: rows, columns or tabs changed since you
typed, a formula names a tab that is gone, a move or insert may already have been saved, or someone else is editing. Use
**Copy all** and enter the changes again.

:::warning
The list belongs to one browser tab. It survives a reload of the page. It is gone when you close the tab or sign out, and it is
not kept when it is over 1 MB.
:::

## Comments {#comments}

A comment sits on a cell or a row of a sheet tab, or on a [row of a table](#row-comments). You can comment without having control, also while someone else is editing.
You need `sheet:comment` or write access to the workbook.

The **Comments** button at the end of the title row opens the panel and shows the number of open threads. A small triangle in
the corner of a cell or a row number marks a comment.

![The Comments panel beside the grid: the box for a new comment on Budget!C5, and an open thread where Linh Tran mentions Minh Pham and gets a reply; cell C5 has a triangle in its corner](/img/platform/sheets/sheets-comments-light.png)

### Write a comment {#write-a-comment}

1. Select a cell and press Ctrl+Alt+M (⌘⌥M on a Mac), or right-click the cell or a row number and choose **Add comment**.
2. Type the comment. The line **On** *address* says where it goes.
3. To mention someone, type `@` and pick a name. The list holds only people who can open the workbook.
4. Press **Comment** or Ctrl+Enter.

Everyone who can open the workbook can read the comment.

### Answer and finish a thread {#threads}

| To | Do this | Who can |
|---|---|---|
| Answer | Type under the thread and press **Reply** | Anyone who can comment |
| Finish a thread | Press **Resolve**. It moves to **Resolved** and its triangle goes; **Reopen** brings it back | The person who started it, anyone who can edit the workbook, and its creator |
| Correct a comment | Press **Edit** under it | Its author |
| Remove a comment | Press **Delete** under it and confirm | Its author, the workbook's creator, and anyone with `sheet:manage` |

Press the address above a thread to go to its cell.

### When the cell moves or goes {#comments-follow-cells}

A comment follows its cell. When someone inserts, deletes or moves rows, columns or cells, the triangle and the address move too, for
everyone.

When the cell itself goes, the comment stays. It moves to **Detached**, without a triangle, and says what happened:

| The thread says | What happened |
|---|---|
| **Cell deleted (was B4)**, **Row deleted (was row 4)** | The row or column was deleted |
| **Cell overwritten (was B4)** | Other cells were moved onto it |
| **Tab deleted (was B4)** | The sheet tab was deleted |
| **Not in this version (was B4)** | An older version was restored that does not have the place |

You can still answer and resolve a detached thread. Undoing the change to the rows, columns or cells puts the comment back on its cell.

![The Detached list in the Comments panel: a thread headed Cell deleted (was C4), with the buttons Resolve, Edit, Delete and Reply](/img/platform/sheets/sheets-comment-detached-light.png)

## Comments on rows of a table {#row-comments}

You can comment on a row of a [connected table](./connected-tables.md), also when the table fills its sheet. The
comment stays with its row through sorting, filtering and refreshes.

![A comment on the row with order_id 1003 of the Orders table: the row has a triangle, and the Comments panel shows Rows of Orders, the row key and the thread](/img/platform/sheets/sheets-connected-row-comment-light.png)

1. Right-click a cell of the row and choose **Comment on this row**, or select the cell and press Ctrl+Alt+M (⌘⌥M on a Mac).
2. The first time, someone who can edit the workbook chooses the **row key**: one to four columns that together name one row, such
   as `order_id`. Press **Save row key**.
3. Type the comment and press **Comment**.

**Change row key** in the panel sets another key. It is for new comments only; older ones keep the key they were made with.

:::warning The key must be unique in the whole table
Egret checks only the rows you see. If two rows of the whole table share a key, a person who sees the other row can read the comment.
:::

- Only people who see the row can read its comments. If a row filter hides it from you, or it is deleted, you do not see them.
- A key column must hold whole numbers, text, dates or UUIDs, and you must not see it masked.
- If a key column is masked for you, you can neither read nor write comments on rows of that table.
- A row with an empty key value takes no comments.
- The source must be on Trino.

On a sheet with a table, **Rows of** *table* and **Cells** at the top of the panel switch between the two kinds of comments. The
[API page](./collaboration-api.md#comments-on-table-rows) has the full rules.

## Mentions {#mentions}

A comment can mention people. When someone mentions you, a **Mentions** button with the number of unread mentions appears on the
**Sheets** page. The list says who mentioned you and in which workbook. Click an entry to open the workbook at that comment; this
also marks the mention as read.

![The Mentions list on the Sheets page with one unread entry: Linh Tran mentioned you in Budget 2027](/img/platform/sheets/sheets-mentions-light.png)

You can also get a mail; see [Mention mail](./collaboration-api.md#mention-mail).

## What view-only people can do {#view-only}

A workbook you can read but not change says **View only**. You can:

- see who is editing and follow their changes live;
- read comments and open your mentions;
- write comments and answer them, if you have `sheet:comment` (viewers have it by default);
- select, copy, zoom and move between tabs.

You do not see **Ask to edit** or **Take over**. To edit, ask the owner for write access; see
[Permissions](./index.md#permissions).

![A view-only workbook: Minh Pham is editing, without a button, above View only: you can read this workbook but not change it.](/img/platform/sheets/sheets-edit-bar-viewer-light.png)

## Further reading

- [Editing and comments API](./collaboration-api.md)
- [Sheet tabs](./sheet-tabs.md)
