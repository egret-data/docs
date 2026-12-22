---
sidebar_position: 3
---

# Functions reference

The functions Egret Sheets supports, by category. **Data** means the function works in a calculated column on a data tab
(it runs on the query engine); **Sheet** means it works in a sheet-tab cell. A formula that calls any other function shows
`#NAME?` with *Egret does not support … yet*, even when Excel has the function.

The same list feeds autocomplete and the argument help in the formula editor. Over the API it is
`GET /api/v1/ws/{ws}/sheets/functions` (needs `sheet:read`).

<!-- TODO(B2): spec §8.3 generates this page from the Rust registry (gen-function-docs) with a drift test; the generator is
not built yet. This copy is written by hand from egret_sheets_formula::registry at feat/r5-sheets-s2-b4 6626bef81, and the
Data column from the compiler on the same commit. Regenerate when the generator lands. -->

See [Formulas and calculated columns](./formulas.md) for the syntax and the rules on data tabs.

## Math

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| SUM | `SUM(value1, [value2], …)` | Adds numbers. On data tabs also takes a whole column such as `Sales[Revenue]` | Yes | Yes |
| AVERAGE | `AVERAGE(value1, [value2], …)` | Average of the numbers | Yes | Yes |
| MIN | `MIN(value1, [value2], …)` | Smallest number | Yes | Yes |
| MAX | `MAX(value1, [value2], …)` | Largest number | Yes | Yes |
| COUNT | `COUNT(value1, [value2], …)` | Counts numbers | Yes | Yes |
| COUNTA | `COUNTA(value1, [value2], …)` | Counts values that are not empty | Yes | Yes |
| ROUND | `ROUND(number, digits)` | Rounds half away from zero | Yes | Yes |
| ROUNDUP | `ROUNDUP(number, digits)` | Rounds away from zero | Yes | Yes |
| ROUNDDOWN | `ROUNDDOWN(number, digits)` | Rounds toward zero | Yes | Yes |
| INT | `INT(number)` | Rounds down to the nearest integer | Yes | Yes |
| ABS | `ABS(number)` | Absolute value | Yes | Yes |
| MOD | `MOD(number, divisor)` | Remainder with the sign of the divisor | Yes | Yes |

## Logic

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| IF | `IF(condition, then, [else])` | Returns one value if the condition is true, another if not. Only the branch taken can raise an error | Yes | Yes |
| IFS | `IFS(condition1, value1, [condition2, value2], …)` | Returns the value of the first true condition | Yes | Yes |
| IFERROR | `IFERROR(value, value_if_error)` | Replaces any error with another value | Yes | Yes |
| IFNA | `IFNA(value, value_if_na)` | Replaces `#N/A` with another value | Yes | Yes |
| AND | `AND(logical1, [logical2], …)` | True when every argument is true | Yes | Yes |
| OR | `OR(logical1, [logical2], …)` | True when any argument is true | Yes | Yes |
| NOT | `NOT(logical)` | Reverses true and false | Yes | Yes |
| SWITCH | `SWITCH(expression, value1, result1, [value2, result2], …, [default])` | Matches a value against a list | Yes | Yes |

