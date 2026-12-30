---
sidebar_position: 3
---

# Functions reference

Egret Sheets supports 330 functions, listed below by category. **Data** means the function also works in a calculated
column on a data tab (it runs on the query engine); **Sheet** means it works in a sheet-tab cell. 64 functions work on
both kinds of tab; the other 266 work in sheet-tab cells only. A formula that calls any other function shows `#NAME?`
with *Egret does not support … yet*, even when Excel has the function.

The same list feeds autocomplete and the argument help in the formula editor. Over the API it is
`GET /api/v1/ws/{ws}/sheets/functions` (needs `sheet:read`).

See [Formulas and calculated columns](./formulas.md) for the syntax and the rules on data tabs.

## What you will notice

Egret aims to give the same results as Excel. These are the places where you may see something different, or where
Egret declines to calculate rather than show a wrong value:

- **Numbers joined to text use 15 significant digits, as in Excel.** `=1/3&""` gives `0.333333333333333`.
- **`TEXT` rounds halves away from zero.** `=TEXT(2.5, "0")` gives `3` and `=TEXT(-2.5, "0")` gives `-3`.
- **Fraction number formats are not shown as fractions yet.** A cell formatted as `# ?/?` shows the plain number (for
  example `0.5`), in the grid and when you copy it. `TEXT` with a fraction format shows `#VALUE!` and a sentence that
  suggests a decimal format such as `0.00`; `TEXT` with a fraction format taken from another cell shows `#VALUE!` with
  the same sentence when the `TEXT` call is the whole formula or joined with `&`, and without the sentence when it is
  inside another function such as `IF`.
- **Dates before 1 March 1900 are one day apart from Excel.** Excel counts a 29 February 1900 that never existed, so
  the same date number shows a date one day earlier in Egret for dates before March 1900. Later dates are the same.
- **On a data tab, a calculated column writes numbers as text with at most 10 decimals.** When a calculated column
  turns a number into text (for example with `&` or `CONCAT`), `1/3` becomes `0.3333333333` (Excel shows
  `0.333333333333333`), `0.00000000001` becomes `0`, and `1E20` becomes `100000000000000000000`. Sheet tabs use 15
  digits as above.
- **Some argument shapes are refused.** When a supported function is called in a way Egret cannot yet match Excel on,
  the cell shows `#VALUE!` with a sentence that says what to change. For example `MINA` and `MAXA` take ranges such
  as `A1:A5` but not a single cell such as `A1`; `NPV` takes numbers, cells and ranges; `ROWS` and `COLUMNS`
  need a range rather than a typed value; `XLOOKUP` needs a range rather than a typed value or array.
- **Inverse gamma and chi-squared with a huge shape show `#NUM!`.** `GAMMA.INV` and `GAMMAINV` with an alpha above
  1,000,000, and `CHISQ.INV`, `CHISQ.INV.RT` and `CHIINV` with more than 2,000,000 degrees of freedom, show `#NUM!`
  where Excel gives a number. When the function is the result of the formula and the shape is typed, the cell also
  shows a sentence; inside `IFERROR` the formula goes on with the fallback value. `CHISQ.INV(0, df)` and
  `CHISQ.INV.RT(1, df)` still give 0.
- **Very large or open-ended ranges are refused.** A formula that covers more than 4,194,304 cells, or a range built
  by another formula, shows `#VALUE!` with a sentence. A calculation that would take too long shows `#NUM!` with a
  sentence.
- **Functions Egret does not support** show `#NAME?` with *Egret does not support … yet*. They are listed at the end
  of this page.

## Math

