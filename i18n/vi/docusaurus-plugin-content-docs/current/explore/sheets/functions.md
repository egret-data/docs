---
sidebar_position: 3
---

# Danh sách hàm {#functions-reference}

Các hàm Egret Sheets hỗ trợ, theo nhóm. **Data** nghĩa là hàm dùng được trong cột tính toán trên data tab (chạy trên query
engine); **Sheet** nghĩa là hàm dùng được trong ô của sheet tab. Công thức gọi bất kỳ hàm nào khác hiện `#NAME?` với *Egret
does not support … yet*, kể cả khi Excel có hàm đó.

Cùng danh sách này cấp dữ liệu cho gợi ý hàm và trợ giúp đối số trong trình soạn công thức. Qua API, đó là
`GET /api/v1/ws/{ws}/sheets/functions` (cần `sheet:read`).

<!-- TODO(B2): generated from the registry once gen-function-docs exists (spec §8.3); see the English page. -->

Xem [Công thức và cột tính toán](explore/sheets/formulas.md) về cú pháp và quy tắc trên data tab.

## Toán học {#math}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| SUM | `SUM(value1, [value2], …)` | Cộng các số. Trên data tab còn nhận cả một cột như `Sales[Revenue]` | Có | Có |
| AVERAGE | `AVERAGE(value1, [value2], …)` | Trung bình của các số | Có | Có |
| MIN | `MIN(value1, [value2], …)` | Số nhỏ nhất | Có | Có |
| MAX | `MAX(value1, [value2], …)` | Số lớn nhất | Có | Có |
| COUNT | `COUNT(value1, [value2], …)` | Đếm các số | Có | Có |
| COUNTA | `COUNTA(value1, [value2], …)` | Đếm các giá trị không rỗng | Có | Có |
| ROUND | `ROUND(number, digits)` | Làm tròn nửa ra xa số 0 | Có | Có |
| ROUNDUP | `ROUNDUP(number, digits)` | Làm tròn ra xa số 0 | Có | Có |
| ROUNDDOWN | `ROUNDDOWN(number, digits)` | Làm tròn về phía số 0 | Có | Có |
| INT | `INT(number)` | Làm tròn xuống số nguyên gần nhất | Có | Có |
| ABS | `ABS(number)` | Giá trị tuyệt đối | Có | Có |
| MOD | `MOD(number, divisor)` | Số dư, mang dấu của số chia | Có | Có |

## Logic {#logic}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| IF | `IF(condition, then, [else])` | Trả về một giá trị nếu điều kiện đúng, giá trị khác nếu sai. Chỉ nhánh được chọn mới có thể báo lỗi | Có | Có |
| IFS | `IFS(condition1, value1, [condition2, value2], …)` | Trả về giá trị của điều kiện đúng đầu tiên | Có | Có |
| IFERROR | `IFERROR(value, value_if_error)` | Thay mọi lỗi bằng một giá trị khác | Có | Có |
| IFNA | `IFNA(value, value_if_na)` | Thay `#N/A` bằng một giá trị khác | Có | Có |
| AND | `AND(logical1, [logical2], …)` | Đúng khi mọi đối số đều đúng | Có | Có |
| OR | `OR(logical1, [logical2], …)` | Đúng khi có đối số đúng | Có | Có |
| NOT | `NOT(logical)` | Đảo đúng và sai | Có | Có |
| SWITCH | `SWITCH(expression, value1, result1, [value2, result2], …, [default])` | So một giá trị với một danh sách | Có | Có |