## Text

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| LEFT | `LEFT(text, [count])` | First characters of a text | Yes | Yes |
| RIGHT | `RIGHT(text, [count])` | Last characters of a text | Yes | Yes |
| MID | `MID(text, start, count)` | Characters from the middle of a text | Yes | Yes |
| LEN | `LEN(text)` | Number of characters | Yes | Yes |
| TRIM | `TRIM(text)` | Removes extra spaces | Yes | Yes |
| UPPER | `UPPER(text)` | Upper case | Yes | Yes |
| LOWER | `LOWER(text)` | Lower case | Yes | Yes |
| PROPER | `PROPER(text)` | Capitalises each word | Not yet | Yes |
| CONCAT | `CONCAT(text1, [text2], …)` | Joins texts | Yes | Yes |
| CONCATENATE | `CONCATENATE(text1, [text2], …)` | Joins texts | Yes | Yes |
| TEXTJOIN | `TEXTJOIN(delimiter, ignore_empty, text1, [text2], …)` | Joins texts with a delimiter | Not yet | Yes |
| SUBSTITUTE | `SUBSTITUTE(text, old, new, [instance])` | Replaces text | Not yet | Yes |
| FIND | `FIND(find, within, [start])` | Position of a text, case-sensitive | Not yet | Yes |
| SEARCH | `SEARCH(find, within, [start])` | Position of a text, ignoring case; supports `*`, `?`, `~` | Not yet | Yes |
| TEXT | `TEXT(value, format)` | Formats a value as text. On data tabs only the codes listed in [Rules on data tabs](./formulas.md#rules-on-data-tabs) | Yes | Yes |
| VALUE | `VALUE(text)` | Converts text to a number | Not yet | Yes |

## Date

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| DATE | `DATE(year, month, day)` | Builds a date | Not yet | Yes |
| YEAR | `YEAR(date)` | Year of a date | Yes | Yes |
| MONTH | `MONTH(date)` | Month of a date | Yes | Yes |
| DAY | `DAY(date)` | Day of a date | Yes | Yes |
| TODAY | `TODAY()` | Today's date in the workspace time zone. On data tabs: the session's read time | Yes | Yes |
| NOW | `NOW()` | Current date and time. On data tabs: the session's read time | Yes | Yes |
| EOMONTH | `EOMONTH(date, months)` | Last day of the month, some months away | Not yet | Yes |
| EDATE | `EDATE(date, months)` | The same day, some months away | Not yet | Yes |
| DATEDIF | `DATEDIF(start, end, unit)` | Difference between dates; `unit` is Y, M, D, MD, YM or YD | Not yet | Yes |
| WEEKDAY | `WEEKDAY(date, [type])` | Day of the week as a number; `type` is 1, 2, 3 or 11 to 17 | Not yet | Yes |
| DAYS | `DAYS(end, start)` | Days between two dates | Not yet | Yes |

## Lookup

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| XLOOKUP | `XLOOKUP(lookup, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])` | Finds a value and returns the matching one | Exact match against another data tab | Yes |
| VLOOKUP | `VLOOKUP(lookup, table, column, [approximate])` | Looks down the first column | Only as `VLOOKUP(x, T[k], 1, FALSE)`: exact match, column 1 | Yes |
| INDEX | `INDEX(range, row, [column])` | Value at a position | Only as `INDEX(T[c], MATCH(x, T[k], 0))` | Yes |
| MATCH | `MATCH(lookup, range, [type])` | Position of a value | Only inside `INDEX` | Yes |

## Conditional aggregates

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| SUMIF | `SUMIF(range, criteria, [sum_range])` | Adds values that meet a condition | Yes | Yes |
| SUMIFS | `SUMIFS(sum_range, criteria_range1, criteria1, …)` | Adds values that meet all conditions | Yes | Yes |
| COUNTIF | `COUNTIF(range, criteria)` | Counts values that meet a condition | Yes | Yes |
| COUNTIFS | `COUNTIFS(criteria_range1, criteria1, …)` | Counts rows that meet all conditions | Yes | Yes |
| AVERAGEIF | `AVERAGEIF(range, criteria, [average_range])` | Averages values that meet a condition | Yes | Yes |
| AVERAGEIFS | `AVERAGEIFS(average_range, criteria_range1, criteria1, …)` | Averages values that meet all conditions | Yes | Yes |
| MINIFS | `MINIFS(min_range, criteria_range1, criteria1, …)` | Smallest value that meets all conditions | Yes | Yes |
| MAXIFS | `MAXIFS(max_range, criteria_range1, criteria1, …)` | Largest value that meets all conditions | Yes | Yes |

On a sheet tab the ranges can be data-tab columns, for example `SUMIFS(Sales[Revenue], Sales[Region], B2)`; see
[Data tabs in sheet-tab formulas](./formulas.md#data-tabs-in-sheet-tab-formulas).

## Information

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| ISBLANK | `ISBLANK(value)` | True when the value is empty | Yes | Yes |
| ISNUMBER | `ISNUMBER(value)` | True when the value is a number | Yes | Yes |
| ISTEXT | `ISTEXT(value)` | True when the value is text | Yes | Yes |
| ISERROR | `ISERROR(value)` | True when the value is any error | Yes | Yes |
| ISNA | `ISNA(value)` | True when the value is `#N/A` | Yes | Yes |

## Functions that are refused

Functions that reach outside the workbook or that are dynamic are not supported on either kind of tab and give
`#NAME?`: `WEBSERVICE`, `FILTERXML`, `HYPERLINK`, `INFO`, `CELL`, `INDIRECT`, `OFFSET`, `RTD`, `CALL`, `REGISTER.ID`,
`IMAGE`, and the dynamic array functions `FILTER`, `SORT`, `UNIQUE`, `SEQUENCE`, `LET` and `LAMBDA`.

## Further reading

- [Formulas and calculated columns](./formulas.md)
- [Sheet tabs](./sheet-tabs.md)