67 functions, 12 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| SUM | `SUM(value1, [value2], …)` | Adds numbers. On data tabs also takes a whole column such as Sales[Revenue] | Yes | Yes |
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
| PI | `PI()` | The number pi, 3.14159265358979 | No | Yes |
| SIGN | `SIGN(number)` | 1 for a positive number, -1 for a negative one, 0 for zero | No | Yes |
| SQRT | `SQRT(number)` | The positive square root | No | Yes |
| SQRTPI | `SQRTPI(number)` | The square root of the number times pi | No | Yes |
| POWER | `POWER(number, power)` | The number raised to a power | No | Yes |
| EXP | `EXP(number)` | e raised to the power of the number | No | Yes |
| LN | `LN(number)` | The natural logarithm | No | Yes |
| LOG | `LOG(number, [base])` | The logarithm to a base, 10 when left out | No | Yes |
| LOG10 | `LOG10(number)` | The base-10 logarithm | No | Yes |
| TRUNC | `TRUNC(number, [digits])` | The number cut to a number of decimal places, without rounding | No | Yes |
| EVEN | `EVEN(number)` | The number rounded away from zero to the next even integer | No | Yes |
| ODD | `ODD(number)` | The number rounded away from zero to the next odd integer | No | Yes |
| QUOTIENT | `QUOTIENT(numerator, denominator)` | The integer part of a division | No | Yes |
| PRODUCT | `PRODUCT(number1, [number2], ...)` | All the numbers multiplied together | No | Yes |
| SUMSQ | `SUMSQ(number1, [number2], ...)` | The sum of the squares of the numbers | No | Yes |
| GCD | `GCD(number1, [number2], ...)` | The greatest common divisor of whole numbers | No | Yes |
| FACT | `FACT(number)` | The factorial of a number: 1*2*3*…*number | No | Yes |
| FACTDOUBLE | `FACTDOUBLE(number)` | The double factorial: number*(number-2)*(number-4)*… | No | Yes |
| COMBIN | `COMBIN(number, number_chosen)` | How many groups of a size can be chosen from a number of items, order ignored | No | Yes |
| COMBINA | `COMBINA(number, number_chosen)` | How many groups of a size can be chosen from a number of items, repeats allowed | No | Yes |
| DEGREES | `DEGREES(angle)` | Radians converted to degrees | No | Yes |
| RADIANS | `RADIANS(angle)` | Degrees converted to radians | No | Yes |
| SIN | `SIN(number)` | The sine of an angle | No | Yes |
| COS | `COS(number)` | The cosine of an angle | No | Yes |
| TAN | `TAN(number)` | The tangent of an angle | No | Yes |
| COT | `COT(number)` | The cotangent of an angle | No | Yes |
| SEC | `SEC(number)` | The secant of an angle | No | Yes |
| CSC | `CSC(number)` | The cosecant of an angle | No | Yes |
| SINH | `SINH(number)` | The hyperbolic sine of a number | No | Yes |
| COSH | `COSH(number)` | The hyperbolic cosine of a number | No | Yes |
| TANH | `TANH(number)` | The hyperbolic tangent of a number | No | Yes |
| COTH | `COTH(number)` | The hyperbolic cotangent of a number | No | Yes |
| SECH | `SECH(number)` | The hyperbolic secant of a number | No | Yes |
| CSCH | `CSCH(number)` | The hyperbolic cosecant of a number | No | Yes |
| ASIN | `ASIN(number)` | The arcsine in radians, from -pi/2 to pi/2 | No | Yes |
| ACOS | `ACOS(number)` | The arccosine in radians, from 0 to pi | No | Yes |
| ATAN | `ATAN(number)` | The arctangent in radians, from -pi/2 to pi/2 | No | Yes |
| ATAN2 | `ATAN2(x_num, y_num)` | The angle of the point (x, y) from the x-axis, in radians | No | Yes |
| ACOT | `ACOT(number)` | The arccotangent in radians, from 0 to pi | No | Yes |
| ASINH | `ASINH(number)` | The inverse hyperbolic sine | No | Yes |
| ACOSH | `ACOSH(number)` | The inverse hyperbolic cosine | No | Yes |
| ATANH | `ATANH(number)` | The inverse hyperbolic tangent | No | Yes |
| ACOTH | `ACOTH(number)` | The inverse hyperbolic cotangent | No | Yes |
| CEILING | `CEILING(number, significance)` | Rounds the number up, away from zero, to a multiple of significance | No | Yes |
| CEILING.MATH | `CEILING.MATH(number, [significance], [mode])` | Rounds the number up to the nearest integer or multiple of significance | No | Yes |
| CEILING.PRECISE | `CEILING.PRECISE(number, [significance])` | Rounds the number up to a multiple of significance, whatever the signs | No | Yes |
| ISO.CEILING | `ISO.CEILING(number, [significance])` | Rounds the number up to a multiple of significance, whatever the signs | No | Yes |
| FLOOR | `FLOOR(number, significance)` | Rounds the number down, toward zero, to a multiple of significance | No | Yes |
| FLOOR.MATH | `FLOOR.MATH(number, [significance], [mode])` | Rounds the number down to the nearest integer or multiple of significance | No | Yes |
| FLOOR.PRECISE | `FLOOR.PRECISE(number, [significance])` | Rounds the number down to a multiple of significance, whatever the signs | No | Yes |
| MROUND | `MROUND(number, multiple)` | Rounds the number to the nearest multiple | No | Yes |
| BASE | `BASE(number, radix, [min_length])` | Writes a whole number in another base as text | No | Yes |
| ROMAN | `ROMAN(number, [form])` | Writes a number from 0 to 3999 in Roman numerals | No | Yes |
| MULTINOMIAL | `MULTINOMIAL(number1, [number2], ...)` | The factorial of the sum divided by the product of the factorials | No | Yes |
| SUMPRODUCT | `SUMPRODUCT(array1, [array2], ...)` | Multiplies matching items of the arrays and adds up the products | No | Yes |

## Logic

11 functions, 8 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| IF | `IF(condition, then, [else])` | Returns one value if the condition is true, another if not. Only the branch taken can raise an error | Yes | Yes |
| IFS | `IFS(condition1, value1, [condition2, value2], …)` | Returns the value of the first true condition | Yes | Yes |
| IFERROR | `IFERROR(value, value_if_error)` | Replaces any error with another value | Yes | Yes |
| IFNA | `IFNA(value, value_if_na)` | Replaces #N/A with another value | Yes | Yes |
| AND | `AND(logical1, [logical2], …)` | True when every argument is true | Yes | Yes |
| OR | `OR(logical1, [logical2], …)` | True when any argument is true | Yes | Yes |
| NOT | `NOT(logical)` | Reverses true and false | Yes | Yes |
| SWITCH | `SWITCH(expression, value1, result1, [value2, result2], …, [default])` | Matches a value against a list | Yes | Yes |
| TRUE | `TRUE()` | The logical value TRUE | No | Yes |
| FALSE | `FALSE()` | The logical value FALSE | No | Yes |
| XOR | `XOR(logical1, [logical2], ...)` | True when an odd number of the values are true | No | Yes |

## Text

