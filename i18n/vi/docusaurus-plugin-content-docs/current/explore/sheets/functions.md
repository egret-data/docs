---
sidebar_position: 3
---

# Danh sách hàm {#functions-reference}

Egret Sheets hỗ trợ 330 hàm, liệt kê bên dưới theo nhóm. **Data** nghĩa là hàm dùng được cả trong cột tính toán
trên data tab (chạy trên query engine); **Sheet** nghĩa là hàm dùng được trong ô của sheet tab. 64 hàm dùng được trên
cả hai loại tab; 266 hàm còn lại chỉ dùng trong ô của sheet tab. Công thức gọi bất kỳ hàm nào khác hiện `#NAME?` với
*Egret does not support … yet*, kể cả khi Excel có hàm đó.

Cùng danh sách này cấp dữ liệu cho gợi ý hàm và trợ giúp đối số trong trình soạn công thức. Qua API, đó là
`GET /api/v1/ws/{ws}/sheets/functions` (cần `sheet:read`).

Xem [Công thức và cột tính toán](explore/sheets/formulas.md) về cú pháp và quy tắc trên data tab.

## Những điểm bạn sẽ nhận thấy {#what-you-will-notice}

Egret cố gắng cho kết quả giống Excel. Đây là những chỗ bạn có thể thấy khác, hoặc Egret từ chối tính thay vì hiện
một giá trị sai:

- **Số nối vào chuỗi dùng 15 chữ số có nghĩa, giống Excel.** `=1/3&""` cho `0.333333333333333`.
- **`TEXT` làm tròn nửa ra xa số 0.** `=TEXT(2.5, "0")` cho `3` và `=TEXT(-2.5, "0")` cho `-3`.
- **Định dạng số kiểu phân số chưa hiện thành phân số.** Ô định dạng `# ?/?` hiện số thường (ví dụ `0.5`), trên lưới
  và khi sao chép. `TEXT` với định dạng phân số hiện `#VALUE!` kèm một câu gợi ý dùng định dạng thập phân như `0.00`;
  `TEXT` với định dạng phân số lấy từ ô khác hiện `#VALUE!` kèm cùng câu đó khi lời gọi `TEXT` là toàn bộ công thức
  hoặc nối với chuỗi bằng `&`, còn khi nằm trong một hàm khác như `IF` thì hiện `#VALUE!` không kèm câu đó.
- **Ngày trước 1/3/1900 lệch Excel một ngày.** Excel tính cả ngày 29/2/1900 vốn không tồn tại, nên với ngày trước
  tháng 3/1900 cùng một số ngày sẽ hiện sớm hơn một ngày trong Egret. Các ngày sau đó giống nhau.
- **Trên data tab, cột tính toán ghi số thành chuỗi với tối đa 10 chữ số thập phân.** Khi cột tính toán đổi số thành
  chuỗi (ví dụ bằng `&` hoặc `CONCAT`), `1/3` thành `0.3333333333` (Excel hiện `0.333333333333333`), `0.00000000001`
  thành `0`, và `1E20` thành `100000000000000000000`. Sheet tab dùng 15 chữ số như trên.
- **Một số cách truyền đối số bị từ chối.** Khi một hàm được hỗ trợ được gọi theo cách Egret chưa khớp được Excel, ô
  hiện `#VALUE!` kèm một câu nói cần đổi gì. Ví dụ `MINA` và `MAXA` nhận vùng như `A1:A5` nhưng không nhận một ô
  đơn như `A1`; `NPV` nhận số, ô và vùng; `ROWS` và `COLUMNS` cần một vùng thay vì giá trị gõ trực tiếp; `XLOOKUP`
  cần một vùng thay vì giá trị hoặc mảng gõ trực tiếp.
- **Hàm nghịch đảo gamma và chi bình phương với tham số hình dạng rất lớn hiện `#NUM!`.** `GAMMA.INV` và `GAMMAINV`
  với alpha trên 1.000.000, và `CHISQ.INV`, `CHISQ.INV.RT`, `CHIINV` với hơn 2.000.000 bậc tự do, hiện `#NUM!`
  trong khi Excel cho một số. Khi hàm là kết quả của công thức và tham số được gõ trực tiếp, ô hiện kèm một câu;
  bên trong `IFERROR`, công thức dùng giá trị thay thế. `CHISQ.INV(0, df)` và `CHISQ.INV.RT(1, df)` vẫn cho 0.
- **Vùng quá lớn hoặc không cố định bị từ chối.** Công thức phủ hơn 4.194.304 ô, hoặc vùng do công thức khác tạo ra,
  hiện `#VALUE!` kèm một câu. Phép tính quá lâu hiện `#NUM!` kèm một câu.
- **Hàm Egret chưa hỗ trợ** hiện `#NAME?` với *Egret does not support … yet*. Danh sách ở cuối trang.

## Toán học {#math}

