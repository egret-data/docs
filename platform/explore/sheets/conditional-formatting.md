---
sidebar_position: 4.1
---

# Conditional formatting and alternating colours

**Conditional formatting** colours cells by their value: late orders in red, sales above target in green, or a scale from the lowest
to the highest number. **Alternating colours** give the rows of a range two colours in turn, so that wide rows are easier to follow.

![The sheet Sales with three rules in the Conditional formatting panel: E2:E7 is exactly "Late" in bold red, D2:D7 where =$D2\<$C2 is true in light red, and D2:D7 is greater than 50,000 in green with the note Later rules stop here](/img/platform/sheets/sheets-cond-rules-light.png)

![The same sheet and panel in the dark theme](/img/platform/sheets/sheets-cond-rules-dark.png)

## Add a rule {#add-a-rule}

You need to be able to change the workbook.

1. Select the cells to colour.
2. Go to **Format → Conditional formatting**. The panel opens on the right.
3. Press **Add rule**. **Cells** holds your selection; type several ranges with commas, such as `D2:D7, F2:F7`.
4. Choose a **Condition** and fill in its value.
5. Choose the **Format**: bold, italic, underline, strikethrough, **Text** colour and **Fill** colour.
6. Press **Save rule**.

![The form New rule: Cells D2:D7, Condition Number is greater than, Value 50000, the Format buttons with a light red fill, the box Stop here, Cancel and Save rule](/img/platform/sheets/sheets-cond-rule-form-light.png)

**Undo** takes the rule away again. When something in the form is not right, the reason stands under the field and nothing changes.

### Conditions

| Condition | Matches |
|---|---|
| **Number is greater than**, **is at least**, **is less than**, **is at most**, **is equal to**, **is not equal to**, **is between**, **is not between** | Numbers and dates, never text or empty cells. Both ends of *between* count |
| **Text contains**, **does not contain**, **starts with**, **ends with**, **is exactly** | Text, in capitals or not. `*` and `?` are ordinary characters |
| **Is empty**, **Is not empty** | Cells without or with a value. A space is a value |
| **Custom formula** | Cells for which the formula gives `TRUE` or a number other than 0. Only for cells of the sheet |
| **Colour scale** | Every number, with a colour between the **First colour** and the **Last colour** |

### Colour scales

Each end of a scale is the **Lowest value** or **Highest value**, a **Number**, a **Percent** of the way between the two, or a
**Percentile**. Tick **Use a middle colour** for a third colour in between.

### Custom formulas {#custom-formulas}

Write the formula for the first cell of the range. It moves along for the other cells, as a copied formula does: for the range
`D2:D7`, `=$D2<$C2` compares each row's own two cells. Use `$` before the column letter to colour a whole row by one column, for
example `=$E2="Late"` on `A2:E7`.

A formula cannot read a table (`Orders[Total]`) or use a function that sheets do not have. Point it at a cell that reads the table.
[More about formulas in rules](./collaboration-api.md#custom-formulas-in-rules).

## Order of rules {#order}

Rules run from top to bottom, and **the first one that matches wins**. Two rules can both apply when they set different things: one the
bold, another the fill. Tick **Stop here** to skip the later rules for the cells a rule matches.

A new rule goes last. To move a rule, drag it by its handle or press **Move up** or **Move down**. **Edit rule** changes it, and **Delete
rule** removes it; **Undo** beside *Rule deleted.* puts that rule back.

A rule shows over the cell's own fill and font, and those show over alternating colours. Rules move with cells when you insert, delete or
move rows and columns. Copy, paste and fill do not copy them.

## Rules for a connected table {#tables}

Every [table on the sheet](./objects.md) has rules of its own. Choose the table under **Rules for**, then tick **Columns** instead of typing
cells. The colours stay with the rows when you sort, filter or scroll.

![The table Orders with a white to green colour scale on Total and the status O in bold amber; the panel has Orders under Rules for and its two rules](/img/platform/sheets/sheets-cond-table-light.png)

A table takes no custom formula and no percentile. Add a [calculated column](./formulas.md) and colour that.

You need read access to the table's source. Without it the panel says *You do not have access to this table's source, so its rules are not
shown.*

## Alternating colours {#alternating-colours}

1. Select the cells, with their header row.
2. Go to **Format → Alternating colours…**.
3. Pick one of the six sets of **Colours**, or change **Header**, **First** and **Second** yourself. The sample on the right follows.
4. Untick **The first row is a header** when the range has none.
5. Press **Apply**.

![The dialog Alternating colours: Cells A1:E7, six sets of colours with the blue one chosen, the first row is a header, the colours Header, First and Second, and a sample](/img/platform/sheets/sheets-bands-dialog-light.png)

![The sales table with a blue header and rows in white and light blue in turn](/img/platform/sheets/sheets-bands-light.png)

To change or remove the colours, select any cell in the range and open the dialog again: it has **Remove** then. Two ranges cannot share a
cell; the dialog says which cells already have colours. Alternating colours are for cells of the sheet: with a table selected the menu item
is greyed out.

## Who sees which colours {#who-sees-what}

:::warning Rules are visible to everyone who can open the workbook
That includes the numbers, text and formulas in them. Do not type a confidential number into a rule.
:::

**Two people may see different colours.** Colours come from the values each person may see, so a row filter changes the ends of a colour
scale. A rule that cannot run for you colours nothing and says why under its name; the values are not affected:

| The panel says | Meaning |
|---|---|
| *Not shown: it reads a column that is masked for you.* | The colour would tell you about a value you may not see |
| *Not shown: a source it reads is not available to you now.* | You may not read the source, or it did not answer |
| *Not shown: this rule takes too long to calculate here.* | The formula reads too much. Give it a smaller range |
| *Not shown: its formula could not be calculated.* | It gives an error in every cell |

People who can only read the workbook, and everyone on a phone, can open the panel and read the rules but not change them.

![The rules on a phone: the panel is a sheet over the lower half of the screen and says Open this workbook on a wider screen to do this](/img/platform/sheets/sheets-cond-rules-390.png)

## Excel files

An Excel file of the sheet keeps its rules, and alternating colours as fills. An import keeps the rules Egret has. See
[Rules in an Excel file](./import-export.md#rules-in-an-excel-file).

## Limits

| Limit | Value |
|---|---|
| Rules on a sheet, and on each table | 100 |
| Rules with a custom formula on a sheet | 10 |
| Ranges or columns in one rule | 20 |
| Length of a text or formula | 255 characters |
| Ranges with alternating colours on a sheet | 20 |

## Further reading

- [Sheet tabs](./sheet-tabs.md)
- [Objects on a sheet](./objects.md)
- [Import and export](./import-export.md)
- [Rules in the API](./collaboration-api.md#conditional-formatting)