26 functions, 16 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| LEFT | `LEFT(text, [count])` | First characters of a text | Yes | Yes |
| RIGHT | `RIGHT(text, [count])` | Last characters of a text | Yes | Yes |
| MID | `MID(text, start, count)` | Characters from the middle of a text | Yes | Yes |
| LEN | `LEN(text)` | Number of characters | Yes | Yes |
| TRIM | `TRIM(text)` | Removes extra spaces | Yes | Yes |
| UPPER | `UPPER(text)` | Upper case | Yes | Yes |
| LOWER | `LOWER(text)` | Lower case | Yes | Yes |
| PROPER | `PROPER(text)` | Capitalises each word | Yes | Yes |
| CONCAT | `CONCAT(text1, [text2], …)` | Joins texts | Yes | Yes |
| CONCATENATE | `CONCATENATE(text1, [text2], …)` | Joins texts | Yes | Yes |
| TEXTJOIN | `TEXTJOIN(delimiter, ignore_empty, text1, [text2], …)` | Joins texts with a delimiter. On data tabs joins row values only | Yes | Yes |
| SUBSTITUTE | `SUBSTITUTE(text, old, new, [instance])` | Replaces text | Yes | Yes |
| FIND | `FIND(find, within, [start])` | Position of a text, case-sensitive | Yes | Yes |
| SEARCH | `SEARCH(find, within, [start])` | Position of a text, ignoring case; supports * ? ~ | Yes | Yes |
| TEXT | `TEXT(value, format)` | Formats a value as text. Other format codes work on sheet tabs only | Yes | Yes |
| VALUE | `VALUE(text)` | Converts text to a number | Yes | Yes |
| EXACT | `EXACT(text1, text2)` | True when two texts are the same, upper and lower case included | No | Yes |
| T | `T(value)` | The value when it is text, otherwise empty text | No | Yes |
| UNICHAR | `UNICHAR(number)` | The character with a Unicode code point | No | Yes |
| UNICODE | `UNICODE(text)` | The Unicode code point of the first character | No | Yes |
| CLEAN | `CLEAN(text)` | The text without its non-printing characters (codes 0 to 31) | No | Yes |
| REPT | `REPT(text, number_times)` | Repeats the text a number of times | No | Yes |
| REPLACE | `REPLACE(old_text, start_num, num_chars, new_text)` | Replaces part of the text, chosen by position, with new text | No | Yes |
| CHAR | `CHAR(number)` | The character with this code, 1 to 255, in the Windows character set | No | Yes |
| CODE | `CODE(text)` | The code of the first character, in the Windows character set | No | Yes |
| ENCODEURL | `ENCODEURL(text)` | The text with URL-unsafe characters percent-encoded | No | Yes |