67 hàm, 12 hàm dùng được cả trên data tab.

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
| PI | `PI()` | Số pi, 3.14159265358979 | Không | Có |
| SIGN | `SIGN(number)` | 1 với số dương, -1 với số âm, 0 với số 0 | Không | Có |
| SQRT | `SQRT(number)` | Căn bậc hai dương | Không | Có |
| SQRTPI | `SQRTPI(number)` | Căn bậc hai của số nhân với pi | Không | Có |
| POWER | `POWER(number, power)` | Số nâng lên một luỹ thừa | Không | Có |
| EXP | `EXP(number)` | e mũ số đó | Không | Có |
| LN | `LN(number)` | Logarit tự nhiên | Không | Có |
| LOG | `LOG(number, [base])` | Logarit theo một cơ số, mặc định là 10 | Không | Có |
| LOG10 | `LOG10(number)` | Logarit cơ số 10 | Không | Có |
| TRUNC | `TRUNC(number, [digits])` | Cắt số đến một số chữ số thập phân, không làm tròn | Không | Có |
| EVEN | `EVEN(number)` | Làm tròn ra xa số 0 đến số nguyên chẵn kế tiếp | Không | Có |
| ODD | `ODD(number)` | Làm tròn ra xa số 0 đến số nguyên lẻ kế tiếp | Không | Có |
| QUOTIENT | `QUOTIENT(numerator, denominator)` | Phần nguyên của phép chia | Không | Có |
| PRODUCT | `PRODUCT(number1, [number2], ...)` | Tích của tất cả các số | Không | Có |
| SUMSQ | `SUMSQ(number1, [number2], ...)` | Tổng bình phương các số | Không | Có |
| GCD | `GCD(number1, [number2], ...)` | Ước chung lớn nhất của các số nguyên | Không | Có |
| FACT | `FACT(number)` | Giai thừa: 1*2*3*…*số | Không | Có |
| FACTDOUBLE | `FACTDOUBLE(number)` | Giai thừa kép: số*(số-2)*(số-4)*… | Không | Có |
| COMBIN | `COMBIN(number, number_chosen)` | Số cách chọn một nhóm từ số phần tử, không tính thứ tự | Không | Có |
| COMBINA | `COMBINA(number, number_chosen)` | Số cách chọn một nhóm từ số phần tử, cho phép lặp | Không | Có |
| DEGREES | `DEGREES(angle)` | Đổi radian sang độ | Không | Có |
| RADIANS | `RADIANS(angle)` | Đổi độ sang radian | Không | Có |
| SIN | `SIN(number)` | Sin của một góc | Không | Có |
| COS | `COS(number)` | Cos của một góc | Không | Có |
| TAN | `TAN(number)` | Tang của một góc | Không | Có |
| COT | `COT(number)` | Cotang của một góc | Không | Có |
| SEC | `SEC(number)` | Sec của một góc | Không | Có |
| CSC | `CSC(number)` | Cosec của một góc | Không | Có |
| SINH | `SINH(number)` | Sin hyperbol của một số | Không | Có |
| COSH | `COSH(number)` | Cos hyperbol của một số | Không | Có |
| TANH | `TANH(number)` | Tang hyperbol của một số | Không | Có |
| COTH | `COTH(number)` | Cotang hyperbol của một số | Không | Có |
| SECH | `SECH(number)` | Sec hyperbol của một số | Không | Có |
| CSCH | `CSCH(number)` | Cosec hyperbol của một số | Không | Có |
| ASIN | `ASIN(number)` | Arcsin tính bằng radian, từ -pi/2 đến pi/2 | Không | Có |
| ACOS | `ACOS(number)` | Arccos tính bằng radian, từ 0 đến pi | Không | Có |
| ATAN | `ATAN(number)` | Arctang tính bằng radian, từ -pi/2 đến pi/2 | Không | Có |
| ATAN2 | `ATAN2(x_num, y_num)` | Góc của điểm (x, y) so với trục x, tính bằng radian | Không | Có |
| ACOT | `ACOT(number)` | Arccotang tính bằng radian, từ 0 đến pi | Không | Có |
| ASINH | `ASINH(number)` | Hàm ngược của sin hyperbol | Không | Có |
| ACOSH | `ACOSH(number)` | Hàm ngược của cos hyperbol | Không | Có |
| ATANH | `ATANH(number)` | Hàm ngược của tang hyperbol | Không | Có |
| ACOTH | `ACOTH(number)` | Hàm ngược của cotang hyperbol | Không | Có |
| CEILING | `CEILING(number, significance)` | Làm tròn lên, ra xa số 0, đến bội số của significance | Không | Có |
| CEILING.MATH | `CEILING.MATH(number, [significance], [mode])` | Làm tròn lên đến số nguyên hoặc bội số gần nhất của significance | Không | Có |
| CEILING.PRECISE | `CEILING.PRECISE(number, [significance])` | Làm tròn lên đến bội số của significance, bất kể dấu | Không | Có |
| ISO.CEILING | `ISO.CEILING(number, [significance])` | Làm tròn lên đến bội số của significance, bất kể dấu | Không | Có |
| FLOOR | `FLOOR(number, significance)` | Làm tròn xuống, về phía số 0, đến bội số của significance | Không | Có |
| FLOOR.MATH | `FLOOR.MATH(number, [significance], [mode])` | Làm tròn xuống đến số nguyên hoặc bội số gần nhất của significance | Không | Có |
| FLOOR.PRECISE | `FLOOR.PRECISE(number, [significance])` | Làm tròn xuống đến bội số của significance, bất kể dấu | Không | Có |
| MROUND | `MROUND(number, multiple)` | Làm tròn đến bội số gần nhất | Không | Có |
| BASE | `BASE(number, radix, [min_length])` | Viết một số nguyên theo cơ số khác, dưới dạng chuỗi | Không | Có |
| ROMAN | `ROMAN(number, [form])` | Viết số từ 0 đến 3999 bằng chữ số La Mã | Không | Có |
| MULTINOMIAL | `MULTINOMIAL(number1, [number2], ...)` | Giai thừa của tổng chia cho tích các giai thừa | Không | Có |
| SUMPRODUCT | `SUMPRODUCT(array1, [array2], ...)` | Nhân các phần tử tương ứng của các mảng rồi cộng các tích | Không | Có |

## Logic {#logic}

11 hàm, 8 hàm dùng được cả trên data tab.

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
| TRUE | `TRUE()` | Giá trị logic TRUE | Không | Có |
| FALSE | `FALSE()` | Giá trị logic FALSE | Không | Có |
| XOR | `XOR(logical1, [logical2], ...)` | Đúng khi số giá trị đúng là số lẻ | Không | Có |

## Chuỗi {#text}

26 hàm, 16 hàm dùng được cả trên data tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| LEFT | `LEFT(text, [count])` | Các ký tự đầu của chuỗi | Có | Có |
| RIGHT | `RIGHT(text, [count])` | Các ký tự cuối của chuỗi | Có | Có |
| MID | `MID(text, start, count)` | Các ký tự ở giữa chuỗi | Có | Có |
| LEN | `LEN(text)` | Số ký tự | Có | Có |
| TRIM | `TRIM(text)` | Bỏ khoảng trắng thừa | Có | Có |
| UPPER | `UPPER(text)` | Chữ hoa | Có | Có |
| LOWER | `LOWER(text)` | Chữ thường | Có | Có |
| PROPER | `PROPER(text)` | Viết hoa chữ đầu mỗi từ | Có | Có |
| CONCAT | `CONCAT(text1, [text2], …)` | Nối các chuỗi | Có | Có |
| CONCATENATE | `CONCATENATE(text1, [text2], …)` | Nối các chuỗi | Có | Có |
| TEXTJOIN | `TEXTJOIN(delimiter, ignore_empty, text1, [text2], …)` | Nối các chuỗi bằng dấu phân cách. Trên data tab chỉ nối các giá trị trong cùng một dòng | Có | Có |
| SUBSTITUTE | `SUBSTITUTE(text, old, new, [instance])` | Thay chuỗi | Có | Có |
| FIND | `FIND(find, within, [start])` | Vị trí của chuỗi, phân biệt hoa thường | Có | Có |
| SEARCH | `SEARCH(find, within, [start])` | Vị trí của chuỗi, không phân biệt hoa thường; hỗ trợ * ? ~ | Có | Có |
| TEXT | `TEXT(value, format)` | Định dạng giá trị thành chuỗi. Các mã định dạng khác chỉ dùng được trên sheet tab | Có | Có |
| VALUE | `VALUE(text)` | Đổi chuỗi thành số | Có | Có |
| EXACT | `EXACT(text1, text2)` | Đúng khi hai chuỗi giống hệt nhau, kể cả hoa thường | Không | Có |
| T | `T(value)` | Giá trị nếu là chuỗi, ngược lại là chuỗi rỗng | Không | Có |
| UNICHAR | `UNICHAR(number)` | Ký tự ứng với một mã Unicode | Không | Có |
| UNICODE | `UNICODE(text)` | Mã Unicode của ký tự đầu tiên | Không | Có |
| CLEAN | `CLEAN(text)` | Chuỗi đã bỏ các ký tự không in được (mã 0 đến 31) | Không | Có |
| REPT | `REPT(text, number_times)` | Lặp chuỗi một số lần | Không | Có |
| REPLACE | `REPLACE(old_text, start_num, num_chars, new_text)` | Thay một phần chuỗi, chọn theo vị trí, bằng chuỗi mới | Không | Có |
| CHAR | `CHAR(number)` | Ký tự ứng với mã này, 1 đến 255, theo bảng mã Windows | Không | Có |
| CODE | `CODE(text)` | Mã của ký tự đầu tiên, theo bảng mã Windows | Không | Có |
| ENCODEURL | `ENCODEURL(text)` | Chuỗi đã mã hoá phần trăm các ký tự không an toàn cho URL | Không | Có |