## Chuỗi {#text}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| LEFT | `LEFT(text, [count])` | Các ký tự đầu của chuỗi | Có | Có |
| RIGHT | `RIGHT(text, [count])` | Các ký tự cuối của chuỗi | Có | Có |
| MID | `MID(text, start, count)` | Các ký tự ở giữa chuỗi | Có | Có |
| LEN | `LEN(text)` | Số ký tự | Có | Có |
| TRIM | `TRIM(text)` | Bỏ khoảng trắng thừa | Có | Có |
| UPPER | `UPPER(text)` | Chữ hoa | Có | Có |
| LOWER | `LOWER(text)` | Chữ thường | Có | Có |
| PROPER | `PROPER(text)` | Viết hoa chữ đầu mỗi từ | Chưa | Có |
| CONCAT | `CONCAT(text1, [text2], …)` | Nối các chuỗi | Có | Có |
| CONCATENATE | `CONCATENATE(text1, [text2], …)` | Nối các chuỗi | Có | Có |
| TEXTJOIN | `TEXTJOIN(delimiter, ignore_empty, text1, [text2], …)` | Nối các chuỗi bằng dấu phân cách | Chưa | Có |
| SUBSTITUTE | `SUBSTITUTE(text, old, new, [instance])` | Thay chuỗi | Chưa | Có |
| FIND | `FIND(find, within, [start])` | Vị trí của chuỗi, phân biệt hoa thường | Chưa | Có |
| SEARCH | `SEARCH(find, within, [start])` | Vị trí của chuỗi, không phân biệt hoa thường; hỗ trợ `*`, `?`, `~` | Chưa | Có |
| TEXT | `TEXT(value, format)` | Định dạng giá trị thành chuỗi. Trên data tab chỉ nhận các mã trong [Quy tắc trên data tab](explore/sheets/formulas.md#rules-on-data-tabs) | Có | Có |
| VALUE | `VALUE(text)` | Đổi chuỗi thành số | Chưa | Có |

## Ngày giờ {#date}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| DATE | `DATE(year, month, day)` | Tạo một ngày | Chưa | Có |
| YEAR | `YEAR(date)` | Năm của ngày | Có | Có |
| MONTH | `MONTH(date)` | Tháng của ngày | Có | Có |
| DAY | `DAY(date)` | Ngày trong tháng | Có | Có |
| TODAY | `TODAY()` | Ngày hôm nay theo múi giờ workspace. Trên data tab: thời điểm phiên đọc dữ liệu | Có | Có |
| NOW | `NOW()` | Ngày giờ hiện tại. Trên data tab: thời điểm phiên đọc dữ liệu | Có | Có |
| EOMONTH | `EOMONTH(date, months)` | Ngày cuối tháng, cách một số tháng | Chưa | Có |
| EDATE | `EDATE(date, months)` | Cùng ngày, cách một số tháng | Chưa | Có |
| DATEDIF | `DATEDIF(start, end, unit)` | Khoảng cách giữa hai ngày; `unit` là Y, M, D, MD, YM hoặc YD | Chưa | Có |
| WEEKDAY | `WEEKDAY(date, [type])` | Thứ trong tuần dạng số; `type` là 1, 2, 3 hoặc 11 tới 17 | Chưa | Có |
| DAYS | `DAYS(end, start)` | Số ngày giữa hai ngày | Chưa | Có |

## Tra cứu {#lookup}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| XLOOKUP | `XLOOKUP(lookup, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])` | Tìm một giá trị và trả về giá trị tương ứng | Khớp chính xác với data tab khác | Có |
| VLOOKUP | `VLOOKUP(lookup, table, column, [approximate])` | Tìm dọc theo cột đầu tiên | Chỉ ở dạng `VLOOKUP(x, T[k], 1, FALSE)`: khớp chính xác, cột 1 | Có |
| INDEX | `INDEX(range, row, [column])` | Giá trị tại một vị trí | Chỉ dạng `INDEX(T[c], MATCH(x, T[k], 0))` | Có |
| MATCH | `MATCH(lookup, range, [type])` | Vị trí của một giá trị | Chỉ trong `INDEX` | Có |

## Tổng hợp có điều kiện {#conditional-aggregates}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| SUMIF | `SUMIF(range, criteria, [sum_range])` | Cộng các giá trị thoả một điều kiện | Có | Có |
| SUMIFS | `SUMIFS(sum_range, criteria_range1, criteria1, …)` | Cộng các giá trị thoả mọi điều kiện | Có | Có |
| COUNTIF | `COUNTIF(range, criteria)` | Đếm các giá trị thoả một điều kiện | Có | Có |
| COUNTIFS | `COUNTIFS(criteria_range1, criteria1, …)` | Đếm các dòng thoả mọi điều kiện | Có | Có |
| AVERAGEIF | `AVERAGEIF(range, criteria, [average_range])` | Trung bình các giá trị thoả một điều kiện | Có | Có |
| AVERAGEIFS | `AVERAGEIFS(average_range, criteria_range1, criteria1, …)` | Trung bình các giá trị thoả mọi điều kiện | Có | Có |
| MINIFS | `MINIFS(min_range, criteria_range1, criteria1, …)` | Giá trị nhỏ nhất thoả mọi điều kiện | Có | Có |
| MAXIFS | `MAXIFS(max_range, criteria_range1, criteria1, …)` | Giá trị lớn nhất thoả mọi điều kiện | Có | Có |

Trên sheet tab, các vùng có thể là cột của data tab, ví dụ `SUMIFS(Sales[Revenue], Sales[Region], B2)`; xem
[Data tab trong công thức sheet tab](explore/sheets/formulas.md#data-tabs-in-sheet-tab-formulas).

## Thông tin {#information}

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| ISBLANK | `ISBLANK(value)` | Đúng khi giá trị rỗng | Có | Có |
| ISNUMBER | `ISNUMBER(value)` | Đúng khi giá trị là số | Có | Có |
| ISTEXT | `ISTEXT(value)` | Đúng khi giá trị là chuỗi | Có | Có |
| ISERROR | `ISERROR(value)` | Đúng khi giá trị là lỗi bất kỳ | Có | Có |
| ISNA | `ISNA(value)` | Đúng khi giá trị là `#N/A` | Có | Có |

## Hàm bị từ chối {#functions-that-are-refused}

Các hàm truy cập ra ngoài workbook hoặc mang tính động không được hỗ trợ trên cả hai loại tab và cho `#NAME?`:
`WEBSERVICE`, `FILTERXML`, `HYPERLINK`, `INFO`, `CELL`, `INDIRECT`, `OFFSET`, `RTD`, `CALL`, `REGISTER.ID`, `IMAGE`, và
các hàm mảng động `FILTER`, `SORT`, `UNIQUE`, `SEQUENCE`, `LET` và `LAMBDA`.

## Đọc thêm {#further-reading}

- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