On data tabs `TEXT` takes only the format codes listed in [Rules on data tabs](./formulas.md#rules-on-data-tabs).

## Date

24 functions, 11 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| DATE | `DATE(year, month, day)` | Builds a date | Yes | Yes |
| YEAR | `YEAR(date)` | Year of a date | Yes | Yes |
| MONTH | `MONTH(date)` | Month of a date | Yes | Yes |
| DAY | `DAY(date)` | Day of a date | Yes | Yes |
| TODAY | `TODAY()` | Today's date in the workspace time zone. On data tabs: the session read time | Yes | Yes |
| NOW | `NOW()` | Current date and time. On data tabs: the session read time | Yes | Yes |
| EOMONTH | `EOMONTH(date, months)` | Last day of the month, some months away | Yes | Yes |
| EDATE | `EDATE(date, months)` | The same day, some months away | Yes | Yes |
| DATEDIF | `DATEDIF(start, end, unit)` | Difference between dates | Yes | Yes |
| WEEKDAY | `WEEKDAY(date, [type])` | Day of the week as a number | Yes | Yes |
| DAYS | `DAYS(end, start)` | Days between two dates | Yes | Yes |
| TIME | `TIME(hour, minute, second)` | A time of day as a fraction of a day | No | Yes |
| HOUR | `HOUR(serial_number)` | The hour of a time, 0 to 23 | No | Yes |
| MINUTE | `MINUTE(serial_number)` | The minute of a time, 0 to 59 | No | Yes |
| SECOND | `SECOND(serial_number)` | The second of a time, 0 to 59 | No | Yes |
| DATEVALUE | `DATEVALUE(date_text)` | Turns a date written as text into a date | No | Yes |
| TIMEVALUE | `TIMEVALUE(time_text)` | Turns a time written as text into a fraction of a day | No | Yes |
| DAYS360 | `DAYS360(start_date, end_date, [method])` | The days between two dates on a 360-day year | No | Yes |
| ISOWEEKNUM | `ISOWEEKNUM(date)` | The ISO week number of the date; weeks start on Monday | No | Yes |
| YEARFRAC | `YEARFRAC(start_date, end_date, [basis])` | The fraction of a year between two dates | No | Yes |
| NETWORKDAYS | `NETWORKDAYS(start_date, end_date, [holidays])` | The working days between two dates, both included, skipping weekends and holidays | No | Yes |
| NETWORKDAYS.INTL | `NETWORKDAYS.INTL(start_date, end_date, [weekend], [holidays])` | The working days between two dates, with a chosen weekend | No | Yes |
| WORKDAY | `WORKDAY(start_date, days, [holidays])` | The date a number of working days before or after the start date | No | Yes |
| WORKDAY.INTL | `WORKDAY.INTL(start_date, days, [weekend], [holidays])` | The date a number of working days away, with a chosen weekend | No | Yes |

## Lookup

11 functions, 4 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| XLOOKUP | `XLOOKUP(lookup, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])` | Finds a value and returns the matching one. On data tabs: exact match against another data tab | Yes | Yes |
| VLOOKUP | `VLOOKUP(lookup, table, column, [approximate])` | Looks down the first column. On data tabs: exact match (FALSE or 0) in a one-column range, column 1 | Yes | Yes |
| INDEX | `INDEX(range, row, [column])` | Value at a position. On data tabs only as INDEX(T[c], MATCH(x, T[k], 0)) | Yes | Yes |
| MATCH | `MATCH(lookup, range, [type])` | Position of a value | Yes | Yes |
| CHOOSE | `CHOOSE(index_num, value1, [value2], ...)` | Picks one value from the list by its position | No | Yes |
| COLUMN | `COLUMN([reference])` | The column number of a reference | No | Yes |
| COLUMNS | `COLUMNS(array)` | The number of columns in a range or array | No | Yes |
| ROW | `ROW([reference])` | The row number of a reference | No | Yes |
| ROWS | `ROWS(array)` | The number of rows in a range or array | No | Yes |
| ADDRESS | `ADDRESS(row_num, column_num, [abs_num], [a1], [sheet_text])` | Builds a cell address as text from a row and a column number | No | Yes |
| XMATCH | `XMATCH(lookup_value, lookup_array, [match_mode], [search_mode])` | The position of a value in a range or array | No | Yes |

## Conditional aggregates

12 functions, 8 of them also on data tabs.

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
| MEDIAN | `MEDIAN(number1, [number2], ...)` | The middle number of a set | No | Yes |
| LARGE | `LARGE(array, k)` | The k-th largest number of a range | No | Yes |
| SMALL | `SMALL(array, k)` | The k-th smallest number of a range | No | Yes |
| COUNTBLANK | `COUNTBLANK(range)` | How many cells of a range are empty | No | Yes |

On a sheet tab the ranges can be data-tab columns, for example `SUMIFS(Sales[Revenue], Sales[Region], B2)`; see
[Data tabs in sheet-tab formulas](./formulas.md#data-tabs-in-sheet-tab-formulas).

## Information

16 functions, 5 of them also on data tabs.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| ISBLANK | `ISBLANK(value)` | True when the value is empty | Yes | Yes |
| ISNUMBER | `ISNUMBER(value)` | True when the value is a number | Yes | Yes |
| ISTEXT | `ISTEXT(value)` | True when the value is text | Yes | Yes |
| ISERROR | `ISERROR(value)` | True when the value is any error | Yes | Yes |
| ISNA | `ISNA(value)` | True when the value is #N/A | Yes | Yes |
| ISERR | `ISERR(value)` | True when the value is an error other than #N/A | No | Yes |
| ISEVEN | `ISEVEN(number)` | True when the number is even; decimals are cut | No | Yes |
| ISODD | `ISODD(number)` | True when the number is odd; decimals are cut | No | Yes |
| ISLOGICAL | `ISLOGICAL(value)` | True when the value is TRUE or FALSE | No | Yes |
| ISNONTEXT | `ISNONTEXT(value)` | True when the value is not text (a blank cell is not text) | No | Yes |
| NA | `NA()` | The error #N/A, "no value available" | No | Yes |
| N | `N(value)` | The value as a number: numbers as they are, TRUE as 1, anything else 0 | No | Yes |
| ERROR.TYPE | `ERROR.TYPE(error_val)` | A number for the kind of error, or #N/A when the value is not an error | No | Yes |
| ISFORMULA | `ISFORMULA(reference)` | True when the referenced cell holds a formula | No | Yes |
| ISREF | `ISREF(value)` | True when the value is a reference | No | Yes |
| TYPE | `TYPE(value)` | 1 for a number, 2 text, 4 logical, 16 error, 64 array | No | Yes |

## Statistics

85 functions, sheet-tab cells only.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| AVERAGEA | `AVERAGEA(value1, [value2], ...)` | The average of the values, counting text as 0 and TRUE as 1 | No | Yes |
| MAXA | `MAXA(value1, [value2], ...)` | The largest value, counting text as 0 and TRUE as 1 | No | Yes |
| MINA | `MINA(value1, [value2], ...)` | The smallest value, counting text as 0 and TRUE as 1 | No | Yes |
| GEOMEAN | `GEOMEAN(number1, [number2], ...)` | The geometric mean of positive numbers | No | Yes |
| HARMEAN | `HARMEAN(number1, [number2], ...)` | The harmonic mean of positive numbers | No | Yes |
| TRIMMEAN | `TRIMMEAN(array, percent)` | The mean after leaving out a share of the smallest and largest values | No | Yes |
| KURT | `KURT(number1, [number2], ...)` | The kurtosis of a sample: how peaked or flat it is next to a normal distribution | No | Yes |
| SKEW | `SKEW(number1, [number2], ...)` | The skewness of a sample: how lopsided it is around its mean | No | Yes |
| MODE.SNGL | `MODE.SNGL(number1, [number2], ...)` | The most frequent number; the first one when several tie | No | Yes |
| PERCENTILE.EXC | `PERCENTILE.EXC(array, k)` | The k-th percentile of the values, k between 0 and 1 exclusive | No | Yes |
| PERCENTILE.INC | `PERCENTILE.INC(array, k)` | The k-th percentile of the values, k from 0 to 1 inclusive | No | Yes |
| PERCENTRANK.EXC | `PERCENTRANK.EXC(array, x, [significance])` | The rank of x in the values as a share between 0 and 1 exclusive | No | Yes |
| PERCENTRANK.INC | `PERCENTRANK.INC(array, x, [significance])` | The rank of x in the values as a share from 0 to 1 inclusive | No | Yes |
| QUARTILE.EXC | `QUARTILE.EXC(array, quart)` | A quartile of the values, based on percentiles between 0 and 1 exclusive | No | Yes |
| QUARTILE.INC | `QUARTILE.INC(array, quart)` | A quartile of the values: 0 the minimum, 2 the median, 4 the maximum | No | Yes |
| RANK.AVG | `RANK.AVG(number, ref, [order])` | The rank of a number in a range; tied numbers get the average of their ranks | No | Yes |
| RANK.EQ | `RANK.EQ(number, ref, [order])` | The rank of a number in a range; tied numbers share the top rank | No | Yes |
| CORREL | `CORREL(array1, array2)` | The correlation coefficient of two sets of values | No | Yes |
| COVARIANCE.P | `COVARIANCE.P(array1, array2)` | The covariance of two sets of values taken as a whole population | No | Yes |
| COVARIANCE.S | `COVARIANCE.S(array1, array2)` | The covariance of two sets of values taken as a sample | No | Yes |
| PEARSON | `PEARSON(array1, array2)` | The Pearson correlation coefficient of two sets of values | No | Yes |
| RSQ | `RSQ(known_ys, known_xs)` | The square of the Pearson correlation coefficient | No | Yes |
| SLOPE | `SLOPE(known_ys, known_xs)` | The slope of the least-squares line through the points | No | Yes |
| INTERCEPT | `INTERCEPT(known_ys, known_xs)` | Where the least-squares line through the points crosses the y axis | No | Yes |
| STEYX | `STEYX(known_ys, known_xs)` | The standard error of the y values predicted by the least-squares line | No | Yes |
| FORECAST | `FORECAST(x, known_ys, known_xs)` | The y value the least-squares line predicts at x | No | Yes |
| FORECAST.LINEAR | `FORECAST.LINEAR(x, known_ys, known_xs)` | The y value the least-squares line predicts at x; same as FORECAST | No | Yes |
| STANDARDIZE | `STANDARDIZE(x, mean, standard_dev)` | How many standard deviations x lies from the mean | No | Yes |
| PERMUTATIONA | `PERMUTATIONA(number, number_chosen)` | The number of ordered ways to choose some items from a set, with repeats | No | Yes |
| BINOM.DIST | `BINOM.DIST(number_s, trials, probability_s, cumulative)` | The binomial distribution: the chance of a number of successes in a number of trials | No | Yes |
| BINOM.INV | `BINOM.INV(trials, probability_s, alpha)` | The smallest number of successes whose cumulative binomial chance reaches alpha | No | Yes |
| CHISQ.DIST | `CHISQ.DIST(x, deg_freedom, cumulative)` | The chi-squared distribution | No | Yes |
| CHISQ.DIST.RT | `CHISQ.DIST.RT(x, deg_freedom)` | The right-tailed chi-squared distribution | No | Yes |
| CHISQ.INV | `CHISQ.INV(probability, deg_freedom)` | The inverse of the left-tailed chi-squared distribution | No | Yes |
| CHISQ.INV.RT | `CHISQ.INV.RT(probability, deg_freedom)` | The inverse of the right-tailed chi-squared distribution | No | Yes |
| CONFIDENCE.NORM | `CONFIDENCE.NORM(alpha, standard_dev, size)` | Half the width of a confidence interval for a mean, using the normal distribution | No | Yes |
| EXPON.DIST | `EXPON.DIST(x, lambda, cumulative)` | The exponential distribution | No | Yes |
| F.TEST | `F.TEST(array1, array2)` | The F-test: the two-tailed chance that two samples' variances do not differ | No | Yes |
| FISHER | `FISHER(x)` | The Fisher transformation of x | No | Yes |
| FISHERINV | `FISHERINV(y)` | The inverse of the Fisher transformation | No | Yes |
| GAMMA | `GAMMA(number)` | The gamma function | No | Yes |
| GAMMA.INV | `GAMMA.INV(probability, alpha, beta)` | The inverse of the cumulative gamma distribution | No | Yes |
| GAUSS | `GAUSS(z)` | The chance that a standard normal value lies between the mean and z standard deviations from it | No | Yes |
| HYPGEOM.DIST | `HYPGEOM.DIST(sample_s, number_sample, population_s, number_pop, cumulative)` | The hypergeometric distribution: the chance of a number of successes drawn without replacement | No | Yes |
| LOGNORM.DIST | `LOGNORM.DIST(x, mean, standard_dev, cumulative)` | The lognormal distribution of x, whose logarithm is normally distributed | No | Yes |
| LOGNORM.INV | `LOGNORM.INV(probability, mean, standard_dev)` | The inverse of the cumulative lognormal distribution | No | Yes |
| NEGBINOM.DIST | `NEGBINOM.DIST(number_f, number_s, probability_s, cumulative)` | The negative binomial distribution: the chance of a number of failures before a number of successes | No | Yes |
| NORM.DIST | `NORM.DIST(x, mean, standard_dev, cumulative)` | The normal distribution | No | Yes |
| NORM.INV | `NORM.INV(probability, mean, standard_dev)` | The inverse of the cumulative normal distribution | No | Yes |
| NORM.S.DIST | `NORM.S.DIST(z, cumulative)` | The standard normal distribution (mean 0, standard deviation 1) | No | Yes |
| NORM.S.INV | `NORM.S.INV(probability)` | The inverse of the cumulative standard normal distribution | No | Yes |
| PHI | `PHI(x)` | The density of the standard normal distribution at x | No | Yes |
| POISSON.DIST | `POISSON.DIST(x, mean, cumulative)` | The Poisson distribution: the chance of a number of events | No | Yes |
| T.DIST.2T | `T.DIST.2T(x, deg_freedom)` | The two-tailed Student's t distribution | No | Yes |
| T.DIST.RT | `T.DIST.RT(x, deg_freedom)` | The right-tailed Student's t distribution | No | Yes |
| T.TEST | `T.TEST(array1, array2, tails, type)` | The chance from Student's t-test that two samples come from populations with the same mean | No | Yes |
| WEIBULL.DIST | `WEIBULL.DIST(x, alpha, beta, cumulative)` | The Weibull distribution | No | Yes |
| Z.TEST | `Z.TEST(array, x, [sigma])` | The one-tailed chance from a z-test that the sample mean is greater than x | No | Yes |
| HYPGEOMDIST | `HYPGEOMDIST(sample_s, number_sample, population_s, number_pop)` | The chance of exactly sample_s successes drawn without replacement; HYPGEOM.DIST with cumulative FALSE | No | Yes |
| LOGNORMDIST | `LOGNORMDIST(x, mean, standard_dev)` | The cumulative lognormal distribution; LOGNORM.DIST with cumulative TRUE | No | Yes |
| NEGBINOMDIST | `NEGBINOMDIST(number_f, number_s, probability_s)` | The chance of exactly number_f failures before number_s successes; NEGBINOM.DIST with cumulative FALSE | No | Yes |
| NORMSDIST | `NORMSDIST(z)` | The cumulative standard normal distribution; NORM.S.DIST with cumulative TRUE | No | Yes |
| TDIST | `TDIST(x, deg_freedom, tails)` | The one- or two-tailed Student's t distribution | No | Yes |
| BINOMDIST | `BINOMDIST(number_s, trials, probability_s, cumulative)` | The binomial distribution; same as BINOM.DIST | No | Yes |
| CHIDIST | `CHIDIST(x, deg_freedom)` | The right-tailed chi-squared distribution; same as CHISQ.DIST.RT | No | Yes |
| CHIINV | `CHIINV(probability, deg_freedom)` | The inverse of the right-tailed chi-squared distribution; same as CHISQ.INV.RT | No | Yes |
| CONFIDENCE | `CONFIDENCE(alpha, standard_dev, size)` | Half the width of a normal confidence interval for a mean; same as CONFIDENCE.NORM | No | Yes |
| COVAR | `COVAR(array1, array2)` | The population covariance of two sets of values; same as COVARIANCE.P | No | Yes |
| CRITBINOM | `CRITBINOM(trials, probability_s, alpha)` | The smallest number of successes whose cumulative binomial chance reaches alpha; same as BINOM.INV | No | Yes |
| EXPONDIST | `EXPONDIST(x, lambda, cumulative)` | The exponential distribution; same as EXPON.DIST | No | Yes |
| FTEST | `FTEST(array1, array2)` | The F-test of two samples' variances; same as F.TEST | No | Yes |
| GAMMAINV | `GAMMAINV(probability, alpha, beta)` | The inverse of the cumulative gamma distribution; same as GAMMA.INV | No | Yes |
| LOGINV | `LOGINV(probability, mean, standard_dev)` | The inverse of the cumulative lognormal distribution; same as LOGNORM.INV | No | Yes |
| MODE | `MODE(number1, [number2], ...)` | The most frequent number; same as MODE.SNGL | No | Yes |
| NORMDIST | `NORMDIST(x, mean, standard_dev, cumulative)` | The normal distribution; same as NORM.DIST | No | Yes |
| NORMINV | `NORMINV(probability, mean, standard_dev)` | The inverse of the cumulative normal distribution; same as NORM.INV | No | Yes |
| NORMSINV | `NORMSINV(probability)` | The inverse of the cumulative standard normal distribution; same as NORM.S.INV | No | Yes |
| PERCENTILE | `PERCENTILE(array, k)` | The k-th percentile of the values; same as PERCENTILE.INC | No | Yes |
| PERCENTRANK | `PERCENTRANK(array, x, [significance])` | The rank of x in the values as a share; same as PERCENTRANK.INC | No | Yes |
| POISSON | `POISSON(x, mean, cumulative)` | The Poisson distribution; same as POISSON.DIST | No | Yes |
| QUARTILE | `QUARTILE(array, quart)` | A quartile of the values; same as QUARTILE.INC | No | Yes |
| RANK | `RANK(number, ref, [order])` | The rank of a number in a range; same as RANK.EQ | No | Yes |
| TTEST | `TTEST(array1, array2, tails, type)` | Student's t-test of two samples; same as T.TEST | No | Yes |
| WEIBULL | `WEIBULL(x, alpha, beta, cumulative)` | The Weibull distribution; same as WEIBULL.DIST | No | Yes |
| ZTEST | `ZTEST(array, x, [sigma])` | The one-tailed z-test chance; same as Z.TEST | No | Yes |

## Financial

34 functions, sheet-tab cells only.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| AMORDEGRC | `AMORDEGRC(cost, date_purchased, first_period, salvage, period, rate, [basis])` | French degressive depreciation for an accounting period, with a coefficient by asset life | No | Yes |
| AMORLINC | `AMORLINC(cost, date_purchased, first_period, salvage, period, rate, [basis])` | French linear depreciation for an accounting period | No | Yes |
| COUPNUM | `COUPNUM(settlement, maturity, frequency, [basis])` | The number of coupons payable between settlement and maturity | No | Yes |
| DB | `DB(cost, salvage, life, period, [month])` | Fixed-declining balance depreciation for a period | No | Yes |
| DDB | `DDB(cost, salvage, life, period, [factor])` | Double-declining balance depreciation, or another factor, for a period | No | Yes |
| DISC | `DISC(settlement, maturity, pr, redemption, [basis])` | The discount rate of a security | No | Yes |
| DOLLARDE | `DOLLARDE(fractional_dollar, fraction)` | Converts a price written as a fraction, such as 1.02 for 1 2/16, to a decimal number | No | Yes |
| DOLLARFR | `DOLLARFR(decimal_dollar, fraction)` | Converts a decimal price to the fraction notation that DOLLARDE reads | No | Yes |
| EFFECT | `EFFECT(nominal_rate, npery)` | The effective annual interest rate from a nominal rate | No | Yes |
| FV | `FV(rate, nper, pmt, [pv], [type])` | The future value of an investment with constant payments and rate | No | Yes |
| INTRATE | `INTRATE(settlement, maturity, investment, redemption, [basis])` | The interest rate of a fully invested security | No | Yes |
| IPMT | `IPMT(rate, per, nper, pv, [fv], [type])` | The interest part of a payment for a given period | No | Yes |
| IRR | `IRR(values, [guess])` | The internal rate of return of periodic cash flows | No | Yes |
| ISPMT | `ISPMT(rate, per, nper, pv)` | The interest paid in a period of a loan with even principal payments | No | Yes |
| MIRR | `MIRR(values, finance_rate, reinvest_rate)` | The modified internal rate of return of periodic cash flows | No | Yes |
| NOMINAL | `NOMINAL(effect_rate, npery)` | The nominal annual interest rate from an effective rate | No | Yes |
| NPER | `NPER(rate, pmt, pv, [fv], [type])` | The number of periods for an investment with constant payments and rate | No | Yes |
| NPV | `NPV(rate, value1, [value2], ...)` | The net present value of periodic cash flows at a discount rate | No | Yes |
| PDURATION | `PDURATION(rate, pv, fv)` | The periods an investment needs to reach a value | No | Yes |
| PMT | `PMT(rate, nper, pv, [fv], [type])` | The payment for a loan with constant payments and rate | No | Yes |
| PPMT | `PPMT(rate, per, nper, pv, [fv], [type])` | The principal part of a payment for a given period | No | Yes |
| PRICEDISC | `PRICEDISC(settlement, maturity, discount, redemption, [basis])` | The price per 100 face value of a discounted security | No | Yes |
| PRICEMAT | `PRICEMAT(settlement, maturity, issue, rate, yld, [basis])` | The price per 100 face value of a security that pays interest at maturity | No | Yes |
| PV | `PV(rate, nper, pmt, [fv], [type])` | The present value of an investment with constant payments and rate | No | Yes |
| RATE | `RATE(nper, pmt, pv, [fv], [type], [guess])` | The interest rate per period of an annuity | No | Yes |
| RECEIVED | `RECEIVED(settlement, maturity, investment, discount, [basis])` | The amount received at maturity for a fully invested security | No | Yes |
| RRI | `RRI(nper, pv, fv)` | The equivalent interest rate for the growth of an investment | No | Yes |
| SLN | `SLN(cost, salvage, life)` | Straight-line depreciation for one period | No | Yes |
| SYD | `SYD(cost, salvage, life, per)` | Sum-of-years' digits depreciation for a period | No | Yes |
| VDB | `VDB(cost, salvage, life, start_period, end_period, [factor], [no_switch])` | Declining balance depreciation between two periods, which may be fractional | No | Yes |
| XIRR | `XIRR(values, dates, [guess])` | The internal rate of return of cash flows on given dates | No | Yes |
| XNPV | `XNPV(rate, values, dates)` | The net present value of cash flows on given dates | No | Yes |
| YIELDDISC | `YIELDDISC(settlement, maturity, pr, redemption, [basis])` | The annual yield of a discounted security | No | Yes |
| YIELDMAT | `YIELDMAT(settlement, maturity, issue, rate, pr, [basis])` | The annual yield of a security that pays interest at maturity | No | Yes |

## Engineering

33 functions, sheet-tab cells only.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| BITAND | `BITAND(number1, number2)` | The bitwise AND of two whole numbers | No | Yes |
| BITOR | `BITOR(number1, number2)` | The bitwise OR of two whole numbers | No | Yes |
| BITXOR | `BITXOR(number1, number2)` | The bitwise exclusive OR of two whole numbers | No | Yes |
| BITLSHIFT | `BITLSHIFT(number, shift_amount)` | The number shifted left by a number of bits | No | Yes |
| BITRSHIFT | `BITRSHIFT(number, shift_amount)` | The number shifted right by a number of bits | No | Yes |
| DELTA | `DELTA(number1, [number2])` | 1 when two numbers are equal, otherwise 0 | No | Yes |
| GESTEP | `GESTEP(number, [step])` | 1 when the number is at least the step, otherwise 0 | No | Yes |
| BESSELJ | `BESSELJ(x, n)` | The Bessel function Jn(x) | No | Yes |
| BESSELY | `BESSELY(x, n)` | The Bessel function Yn(x), also called the Weber or Neumann function | No | Yes |
| BIN2DEC | `BIN2DEC(number)` | Converts a binary number to decimal | No | Yes |
| BIN2HEX | `BIN2HEX(number, [places])` | Converts a binary number to hexadecimal | No | Yes |
| BIN2OCT | `BIN2OCT(number, [places])` | Converts a binary number to octal | No | Yes |
| DEC2BIN | `DEC2BIN(number, [places])` | Converts a decimal number to binary | No | Yes |
| DEC2HEX | `DEC2HEX(number, [places])` | Converts a decimal number to hexadecimal | No | Yes |
| DEC2OCT | `DEC2OCT(number, [places])` | Converts a decimal number to octal | No | Yes |
| HEX2BIN | `HEX2BIN(number, [places])` | Converts a hexadecimal number to binary | No | Yes |
| HEX2DEC | `HEX2DEC(number)` | Converts a hexadecimal number to decimal | No | Yes |
| HEX2OCT | `HEX2OCT(number, [places])` | Converts a hexadecimal number to octal | No | Yes |
| OCT2BIN | `OCT2BIN(number, [places])` | Converts a octal number to binary | No | Yes |
| OCT2DEC | `OCT2DEC(number)` | Converts a octal number to decimal | No | Yes |
| OCT2HEX | `OCT2HEX(number, [places])` | Converts a octal number to hexadecimal | No | Yes |
| IMAGINARY | `IMAGINARY(inumber)` | The imaginary coefficient of a complex number | No | Yes |
| IMARGUMENT | `IMARGUMENT(inumber)` | The angle of a complex number, in radians | No | Yes |
| IMCONJUGATE | `IMCONJUGATE(inumber)` | The complex conjugate of a complex number | No | Yes |
| IMREAL | `IMREAL(inumber)` | The real coefficient of a complex number | No | Yes |
| IMCOS | `IMCOS(inumber)` | The cosine of a complex number | No | Yes |
| IMCOSH | `IMCOSH(inumber)` | The hyperbolic cosine of a complex number | No | Yes |
| IMSEC | `IMSEC(inumber)` | The secant of a complex number | No | Yes |
| IMSECH | `IMSECH(inumber)` | The hyperbolic secant of a complex number | No | Yes |
| IMSIN | `IMSIN(inumber)` | The sine of a complex number | No | Yes |
| IMSINH | `IMSINH(inumber)` | The hyperbolic sine of a complex number | No | Yes |
| IMDIV | `IMDIV(inumber1, inumber2)` | Divides one complex number by another | No | Yes |
| IMSUB | `IMSUB(inumber1, inumber2)` | Subtracts one complex number from another | No | Yes |

## Database

11 functions, sheet-tab cells only.

| Function | Syntax | What it does | Data | Sheet |
|---|---|---|---|---|
| DAVERAGE | `DAVERAGE(database, field, criteria)` | The average of a column over the records that match the criteria | No | Yes |
| DCOUNT | `DCOUNT(database, [field], criteria)` | Counts the numbers in a column over the records that match the criteria | No | Yes |
| DCOUNTA | `DCOUNTA(database, [field], criteria)` | Counts the non-blank cells in a column over the records that match the criteria | No | Yes |
| DMAX | `DMAX(database, field, criteria)` | The largest number in a column over the records that match the criteria | No | Yes |
| DMIN | `DMIN(database, field, criteria)` | The smallest number in a column over the records that match the criteria | No | Yes |
| DPRODUCT | `DPRODUCT(database, field, criteria)` | Multiplies the numbers in a column over the records that match the criteria | No | Yes |
| DSTDEV | `DSTDEV(database, field, criteria)` | The sample standard deviation of a column over the records that match the criteria | No | Yes |
| DSTDEVP | `DSTDEVP(database, field, criteria)` | The population standard deviation of a column over the records that match the criteria | No | Yes |
| DSUM | `DSUM(database, field, criteria)` | Adds the numbers in a column over the records that match the criteria | No | Yes |
| DVAR | `DVAR(database, field, criteria)` | The sample variance of a column over the records that match the criteria | No | Yes |
| DVARP | `DVARP(database, field, criteria)` | The population variance of a column over the records that match the criteria | No | Yes |

## Functions that are refused

These 173 functions show `#NAME?` with *Egret does not support … yet* on both kinds of tab, grouped by the reason:

- **They reach outside the workbook:** `WEBSERVICE`, `FILTERXML`, `RTD`, `IMAGE`, `CALL`, `REGISTER.ID`.
- **They read cells, sheets or the workbook in ways a formula cannot see ahead of time:** `INDIRECT`, `OFFSET`, `CELL`, `INFO`, `SHEET`, `SHEETS`, `FORMULATEXT`, `HYPERLINK`.
- **They give a new result on every calculation:** `RAND`, `RANDBETWEEN`, `RANDARRAY`.
- **They define names or functions inside a formula:** `LET`, `LAMBDA`, `BYCOL`, `BYROW`, `MAP`, `REDUCE`, `SCAN`, `MAKEARRAY`, `ISOMITTED`.
- **They return a whole array that spills into neighbouring cells:** `FILTER`, `SORT`, `SORTBY`, `UNIQUE`, `SEQUENCE`, `TRANSPOSE`, `MMULT`, `MINVERSE`, `MUNIT`, `FREQUENCY`, `GROWTH`, `TREND`, `LINEST`, `LOGEST`, `MODE.MULT`, `TEXTSPLIT`, `CHOOSECOLS`, `CHOOSEROWS`, `EXPAND`, `HSTACK`, `VSTACK`, `WRAPCOLS`, `WRAPROWS`, `TAKE`, `DROP`, `TOCOL`, `TOROW`, `TRIMRANGE`.
- **They are not built yet:** `FORECAST.ETS`, `FORECAST.ETS.CONFINT`, `FORECAST.ETS.SEASONALITY`, `FORECAST.ETS.STAT`.
- **Their results do not yet match Excel closely enough:** `REGEXEXTRACT`, `REGEXREPLACE`, `REGEXTEST`, `SUBTOTAL`, `FINDB`, `LEFTB`, `LENB`, `MIDB`, `REPLACEB`, `RIGHTB`, `SEARCHB`, `ASC`, `ARABIC`, `DECIMAL`, `AREAS`, `HLOOKUP`, `LOOKUP`, `MDETERM`, `LCM`, `SERIESSUM`, `SUMX2MY2`, `SUMX2PY2`, `SUMXMY2`, `DOLLAR`, `FIXED`, `NUMBERVALUE`, `TEXTAFTER`, `TEXTBEFORE`, `WEEKNUM`, `BESSELI`, `BESSELK`, `ERF`, `ERF.PRECISE`, `ERFC`, `ERFC.PRECISE`, `COMPLEX`, `IMABS`, `IMCOT`, `IMCSC`, `IMCSCH`, `IMEXP`, `IMLN`, `IMLOG10`, `IMLOG2`, `IMPOWER`, `IMPRODUCT`, `IMSQRT`, `IMSUM`, `CONVERT`, `DGET`, `IMTAN`, `ACCRINT`, `ACCRINTM`, `COUPDAYSNC`, `COUPDAYBS`, `COUPDAYS`, `COUPNCD`, `COUPPCD`, `PRICE`, `YIELD`, `CUMIPMT`, `CUMPRINC`, `DURATION`, `MDURATION`, `FVSCHEDULE`, `ODDLPRICE`, `ODDLYIELD`, `TBILLEQ`, `TBILLPRICE`, `TBILLYIELD`, `STDEV.S`, `STDEV`, `VAR.S`, `VAR`, `STDEV.P`, `STDEVP`, `VAR.P`, `VARP`, `STDEVA`, `VARA`, `STDEVPA`, `VARPA`, `AVEDEV`, `DEVSQ`, `SKEW.P`, `PROB`, `CHISQ.TEST`, `CHITEST`, `F.DIST`, `F.DIST.RT`, `FDIST`, `T.DIST`, `GAMMALN`, `GAMMALN.PRECISE`, `TINV`, `T.INV.2T`, `T.INV`, `F.INV.RT`, `FINV`, `F.INV`, `PERMUT`, `BETAINV`, `BETA.INV`, `CONFIDENCE.T`, `GAMMA.DIST`, `GAMMADIST`, `BETADIST`, `BETA.DIST`.
- **Planned, not available yet:** `ECMA.CEILING`, `PERCENTOF`, `ARRAYTOTEXT`, `VALUETOTEXT`, `BINOM.DIST.RANGE`, `ODDFPRICE`, `ODDFYIELD`.

## Further reading

- [Formulas and calculated columns](./formulas.md)
- [Sheet tabs](./sheet-tabs.md)