Trên data tab, `TEXT` chỉ nhận các mã định dạng liệt kê trong [Quy tắc trên data tab](explore/sheets/formulas.md#rules-on-data-tabs).

## Ngày giờ {#date}

24 hàm, 11 hàm dùng được cả trên data tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| DATE | `DATE(year, month, day)` | Tạo một ngày | Có | Có |
| YEAR | `YEAR(date)` | Năm của ngày | Có | Có |
| MONTH | `MONTH(date)` | Tháng của ngày | Có | Có |
| DAY | `DAY(date)` | Ngày trong tháng | Có | Có |
| TODAY | `TODAY()` | Ngày hôm nay theo múi giờ của workspace. Trên data tab: thời điểm phiên đọc dữ liệu | Có | Có |
| NOW | `NOW()` | Ngày giờ hiện tại. Trên data tab: thời điểm phiên đọc dữ liệu | Có | Có |
| EOMONTH | `EOMONTH(date, months)` | Ngày cuối tháng, cách một số tháng | Có | Có |
| EDATE | `EDATE(date, months)` | Cùng ngày, cách một số tháng | Có | Có |
| DATEDIF | `DATEDIF(start, end, unit)` | Khoảng cách giữa hai ngày | Có | Có |
| WEEKDAY | `WEEKDAY(date, [type])` | Thứ trong tuần dưới dạng số | Có | Có |
| DAYS | `DAYS(end, start)` | Số ngày giữa hai ngày | Có | Có |
| TIME | `TIME(hour, minute, second)` | Thời điểm trong ngày dưới dạng phân số của một ngày | Không | Có |
| HOUR | `HOUR(serial_number)` | Giờ của một thời điểm, 0 đến 23 | Không | Có |
| MINUTE | `MINUTE(serial_number)` | Phút của một thời điểm, 0 đến 59 | Không | Có |
| SECOND | `SECOND(serial_number)` | Giây của một thời điểm, 0 đến 59 | Không | Có |
| DATEVALUE | `DATEVALUE(date_text)` | Đổi ngày viết dạng chuỗi thành ngày | Không | Có |
| TIMEVALUE | `TIMEVALUE(time_text)` | Đổi giờ viết dạng chuỗi thành phân số của một ngày | Không | Có |
| DAYS360 | `DAYS360(start_date, end_date, [method])` | Số ngày giữa hai ngày theo năm 360 ngày | Không | Có |
| ISOWEEKNUM | `ISOWEEKNUM(date)` | Số tuần ISO của ngày; tuần bắt đầu từ thứ Hai | Không | Có |
| YEARFRAC | `YEARFRAC(start_date, end_date, [basis])` | Phần của năm giữa hai ngày | Không | Có |
| NETWORKDAYS | `NETWORKDAYS(start_date, end_date, [holidays])` | Số ngày làm việc giữa hai ngày, tính cả hai đầu, bỏ cuối tuần và ngày nghỉ | Không | Có |
| NETWORKDAYS.INTL | `NETWORKDAYS.INTL(start_date, end_date, [weekend], [holidays])` | Số ngày làm việc giữa hai ngày, với ngày cuối tuần tự chọn | Không | Có |
| WORKDAY | `WORKDAY(start_date, days, [holidays])` | Ngày cách ngày bắt đầu một số ngày làm việc, trước hoặc sau | Không | Có |
| WORKDAY.INTL | `WORKDAY.INTL(start_date, days, [weekend], [holidays])` | Ngày cách một số ngày làm việc, với ngày cuối tuần tự chọn | Không | Có |

## Tra cứu {#lookup}

11 hàm, 4 hàm dùng được cả trên data tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| XLOOKUP | `XLOOKUP(lookup, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])` | Tìm một giá trị và trả về giá trị tương ứng. Trên data tab: khớp chính xác với một data tab khác | Có | Có |
| VLOOKUP | `VLOOKUP(lookup, table, column, [approximate])` | Tìm theo cột đầu tiên. Trên data tab: khớp chính xác (FALSE hoặc 0) trong vùng một cột, cột 1 | Có | Có |
| INDEX | `INDEX(range, row, [column])` | Giá trị tại một vị trí. Trên data tab chỉ dùng dạng INDEX(T[c], MATCH(x, T[k], 0)) | Có | Có |
| MATCH | `MATCH(lookup, range, [type])` | Vị trí của một giá trị | Có | Có |
| CHOOSE | `CHOOSE(index_num, value1, [value2], ...)` | Chọn một giá trị trong danh sách theo vị trí | Không | Có |
| COLUMN | `COLUMN([reference])` | Số thứ tự cột của một tham chiếu | Không | Có |
| COLUMNS | `COLUMNS(array)` | Số cột của một vùng hoặc mảng | Không | Có |
| ROW | `ROW([reference])` | Số thứ tự dòng của một tham chiếu | Không | Có |
| ROWS | `ROWS(array)` | Số dòng của một vùng hoặc mảng | Không | Có |
| ADDRESS | `ADDRESS(row_num, column_num, [abs_num], [a1], [sheet_text])` | Tạo địa chỉ ô dạng chuỗi từ số dòng và số cột | Không | Có |
| XMATCH | `XMATCH(lookup_value, lookup_array, [match_mode], [search_mode])` | Vị trí của một giá trị trong vùng hoặc mảng | Không | Có |

## Tổng hợp có điều kiện {#conditional-aggregates}

12 hàm, 8 hàm dùng được cả trên data tab.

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
| MEDIAN | `MEDIAN(number1, [number2], ...)` | Số ở giữa của một tập | Không | Có |
| LARGE | `LARGE(array, k)` | Số lớn thứ k của một vùng | Không | Có |
| SMALL | `SMALL(array, k)` | Số nhỏ thứ k của một vùng | Không | Có |
| COUNTBLANK | `COUNTBLANK(range)` | Số ô trống trong một vùng | Không | Có |

Trên sheet tab, các vùng có thể là cột của data tab, ví dụ `SUMIFS(Sales[Revenue], Sales[Region], B2)`; xem
[Data tab trong công thức sheet tab](explore/sheets/formulas.md#data-tabs-in-sheet-tab-formulas).

## Thông tin {#information}

16 hàm, 5 hàm dùng được cả trên data tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| ISBLANK | `ISBLANK(value)` | Đúng khi giá trị rỗng | Có | Có |
| ISNUMBER | `ISNUMBER(value)` | Đúng khi giá trị là số | Có | Có |
| ISTEXT | `ISTEXT(value)` | Đúng khi giá trị là chuỗi | Có | Có |
| ISERROR | `ISERROR(value)` | Đúng khi giá trị là lỗi bất kỳ | Có | Có |
| ISNA | `ISNA(value)` | Đúng khi giá trị là `#N/A` | Có | Có |
| ISERR | `ISERR(value)` | Đúng khi giá trị là lỗi khác #N/A | Không | Có |
| ISEVEN | `ISEVEN(number)` | Đúng khi số là số chẵn; phần thập phân bị cắt | Không | Có |
| ISODD | `ISODD(number)` | Đúng khi số là số lẻ; phần thập phân bị cắt | Không | Có |
| ISLOGICAL | `ISLOGICAL(value)` | Đúng khi giá trị là TRUE hoặc FALSE | Không | Có |
| ISNONTEXT | `ISNONTEXT(value)` | Đúng khi giá trị không phải chuỗi (ô trống không phải chuỗi) | Không | Có |
| NA | `NA()` | Lỗi #N/A, "không có giá trị" | Không | Có |
| N | `N(value)` | Giá trị dưới dạng số: số giữ nguyên, TRUE là 1, còn lại là 0 | Không | Có |
| ERROR.TYPE | `ERROR.TYPE(error_val)` | Số ứng với loại lỗi, hoặc #N/A khi giá trị không phải lỗi | Không | Có |
| ISFORMULA | `ISFORMULA(reference)` | Đúng khi ô được tham chiếu chứa công thức | Không | Có |
| ISREF | `ISREF(value)` | Đúng khi giá trị là một tham chiếu | Không | Có |
| TYPE | `TYPE(value)` | 1 là số, 2 là chuỗi, 4 là logic, 16 là lỗi, 64 là mảng | Không | Có |

## Thống kê {#statistics}

85 hàm, chỉ dùng trong ô của sheet tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| AVERAGEA | `AVERAGEA(value1, [value2], ...)` | Trung bình các giá trị, chuỗi tính là 0 và TRUE là 1 | Không | Có |
| MAXA | `MAXA(value1, [value2], ...)` | Giá trị lớn nhất, chuỗi tính là 0 và TRUE là 1 | Không | Có |
| MINA | `MINA(value1, [value2], ...)` | Giá trị nhỏ nhất, chuỗi tính là 0 và TRUE là 1 | Không | Có |
| GEOMEAN | `GEOMEAN(number1, [number2], ...)` | Trung bình nhân của các số dương | Không | Có |
| HARMEAN | `HARMEAN(number1, [number2], ...)` | Trung bình điều hoà của các số dương | Không | Có |
| TRIMMEAN | `TRIMMEAN(array, percent)` | Trung bình sau khi bỏ một phần giá trị nhỏ nhất và lớn nhất | Không | Có |
| KURT | `KURT(number1, [number2], ...)` | Độ nhọn của mẫu: nhọn hay bẹt so với phân phối chuẩn | Không | Có |
| SKEW | `SKEW(number1, [number2], ...)` | Độ lệch của mẫu: lệch bao nhiêu quanh trung bình | Không | Có |
| MODE.SNGL | `MODE.SNGL(number1, [number2], ...)` | Số xuất hiện nhiều nhất; số đầu tiên khi có nhiều số bằng nhau | Không | Có |
| PERCENTILE.EXC | `PERCENTILE.EXC(array, k)` | Phân vị thứ k của các giá trị, k nằm giữa 0 và 1, không gồm hai đầu | Không | Có |
| PERCENTILE.INC | `PERCENTILE.INC(array, k)` | Phân vị thứ k của các giá trị, k từ 0 đến 1, gồm hai đầu | Không | Có |
| PERCENTRANK.EXC | `PERCENTRANK.EXC(array, x, [significance])` | Thứ hạng của x trong các giá trị dưới dạng tỉ lệ giữa 0 và 1, không gồm hai đầu | Không | Có |
| PERCENTRANK.INC | `PERCENTRANK.INC(array, x, [significance])` | Thứ hạng của x trong các giá trị dưới dạng tỉ lệ từ 0 đến 1, gồm hai đầu | Không | Có |
| QUARTILE.EXC | `QUARTILE.EXC(array, quart)` | Tứ phân vị của các giá trị, dựa trên phân vị giữa 0 và 1, không gồm hai đầu | Không | Có |
| QUARTILE.INC | `QUARTILE.INC(array, quart)` | Tứ phân vị của các giá trị: 0 là nhỏ nhất, 2 là trung vị, 4 là lớn nhất | Không | Có |
| RANK.AVG | `RANK.AVG(number, ref, [order])` | Thứ hạng của một số trong vùng; các số bằng nhau nhận trung bình các hạng | Không | Có |
| RANK.EQ | `RANK.EQ(number, ref, [order])` | Thứ hạng của một số trong vùng; các số bằng nhau cùng nhận hạng cao nhất | Không | Có |
| CORREL | `CORREL(array1, array2)` | Hệ số tương quan của hai tập giá trị | Không | Có |
| COVARIANCE.P | `COVARIANCE.P(array1, array2)` | Hiệp phương sai của hai tập giá trị coi là toàn bộ tổng thể | Không | Có |
| COVARIANCE.S | `COVARIANCE.S(array1, array2)` | Hiệp phương sai của hai tập giá trị coi là mẫu | Không | Có |
| PEARSON | `PEARSON(array1, array2)` | Hệ số tương quan Pearson của hai tập giá trị | Không | Có |
| RSQ | `RSQ(known_ys, known_xs)` | Bình phương hệ số tương quan Pearson | Không | Có |
| SLOPE | `SLOPE(known_ys, known_xs)` | Độ dốc của đường bình phương tối thiểu qua các điểm | Không | Có |
| INTERCEPT | `INTERCEPT(known_ys, known_xs)` | Điểm đường bình phương tối thiểu cắt trục y | Không | Có |
| STEYX | `STEYX(known_ys, known_xs)` | Sai số chuẩn của giá trị y dự đoán bởi đường bình phương tối thiểu | Không | Có |
| FORECAST | `FORECAST(x, known_ys, known_xs)` | Giá trị y mà đường bình phương tối thiểu dự đoán tại x | Không | Có |
| FORECAST.LINEAR | `FORECAST.LINEAR(x, known_ys, known_xs)` | Giá trị y mà đường bình phương tối thiểu dự đoán tại x; giống FORECAST | Không | Có |
| STANDARDIZE | `STANDARDIZE(x, mean, standard_dev)` | x cách trung bình bao nhiêu độ lệch chuẩn | Không | Có |
| PERMUTATIONA | `PERMUTATIONA(number, number_chosen)` | Số cách chọn có thứ tự một số phần tử từ một tập, cho phép lặp | Không | Có |
| BINOM.DIST | `BINOM.DIST(number_s, trials, probability_s, cumulative)` | Phân phối nhị thức: xác suất có một số lần thành công trong một số lần thử | Không | Có |
| BINOM.INV | `BINOM.INV(trials, probability_s, alpha)` | Số lần thành công nhỏ nhất mà xác suất nhị thức tích luỹ đạt alpha | Không | Có |
| CHISQ.DIST | `CHISQ.DIST(x, deg_freedom, cumulative)` | Phân phối khi bình phương | Không | Có |
| CHISQ.DIST.RT | `CHISQ.DIST.RT(x, deg_freedom)` | Phân phối khi bình phương đuôi phải | Không | Có |
| CHISQ.INV | `CHISQ.INV(probability, deg_freedom)` | Hàm ngược của phân phối khi bình phương đuôi trái | Không | Có |
| CHISQ.INV.RT | `CHISQ.INV.RT(probability, deg_freedom)` | Hàm ngược của phân phối khi bình phương đuôi phải | Không | Có |
| CONFIDENCE.NORM | `CONFIDENCE.NORM(alpha, standard_dev, size)` | Nửa độ rộng khoảng tin cậy của trung bình, dùng phân phối chuẩn | Không | Có |
| EXPON.DIST | `EXPON.DIST(x, lambda, cumulative)` | Phân phối mũ | Không | Có |
| F.TEST | `F.TEST(array1, array2)` | Kiểm định F: xác suất hai phía rằng phương sai của hai mẫu không khác nhau | Không | Có |
| FISHER | `FISHER(x)` | Biến đổi Fisher của x | Không | Có |
| FISHERINV | `FISHERINV(y)` | Hàm ngược của biến đổi Fisher | Không | Có |
| GAMMA | `GAMMA(number)` | Hàm gamma | Không | Có |
| GAMMA.INV | `GAMMA.INV(probability, alpha, beta)` | Hàm ngược của phân phối gamma tích luỹ | Không | Có |
| GAUSS | `GAUSS(z)` | Xác suất một giá trị chuẩn tắc nằm giữa trung bình và z độ lệch chuẩn tính từ đó | Không | Có |
| HYPGEOM.DIST | `HYPGEOM.DIST(sample_s, number_sample, population_s, number_pop, cumulative)` | Phân phối siêu bội: xác suất có một số lần thành công khi rút không hoàn lại | Không | Có |
| LOGNORM.DIST | `LOGNORM.DIST(x, mean, standard_dev, cumulative)` | Phân phối lognormal của x, có logarit phân phối chuẩn | Không | Có |
| LOGNORM.INV | `LOGNORM.INV(probability, mean, standard_dev)` | Hàm ngược của phân phối lognormal tích luỹ | Không | Có |
| NEGBINOM.DIST | `NEGBINOM.DIST(number_f, number_s, probability_s, cumulative)` | Phân phối nhị thức âm: xác suất có một số lần thất bại trước một số lần thành công | Không | Có |
| NORM.DIST | `NORM.DIST(x, mean, standard_dev, cumulative)` | Phân phối chuẩn | Không | Có |
| NORM.INV | `NORM.INV(probability, mean, standard_dev)` | Hàm ngược của phân phối chuẩn tích luỹ | Không | Có |
| NORM.S.DIST | `NORM.S.DIST(z, cumulative)` | Phân phối chuẩn tắc (trung bình 0, độ lệch chuẩn 1) | Không | Có |
| NORM.S.INV | `NORM.S.INV(probability)` | Hàm ngược của phân phối chuẩn tắc tích luỹ | Không | Có |
| PHI | `PHI(x)` | Mật độ của phân phối chuẩn tắc tại x | Không | Có |
| POISSON.DIST | `POISSON.DIST(x, mean, cumulative)` | Phân phối Poisson: xác suất xảy ra một số sự kiện | Không | Có |
| T.DIST.2T | `T.DIST.2T(x, deg_freedom)` | Phân phối Student t hai phía | Không | Có |
| T.DIST.RT | `T.DIST.RT(x, deg_freedom)` | Phân phối Student t đuôi phải | Không | Có |
| T.TEST | `T.TEST(array1, array2, tails, type)` | Xác suất từ kiểm định t rằng hai mẫu đến từ các tổng thể có cùng trung bình | Không | Có |
| WEIBULL.DIST | `WEIBULL.DIST(x, alpha, beta, cumulative)` | Phân phối Weibull | Không | Có |
| Z.TEST | `Z.TEST(array, x, [sigma])` | Xác suất một phía từ kiểm định z rằng trung bình mẫu lớn hơn x | Không | Có |
| HYPGEOMDIST | `HYPGEOMDIST(sample_s, number_sample, population_s, number_pop)` | Xác suất có đúng sample_s lần thành công khi rút không hoàn lại; HYPGEOM.DIST với cumulative FALSE | Không | Có |
| LOGNORMDIST | `LOGNORMDIST(x, mean, standard_dev)` | Phân phối lognormal tích luỹ; LOGNORM.DIST với cumulative TRUE | Không | Có |
| NEGBINOMDIST | `NEGBINOMDIST(number_f, number_s, probability_s)` | Xác suất có đúng number_f lần thất bại trước number_s lần thành công; NEGBINOM.DIST với cumulative FALSE | Không | Có |
| NORMSDIST | `NORMSDIST(z)` | Phân phối chuẩn tắc tích luỹ; NORM.S.DIST với cumulative TRUE | Không | Có |
| TDIST | `TDIST(x, deg_freedom, tails)` | Phân phối Student t một hoặc hai phía | Không | Có |
| BINOMDIST | `BINOMDIST(number_s, trials, probability_s, cumulative)` | Phân phối nhị thức; giống BINOM.DIST | Không | Có |
| CHIDIST | `CHIDIST(x, deg_freedom)` | Phân phối khi bình phương đuôi phải; giống CHISQ.DIST.RT | Không | Có |
| CHIINV | `CHIINV(probability, deg_freedom)` | Hàm ngược của phân phối khi bình phương đuôi phải; giống CHISQ.INV.RT | Không | Có |
| CONFIDENCE | `CONFIDENCE(alpha, standard_dev, size)` | Nửa độ rộng khoảng tin cậy chuẩn của trung bình; giống CONFIDENCE.NORM | Không | Có |
| COVAR | `COVAR(array1, array2)` | Hiệp phương sai tổng thể của hai tập giá trị; giống COVARIANCE.P | Không | Có |
| CRITBINOM | `CRITBINOM(trials, probability_s, alpha)` | Số lần thành công nhỏ nhất mà xác suất nhị thức tích luỹ đạt alpha; giống BINOM.INV | Không | Có |
| EXPONDIST | `EXPONDIST(x, lambda, cumulative)` | Phân phối mũ; giống EXPON.DIST | Không | Có |
| FTEST | `FTEST(array1, array2)` | Kiểm định F phương sai của hai mẫu; giống F.TEST | Không | Có |
| GAMMAINV | `GAMMAINV(probability, alpha, beta)` | Hàm ngược của phân phối gamma tích luỹ; giống GAMMA.INV | Không | Có |
| LOGINV | `LOGINV(probability, mean, standard_dev)` | Hàm ngược của phân phối lognormal tích luỹ; giống LOGNORM.INV | Không | Có |
| MODE | `MODE(number1, [number2], ...)` | Số xuất hiện nhiều nhất; giống MODE.SNGL | Không | Có |
| NORMDIST | `NORMDIST(x, mean, standard_dev, cumulative)` | Phân phối chuẩn; giống NORM.DIST | Không | Có |
| NORMINV | `NORMINV(probability, mean, standard_dev)` | Hàm ngược của phân phối chuẩn tích luỹ; giống NORM.INV | Không | Có |
| NORMSINV | `NORMSINV(probability)` | Hàm ngược của phân phối chuẩn tắc tích luỹ; giống NORM.S.INV | Không | Có |
| PERCENTILE | `PERCENTILE(array, k)` | Phân vị thứ k của các giá trị; giống PERCENTILE.INC | Không | Có |
| PERCENTRANK | `PERCENTRANK(array, x, [significance])` | Thứ hạng của x trong các giá trị dưới dạng tỉ lệ; giống PERCENTRANK.INC | Không | Có |
| POISSON | `POISSON(x, mean, cumulative)` | Phân phối Poisson; giống POISSON.DIST | Không | Có |
| QUARTILE | `QUARTILE(array, quart)` | Tứ phân vị của các giá trị; giống QUARTILE.INC | Không | Có |
| RANK | `RANK(number, ref, [order])` | Thứ hạng của một số trong vùng; giống RANK.EQ | Không | Có |
| TTEST | `TTEST(array1, array2, tails, type)` | Kiểm định t của hai mẫu; giống T.TEST | Không | Có |
| WEIBULL | `WEIBULL(x, alpha, beta, cumulative)` | Phân phối Weibull; giống WEIBULL.DIST | Không | Có |
| ZTEST | `ZTEST(array, x, [sigma])` | Xác suất một phía của kiểm định z; giống Z.TEST | Không | Có |

## Tài chính {#financial}

34 hàm, chỉ dùng trong ô của sheet tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| AMORDEGRC | `AMORDEGRC(cost, date_purchased, first_period, salvage, period, rate, [basis])` | Khấu hao giảm dần kiểu Pháp cho một kỳ kế toán, với hệ số theo tuổi thọ tài sản | Không | Có |
| AMORLINC | `AMORLINC(cost, date_purchased, first_period, salvage, period, rate, [basis])` | Khấu hao đường thẳng kiểu Pháp cho một kỳ kế toán | Không | Có |
| COUPNUM | `COUPNUM(settlement, maturity, frequency, [basis])` | Số coupon phải trả giữa ngày thanh toán và ngày đáo hạn | Không | Có |
| DB | `DB(cost, salvage, life, period, [month])` | Khấu hao số dư giảm dần cố định cho một kỳ | Không | Có |
| DDB | `DDB(cost, salvage, life, period, [factor])` | Khấu hao số dư giảm dần kép, hoặc theo hệ số khác, cho một kỳ | Không | Có |
| DISC | `DISC(settlement, maturity, pr, redemption, [basis])` | Tỉ lệ chiết khấu của một chứng khoán | Không | Có |
| DOLLARDE | `DOLLARDE(fractional_dollar, fraction)` | Đổi giá viết dạng phân số, như 1.02 cho 1 2/16, thành số thập phân | Không | Có |
| DOLLARFR | `DOLLARFR(decimal_dollar, fraction)` | Đổi giá thập phân sang dạng phân số mà DOLLARDE đọc được | Không | Có |
| EFFECT | `EFFECT(nominal_rate, npery)` | Lãi suất thực tế hằng năm từ lãi suất danh nghĩa | Không | Có |
| FV | `FV(rate, nper, pmt, [pv], [type])` | Giá trị tương lai của khoản đầu tư với khoản trả và lãi suất cố định | Không | Có |
| INTRATE | `INTRATE(settlement, maturity, investment, redemption, [basis])` | Lãi suất của một chứng khoán đầu tư toàn bộ | Không | Có |
| IPMT | `IPMT(rate, per, nper, pv, [fv], [type])` | Phần lãi của khoản trả trong một kỳ | Không | Có |
| IRR | `IRR(values, [guess])` | Tỉ suất hoàn vốn nội bộ của dòng tiền định kỳ | Không | Có |
| ISPMT | `ISPMT(rate, per, nper, pv)` | Tiền lãi trả trong một kỳ của khoản vay trả gốc đều | Không | Có |
| MIRR | `MIRR(values, finance_rate, reinvest_rate)` | Tỉ suất hoàn vốn nội bộ điều chỉnh của dòng tiền định kỳ | Không | Có |
| NOMINAL | `NOMINAL(effect_rate, npery)` | Lãi suất danh nghĩa hằng năm từ lãi suất thực tế | Không | Có |
| NPER | `NPER(rate, pmt, pv, [fv], [type])` | Số kỳ của khoản đầu tư với khoản trả và lãi suất cố định | Không | Có |
| NPV | `NPV(rate, value1, [value2], ...)` | Giá trị hiện tại ròng của dòng tiền định kỳ theo một tỉ lệ chiết khấu | Không | Có |
| PDURATION | `PDURATION(rate, pv, fv)` | Số kỳ để khoản đầu tư đạt một giá trị | Không | Có |
| PMT | `PMT(rate, nper, pv, [fv], [type])` | Khoản trả của khoản vay với khoản trả và lãi suất cố định | Không | Có |
| PPMT | `PPMT(rate, per, nper, pv, [fv], [type])` | Phần gốc của khoản trả trong một kỳ | Không | Có |
| PRICEDISC | `PRICEDISC(settlement, maturity, discount, redemption, [basis])` | Giá trên 100 mệnh giá của chứng khoán chiết khấu | Không | Có |
| PRICEMAT | `PRICEMAT(settlement, maturity, issue, rate, yld, [basis])` | Giá trên 100 mệnh giá của chứng khoán trả lãi khi đáo hạn | Không | Có |
| PV | `PV(rate, nper, pmt, [fv], [type])` | Giá trị hiện tại của khoản đầu tư với khoản trả và lãi suất cố định | Không | Có |
| RATE | `RATE(nper, pmt, pv, [fv], [type], [guess])` | Lãi suất mỗi kỳ của một niên kim | Không | Có |
| RECEIVED | `RECEIVED(settlement, maturity, investment, discount, [basis])` | Số tiền nhận khi đáo hạn của chứng khoán đầu tư toàn bộ | Không | Có |
| RRI | `RRI(nper, pv, fv)` | Lãi suất tương đương cho mức tăng của khoản đầu tư | Không | Có |
| SLN | `SLN(cost, salvage, life)` | Khấu hao đường thẳng cho một kỳ | Không | Có |
| SYD | `SYD(cost, salvage, life, per)` | Khấu hao theo tổng số năm cho một kỳ | Không | Có |
| VDB | `VDB(cost, salvage, life, start_period, end_period, [factor], [no_switch])` | Khấu hao số dư giảm dần giữa hai kỳ, có thể là kỳ lẻ | Không | Có |
| XIRR | `XIRR(values, dates, [guess])` | Tỉ suất hoàn vốn nội bộ của dòng tiền vào các ngày cho trước | Không | Có |
| XNPV | `XNPV(rate, values, dates)` | Giá trị hiện tại ròng của dòng tiền vào các ngày cho trước | Không | Có |
| YIELDDISC | `YIELDDISC(settlement, maturity, pr, redemption, [basis])` | Lợi suất hằng năm của chứng khoán chiết khấu | Không | Có |
| YIELDMAT | `YIELDMAT(settlement, maturity, issue, rate, pr, [basis])` | Lợi suất hằng năm của chứng khoán trả lãi khi đáo hạn | Không | Có |

## Kỹ thuật {#engineering}

33 hàm, chỉ dùng trong ô của sheet tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| BITAND | `BITAND(number1, number2)` | Phép AND từng bit của hai số nguyên | Không | Có |
| BITOR | `BITOR(number1, number2)` | Phép OR từng bit của hai số nguyên | Không | Có |
| BITXOR | `BITXOR(number1, number2)` | Phép XOR từng bit của hai số nguyên | Không | Có |
| BITLSHIFT | `BITLSHIFT(number, shift_amount)` | Dịch số sang trái một số bit | Không | Có |
| BITRSHIFT | `BITRSHIFT(number, shift_amount)` | Dịch số sang phải một số bit | Không | Có |
| DELTA | `DELTA(number1, [number2])` | 1 khi hai số bằng nhau, ngược lại 0 | Không | Có |
| GESTEP | `GESTEP(number, [step])` | 1 khi số không nhỏ hơn ngưỡng, ngược lại 0 | Không | Có |
| BESSELJ | `BESSELJ(x, n)` | Hàm Bessel Jn(x) | Không | Có |
| BESSELY | `BESSELY(x, n)` | Hàm Bessel Yn(x), còn gọi là hàm Weber hoặc Neumann | Không | Có |
| BIN2DEC | `BIN2DEC(number)` | Đổi số nhị phân sang thập phân | Không | Có |
| BIN2HEX | `BIN2HEX(number, [places])` | Đổi số nhị phân sang thập lục phân | Không | Có |
| BIN2OCT | `BIN2OCT(number, [places])` | Đổi số nhị phân sang bát phân | Không | Có |
| DEC2BIN | `DEC2BIN(number, [places])` | Đổi số thập phân sang nhị phân | Không | Có |
| DEC2HEX | `DEC2HEX(number, [places])` | Đổi số thập phân sang thập lục phân | Không | Có |
| DEC2OCT | `DEC2OCT(number, [places])` | Đổi số thập phân sang bát phân | Không | Có |
| HEX2BIN | `HEX2BIN(number, [places])` | Đổi số thập lục phân sang nhị phân | Không | Có |
| HEX2DEC | `HEX2DEC(number)` | Đổi số thập lục phân sang thập phân | Không | Có |
| HEX2OCT | `HEX2OCT(number, [places])` | Đổi số thập lục phân sang bát phân | Không | Có |
| OCT2BIN | `OCT2BIN(number, [places])` | Đổi số bát phân sang nhị phân | Không | Có |
| OCT2DEC | `OCT2DEC(number)` | Đổi số bát phân sang thập phân | Không | Có |
| OCT2HEX | `OCT2HEX(number, [places])` | Đổi số bát phân sang thập lục phân | Không | Có |
| IMAGINARY | `IMAGINARY(inumber)` | Hệ số ảo của số phức | Không | Có |
| IMARGUMENT | `IMARGUMENT(inumber)` | Góc của số phức, tính bằng radian | Không | Có |
| IMCONJUGATE | `IMCONJUGATE(inumber)` | Số phức liên hợp | Không | Có |
| IMREAL | `IMREAL(inumber)` | Hệ số thực của số phức | Không | Có |
| IMCOS | `IMCOS(inumber)` | Cos của số phức | Không | Có |
| IMCOSH | `IMCOSH(inumber)` | Cos hyperbol của số phức | Không | Có |
| IMSEC | `IMSEC(inumber)` | Sec của số phức | Không | Có |
| IMSECH | `IMSECH(inumber)` | Sec hyperbol của số phức | Không | Có |
| IMSIN | `IMSIN(inumber)` | Sin của số phức | Không | Có |
| IMSINH | `IMSINH(inumber)` | Sin hyperbol của số phức | Không | Có |
| IMDIV | `IMDIV(inumber1, inumber2)` | Chia một số phức cho số phức khác | Không | Có |
| IMSUB | `IMSUB(inumber1, inumber2)` | Trừ một số phức cho số phức khác | Không | Có |

## Cơ sở dữ liệu {#database}

11 hàm, chỉ dùng trong ô của sheet tab.

| Hàm | Cú pháp | Công dụng | Data | Sheet |
|---|---|---|---|---|
| DAVERAGE | `DAVERAGE(database, field, criteria)` | Trung bình một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DCOUNT | `DCOUNT(database, [field], criteria)` | Đếm các số trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DCOUNTA | `DCOUNTA(database, [field], criteria)` | Đếm các ô không trống trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DMAX | `DMAX(database, field, criteria)` | Số lớn nhất trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DMIN | `DMIN(database, field, criteria)` | Số nhỏ nhất trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DPRODUCT | `DPRODUCT(database, field, criteria)` | Nhân các số trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DSTDEV | `DSTDEV(database, field, criteria)` | Độ lệch chuẩn mẫu của một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DSTDEVP | `DSTDEVP(database, field, criteria)` | Độ lệch chuẩn tổng thể của một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DSUM | `DSUM(database, field, criteria)` | Cộng các số trong một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DVAR | `DVAR(database, field, criteria)` | Phương sai mẫu của một cột trên các bản ghi thoả tiêu chí | Không | Có |
| DVARP | `DVARP(database, field, criteria)` | Phương sai tổng thể của một cột trên các bản ghi thoả tiêu chí | Không | Có |

## Hàm bị từ chối {#functions-that-are-refused}

173 hàm sau hiện `#NAME?` với *Egret does not support … yet* trên cả hai loại tab, nhóm theo lý do:

- **Truy cập ra ngoài workbook:** `WEBSERVICE`, `FILTERXML`, `RTD`, `IMAGE`, `CALL`, `REGISTER.ID`.
- **Đọc ô, sheet hoặc workbook theo cách công thức không biết trước:** `INDIRECT`, `OFFSET`, `CELL`, `INFO`, `SHEET`, `SHEETS`, `FORMULATEXT`, `HYPERLINK`.
- **Cho kết quả mới mỗi lần tính:** `RAND`, `RANDBETWEEN`, `RANDARRAY`.
- **Định nghĩa tên hoặc hàm ngay trong công thức:** `LET`, `LAMBDA`, `BYCOL`, `BYROW`, `MAP`, `REDUCE`, `SCAN`, `MAKEARRAY`, `ISOMITTED`.
- **Trả về cả một mảng tràn sang các ô bên cạnh:** `FILTER`, `SORT`, `SORTBY`, `UNIQUE`, `SEQUENCE`, `TRANSPOSE`, `MMULT`, `MINVERSE`, `MUNIT`, `FREQUENCY`, `GROWTH`, `TREND`, `LINEST`, `LOGEST`, `MODE.MULT`, `TEXTSPLIT`, `CHOOSECOLS`, `CHOOSEROWS`, `EXPAND`, `HSTACK`, `VSTACK`, `WRAPCOLS`, `WRAPROWS`, `TAKE`, `DROP`, `TOCOL`, `TOROW`, `TRIMRANGE`.
- **Chưa được xây dựng:** `FORECAST.ETS`, `FORECAST.ETS.CONFINT`, `FORECAST.ETS.SEASONALITY`, `FORECAST.ETS.STAT`.
- **Kết quả chưa khớp Excel đủ sát:** `REGEXEXTRACT`, `REGEXREPLACE`, `REGEXTEST`, `SUBTOTAL`, `FINDB`, `LEFTB`, `LENB`, `MIDB`, `REPLACEB`, `RIGHTB`, `SEARCHB`, `ASC`, `ARABIC`, `DECIMAL`, `AREAS`, `HLOOKUP`, `LOOKUP`, `MDETERM`, `LCM`, `SERIESSUM`, `SUMX2MY2`, `SUMX2PY2`, `SUMXMY2`, `DOLLAR`, `FIXED`, `NUMBERVALUE`, `TEXTAFTER`, `TEXTBEFORE`, `WEEKNUM`, `BESSELI`, `BESSELK`, `ERF`, `ERF.PRECISE`, `ERFC`, `ERFC.PRECISE`, `COMPLEX`, `IMABS`, `IMCOT`, `IMCSC`, `IMCSCH`, `IMEXP`, `IMLN`, `IMLOG10`, `IMLOG2`, `IMPOWER`, `IMPRODUCT`, `IMSQRT`, `IMSUM`, `CONVERT`, `DGET`, `IMTAN`, `ACCRINT`, `ACCRINTM`, `COUPDAYSNC`, `COUPDAYBS`, `COUPDAYS`, `COUPNCD`, `COUPPCD`, `PRICE`, `YIELD`, `CUMIPMT`, `CUMPRINC`, `DURATION`, `MDURATION`, `FVSCHEDULE`, `ODDLPRICE`, `ODDLYIELD`, `TBILLEQ`, `TBILLPRICE`, `TBILLYIELD`, `STDEV.S`, `STDEV`, `VAR.S`, `VAR`, `STDEV.P`, `STDEVP`, `VAR.P`, `VARP`, `STDEVA`, `VARA`, `STDEVPA`, `VARPA`, `AVEDEV`, `DEVSQ`, `SKEW.P`, `PROB`, `CHISQ.TEST`, `CHITEST`, `F.DIST`, `F.DIST.RT`, `FDIST`, `T.DIST`, `GAMMALN`, `GAMMALN.PRECISE`, `TINV`, `T.INV.2T`, `T.INV`, `F.INV.RT`, `FINV`, `F.INV`, `PERMUT`, `BETAINV`, `BETA.INV`, `CONFIDENCE.T`, `GAMMA.DIST`, `GAMMADIST`, `BETADIST`, `BETA.DIST`.
- **Đã lên kế hoạch, chưa có:** `ECMA.CEILING`, `PERCENTOF`, `ARRAYTOTEXT`, `VALUETOTEXT`, `BINOM.DIST.RANGE`, `ODDFPRICE`, `ODDFYIELD`.

## Đọc thêm {#further-reading}

- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
