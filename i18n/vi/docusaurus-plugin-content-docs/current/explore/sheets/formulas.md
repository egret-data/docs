---
sidebar_position: 2
---

# Công thức và cột tính toán {#formulas-and-calculated-columns}

Egret Sheets hiểu công thức Excel ở hai nơi:

- Trên **data tab**, dưới dạng **cột tính toán** (calculated column): một công thức như `=[@Revenue]-[@Cost]` mà query
  engine tính cho mọi dòng của nguồn, dưới danh tính người đang xem workbook. Bạn sắp xếp, lọc và tóm tắt cột tính toán như
  mọi cột nguồn.
- Trên **sheet tab**, dưới dạng **công thức ô** trong lưới A1, cho dữ liệu nhập, giả định và bảng tổng hợp. Xem
  [Sheet tab](explore/sheets/sheet-tabs.md).

Cả hai dùng cùng cú pháp Excel và cùng danh sách hàm; xem [Danh sách hàm](explore/sheets/functions.md) để biết hàm nào
dùng được ở đâu.

![Cột tính toán Fee rate được chọn trên data tab Orders: công thức =[@fee]/[@amount] hiện trên thanh công thức, và khi rê chuột lên ô #DIV/0! hiện Division by zero in row 2](/img/platform/sheets/sheets-calc-column-light.png)

## Viết công thức {#write-a-formula}

Công thức bắt đầu bằng `=` và dùng cú pháp Excel tiếng Anh: `,` giữa các đối số, `.` làm dấu thập phân, các toán tử
`+ - * / ^ & = <> < <= > >= %`, dấu trừ một ngôi và dấu ngoặc.

### Tham chiếu {#references}

| Viết | Nghĩa | Ở đâu |
|---|---|---|
| `[@Revenue]` | Giá trị **Revenue** của cùng dòng. Trong công thức dòng, `[Revenue]` cũng có nghĩa như vậy | Data tab |
| `Sales[Revenue]` | Toàn bộ cột **Revenue** của data tab **Sales**. Chỉ dùng làm đối số của hàm tổng hợp hoặc hàm tra cứu | Data tab và sheet tab |
| `A1`, `$A$1`, `A1:C9`, `A:A`, `1:1` | Một ô, một ô tuyệt đối, một vùng, cả cột, cả dòng | Sheet tab |
| `Inputs!B2`, `'Q1 plan'!B2` | Một ô trên sheet tab khác | Sheet tab |

Đặt tên tab có khoảng trắng hoặc ký hiệu trong dấu nháy: `'Sales 2026'[Revenue]`. Trong `[ ]`, đặt `'` trước `[`, `]`, `#`
hoặc `'` trong tên cột (quy tắc của Excel). Tên tab không được bắt đầu hoặc kết thúc bằng `'`, nên tên trong dấu nháy
không bao giờ mơ hồ.

Trên sheet tab, tham chiếu tới sheet tab khác phải viết đúng tên tab, kể cả hoa thường: với tab tên *Data*, `=data!A1` cho
`#REF!` (*This formula refers to a sheet that does not exist*). Excel thì chấp nhận.

Tham chiếu ô trên data tab là lỗi: *Cell references work on sheet tabs only; use [@Column] here*.

### Giá trị {#values}

Egret theo quy tắc của Excel trên cả hai loại tab:

- Ô trống (`NULL` của nguồn, ô rỗng) là `0` khi tính toán, `""` khi nối bằng `&` và FALSE trong phép logic.
- Chữ trông như số được đổi sang số khi tính: `"3"+1` là `4`, `"a"+1` là `#VALUE!`.
- `ROUND` làm tròn nửa ra xa số 0.
- Vị trí ký tự bắt đầu từ 1. `FIND` phân biệt hoa thường; `SEARCH` thì không và hiểu ký tự đại diện `*`, `?` và `~`.
- Điều kiện như `">10"`, `"<>x"`, `"=a*"` hay `"east"` hoạt động như Excel và không phân biệt hoa thường. `"="` khớp ô
  trống, `"<>"` khớp ô không trống.
- Lỗi đi xuyên qua công thức như trong Excel. `IFERROR` và `IFNA` bắt lỗi, còn `IF` chỉ báo lỗi từ nhánh nó chọn.
  `ISNUMBER`, `ISTEXT` và `ISBLANK` trả FALSE cho lỗi, còn `COUNTA` đếm cả ô lỗi.
- Kết quả quá lớn so với kiểu số cho `#NUM!`.

### Giới hạn kích thước {#size-limits}

Một công thức dài tối đa **8.192 ký tự**, lồng tối đa **64** mức và có tối đa **2.000** thành phần (hàm, tham chiếu và giá
trị). Công thức lớn hơn bị từ chối với *This formula is too large or too deeply nested*.

Trên data tab, mọi cột tính toán của một tab cộng lại cũng phải vừa một truy vấn. Khi không vừa, các cột không vừa bị đánh
dấu hỏng với cùng thông báo, còn các cột khác vẫn chạy.

Trên sheet tab, một công thức phủ tối đa **4.194.304 ô** trong các vùng của nó (tính theo kích thước từng vùng, có dữ liệu
hay không): *This formula covers more than 4,194,304 cells; use smaller ranges*. Vùng dựng bằng công thức, như
`A1:INDIRECT("B5")`, bị từ chối: *Ranges built by a formula are not supported; use a fixed range such as A1:B10*. Cả hai cho
`#VALUE!`. Công thức mà engine tính toán không đọc được an toàn, ví dụ `=Sheet1!INDIRECT("A1")`, cho `#ERROR!` với
*This formula could not be read*.

## Thêm cột tính toán {#add-a-calculated-column}

Bạn cần workbook mà bạn sửa được.

1. Mở menu của cột mà cột mới sẽ đứng sau và chọn **Add calculated column**. (Trong mục **Columns**, mở bằng **Data → Columns…**,
   nút **Add calculated column** thêm cột vào cuối.)
2. Trong **Add calculated column**, nhập **Name** và **Formula**, ví dụ `=[@Revenue]-[@Cost]`.
3. Nhấn **Add column** (hoặc Enter).

Tên phải mới trong tab, không phân biệt hoa thường, so với cả cột nguồn lẫn cột tính toán: *A column named “…” already
exists.* Một tab có tối đa **50** cột tính toán: *A tab can have at most 50 calculated columns.*

Server kiểm tra giới hạn workspace `max_calc_columns` (mặc định 50, xem [Cài đặt và giới hạn](explore/sheets/settings.md))
khi lưu workbook. Lần lưu có nhiều cột tính toán hơn trên một tab bị từ chối với `400`, `details.field` =
`tabs[i].calculated`: *at most 50 calculated columns per tab (got 51)*. Hộp thoại luôn đếm tới 50, nên khi giới hạn thấp hơn
thì lần lưu mới báo từ chối.

Khi admin hạ `max_calc_columns` xuống dưới số cột một tab đang có, workbook vẫn dùng được: lần lưu giữ nguyên các cột tính
toán của tab (cùng số lượng và công thức, nên đổi tên vẫn qua) hoặc bớt cột được chấp nhận. Thêm cột hoặc sửa công thức trên
tab đó bị từ chối cho tới khi tab về dưới giới hạn. Khi đọc một tab vượt giới hạn, các cột thừa hiện lỗi: *This tab has more
calculated columns than the workspace allows*.

Server kiểm tra từng cột tính toán khi lưu workbook, và từ chối cột sai với `400 invalid_input`, `details.field` =
`tabs[i].calculated[j].id`, `.name` hoặc `.formula`:

| Quy tắc | Thông báo |
|---|---|
| Id là `c_` cộng 1 tới 30 chữ thường, chữ số hoặc `_` | *a calculated column id must match c_[a-z0-9_]{1,30}* |
| Id không trùng trong tab | *duplicate calculated column id `c_net`* |
| Tên không để trống | *a calculated column needs a name* |
| Tên, sau khi bỏ khoảng trắng hai đầu và không phân biệt hoa thường, không trùng cột tính toán khác hay cột nguồn | *another column is already named `Net`* |
| Công thức bắt đầu bằng `=` | *a formula starts with `=`* |
| Công thức dài tối đa 8.192 ký tự | *a formula is at most 8192 characters* |

Cột mới được engine tính trên mọi dòng, dưới danh tính từng người xem, nên người có row filter chỉ thấy kết quả trên các
dòng của mình.

### Sửa, đổi tên, xoá, di chuyển và định dạng {#edit-rename-delete-move-and-format}

| Việc | Cách làm |
|---|---|
| Sửa công thức | Chọn **Edit formula** trong menu cột, hoặc chọn tiêu đề cột hay một ô bất kỳ của cột: công thức hiện trên thanh công thức phía trên lưới. Sửa rồi nhấn Enter; Esc trả lại công thức đã lưu |
| Đổi tên | **Rename…** trong menu cột. Các công thức dùng tên cũ được viết lại khi lưu workbook: `[@Cũ]` trong cùng tab và `Tab[Cũ]` ở tab khác. Đổi tên data tab cũng viết lại `Tab[…]` như vậy |
| Xoá | **Delete column** trong menu cột, rồi **Delete** trong *Delete column “…”?*. Các công thức dùng cột này báo lỗi. Undo khôi phục lại |
| Di chuyển | Kéo tiêu đề, hoặc **Move left** / **Move right** trong mục **Columns** |
| Định dạng | **Format** trong menu cột, như với cột nguồn |

![Menu cột của cột tính toán Fee rate, với Rename…, Edit formula, Format, Add calculated column và Delete column](/img/platform/sheets/sheets-calc-column-menu-light.png)

Khi chưa chọn gì hoặc đang chọn cột nguồn, thanh công thức báo *Select a calculated column to see and edit its formula.*
Nếu bạn chỉ đọc được workbook, thanh hiện công thức nhưng không cho sửa.

### Sắp xếp, lọc và tóm tắt {#sort-filter-and-summarise}

Cột tính toán được sắp xếp, lọc và tóm tắt trên engine như cột nguồn. Hộp **Filter…** của cột tính toán có thêm toán tử **is an error**, giữ lại các dòng mà công thức báo lỗi. Khi sắp xếp theo cột tính toán, giá trị đứng trước (theo thứ tự bạn chọn), rồi tới lỗi,
rồi tới ô trống, ở cả hai chiều.

## Quy tắc trên data tab {#rules-on-data-tabs}

Cột tính toán là một biểu thức SQL với một kiểu dữ liệu, nên có vài điểm khác ô bảng tính:

- **Một kiểu cho mỗi cột.** Kết quả khác kiểu bị từ chối, ví dụ *Both results of IF must be numbers, or both text*. Số
  nguyên và số thập phân trộn với nhau thì được.
- **`IF` hai đối số** cho ô trống, không phải FALSE, khi điều kiện sai và kết quả kia không phải giá trị đúng/sai.
- **Tham chiếu vòng.** Cột tham chiếu tới chính nó qua các cột khác bị đánh dấu hỏng và mọi ô hiện `#REF!` với *This
  formula refers to itself through Net → Margin → Net*.
- **Cả cột** (`Sales[Revenue]`) chỉ đặt trong `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, một hàm tổng hợp có điều
  kiện (`SUMIFS` và các hàm tương tự) hoặc một hàm tra cứu. Mọi vùng của một hàm phải từ cùng một tab.
- **Tra cứu** tìm trong một data tab **khác** trên **cùng database**, và chỉ tìm khớp chính xác, từ đầu đến cuối:
  - `XLOOKUP` với `match_mode` 0 và `search_mode` 1 (mặc định); chế độ khác bị từ chối.
  - `INDEX` chỉ ở dạng `INDEX(Tab[column], MATCH(value, Tab[key], 0))`; `MATCH` chỉ dùng trong dạng đó.
  - `VLOOKUP` chỉ ở dạng `VLOOKUP(value, Tab[key], 1, FALSE)` (hoặc `0` thay cho FALSE). Vùng data tab chỉ có một cột,
    nên hàm trả về chính khoá khớp; muốn lấy cột khác thì dùng `XLOOKUP`. Khớp gần đúng (`TRUE` hoặc bỏ đối số thứ tư) bị
    từ chối với *On data tabs VLOOKUP finds exact matches only: end it with FALSE (or 0)*, còn số cột khác 1 bị từ chối với
    *On data tabs VLOOKUP looks in one column, so the column number must be 1; use XLOOKUP to return another column*.
  - Tra cứu khác database bị từ chối: *Lookups work between data tabs on the same database*.
  - Khi một khoá xuất hiện nhiều lần, dòng đầu tiên thắng. Không khớp cho `#N/A`.
  - Tra cứu đọc các cột **nguồn** của tab kia. Chưa tra cứu được cột tính toán của tab khác: chúng hiện `#REF!` như cột không
    tồn tại.
  - Tab tra cứu mà bạn không đọc được (không có quyền với bảng của nó, hoặc tab không mở được) cho `#REF!` ở các ô dùng nó.
- **`TODAY()` và `NOW()`** là thời điểm tab được mở, tính tới phút, theo giờ **UTC**. Chúng không đổi khi bạn cuộn;
  **Refresh** hoặc mở lại tab sẽ cập nhật chúng. Khi tab được đọc mà không có session đang mở (ví dụ qua API không kèm
  `session`), chúng là đầu khung 10 phút hiện tại, nên có thể chậm tới **10 phút**.
- **Chỉ Trino.** Cột tính toán được biên dịch cho Trino. Trên data tab thuộc engine khác (StarRocks), mọi cột tính toán hiện
  `#VALUE!` với *Calculated columns need a Trino connection*; các cột nguồn vẫn đọc bình thường.
- **`TEXT`** nhận các mã `0`, `#,##0`, phần thập phân như `0.00`, `%` ở cuối, các phần ngày giờ `yyyy`, `yy`, `m`, `mm`,
  `mmm`, `mmmm`, `d`, `dd`, `ddd`, `dddd`, `h`, `hh`, `s`, `ss`, `AM/PM`, và các dấu phân cách `- / : . ,` cùng khoảng
  trắng. Mã khác cho *This format code works on sheet tabs only*.
- **Điều kiện đọc từ ô.** `COUNTIF(Sales[Name], [@Crit])` và các hàm tổng hợp có điều kiện khác có thể lấy điều kiện từ
  một cột của dòng. Điều kiện bằng (một giá trị thường) chạy với số dòng bất kỳ. Điều kiện có toán tử hoặc ký tự đại diện
  (`">5"`, `"a*"`) đọc theo cách này chỉ chạy khi tab nguồn có tối đa **50.000** dòng; quá mức đó ô hiện `#VALUE!` với
  *This criterion reads operators or wildcards from a cell, which only works on tabs of up to 50,000 rows; use a fixed
  criterion or filter the tab first*.
- Một số hàm hiện chỉ dùng được trên sheet tab; [Danh sách hàm](explore/sheets/functions.md) đánh dấu chúng.

### Khác biệt đã biết so với Excel {#known-differences-from-excel}

Trên data tab, các công thức sau cho kết quả khác Excel. Chúng được kiểm tra với query engine ở mỗi lần build, và danh sách
sẽ ngắn lại khi được sửa:

| Công thức | Excel | Data tab | Lý do |
|---|---|---|---|
| `IF(cond, value)` khi điều kiện sai | FALSE | Trống | Một cột chỉ có một kiểu, nên nhánh thiếu là ô trống của kiểu cột |
| `IFERROR(x, 0)`, `IFNA(x, "none")` khi `x` trống | `0` (hoặc chuỗi rỗng) | Trống | Ô trống đi qua nguyên vẹn |
| `COUNT("3", 1)` | 2 | 1 | Chuỗi trông như số không được đếm |
| `COUNT(1/0, 1)` | 1 | 2 | Đối số lỗi được đếm thay vì bỏ qua |
| `SUM([@Note], 1)`, cả `AVERAGE`, `MIN`, `MAX`, khi `Note` là chữ | Bỏ qua chữ | `#VALUE!` | Chữ từ một cột không được bỏ qua |
| `TEXT([@Note], "0")` khi `Note` là chữ | Giữ nguyên chữ | `#VALUE!` | `TEXT` chỉ nhận số và ngày |
| `YEAR`, `MONTH`, `DAY` của ngày cộng một số, ngày viết dạng chữ, hoặc số serial | Năm, tháng hoặc ngày | `#VALUE!` | Chúng chỉ nhận cột ngày |
| `IFERROR`, `IFNA` hoặc `SWITCH` có số ở một bên và chữ ở bên kia | Giá trị nào cũng được | Bị từ chối | Một cột chỉ có một kiểu |
| Mảng viết trực tiếp như `{1,2,3}` | Hỗ trợ | Bị từ chối | Data tab chưa hỗ trợ; hãy tra cứu sang tab khác |

Trên sheet tab, các công thức này chạy như Excel.

## Trình soạn công thức {#the-formula-editor}

Cùng một trình soạn được dùng trên thanh công thức của data tab, trong **Add calculated column** và trong ô của sheet tab.

- **Gợi ý hàm.** Gõ tên hàm sau `=`, một toán tử, `(` hoặc `,` sẽ liệt kê tối đa 8 hàm khớp kèm cú pháp và mô tả. Tab hoặc
  nhấp chuột chèn tên hàm và `(`. Enter chỉ chọn sau khi bạn di chuyển trong danh sách bằng phím mũi tên.
- **Trợ giúp đối số.** Bên trong một hàm, tooltip hiện cú pháp với đối số hiện tại in đậm và công dụng của đối số đó.
- **Kiểm tra khi gõ.** Khoảng một phần tư giây sau khi bạn ngừng gõ, Egret kiểm tra công thức và gạch đỏ phần sai, kèm lý do
  dưới trình soạn.
- **Tham chiếu có màu.** Mỗi tham chiếu trong công thức có màu riêng; cùng một tham chiếu giữ cùng màu.
- **F4** xoay vòng tham chiếu ô tại con trỏ qua `A1 → $A$1 → A$1 → $A1`. **F2** chuyển giữa di chuyển con trỏ và trỏ vào
  ô bằng phím mũi tên.

Nếu server chưa cung cấp được trợ giúp công thức, trình soạn báo *Formula help is not available yet. You can still save a
formula; it is checked when the workbook saves.*

![Add calculated column với =SU trong ô Formula: gợi ý hàm liệt kê SUM, SUMIF và SUMIFS kèm nhóm hàm, bên cạnh là SUM(value1, [value2], …) Adds numbers](/img/platform/sheets/sheets-calc-dialog-autocomplete-light.png)

![Add calculated column với =ROUND([@amount]/2, đang gõ: trợ giúp đối số hiện ROUND(value, digits) với digits in đậm và The digits](/img/platform/sheets/sheets-formula-editor-signature-light.png)

<!-- TODO(F2): clicking a header to insert [@Col] / Tab[Col] and the matching coloured borders on the grid exist in the editor but are not wired to the grid yet; document them when they are. -->

## Lỗi {#errors}

Công thức không cho ra giá trị sẽ hiện lỗi Excel. Trên data tab, di chuột lên ô lỗi để đọc lý do, kèm số dòng: *Division by
zero: Cost is 0 in row 1,204*.

| Lỗi | Lý do thường gặp và nội dung khi di chuột |
|---|---|
| `#DIV/0!` | *Division by zero: … is 0* |
| `#N/A` | *No match found* (tra cứu, hoặc `IFS`/`SWITCH` không khớp) |
| `#VALUE!` | *… is not a number*, *A value is not a valid date*, *A value has the wrong type*, công thức quá lớn, kết quả khác kiểu, dạng tra cứu hoặc mã định dạng bị từ chối |
| `#REF!` | *There is no column named …*, *There is no tab named …*, *This formula refers to itself through …*, *A column this formula uses was deleted* |
| `#NAME?` | *Egret does not support … yet* (hàm không có trong danh sách), *This formula is not valid* |
| `#NUM!` | *A number is out of range*; *A date in this formula is out of range* (công thức sheet tab có ngày nằm ngoài khoảng Egret tính được, như `=DATE(2020,99999999,1)` hoặc `=EDATE(1,99999999)`; phần còn lại của sheet vẫn tính bình thường) |
| `#CIRC!` | Tham chiếu vòng giữa các ô của sheet tab |
| `#ERROR!` | *This formula could not be read* (công thức sheet tab mà engine tính toán không đọc được an toàn) |

Cột tính toán có công thức không biên dịch được là cột **hỏng**: nó vẫn nằm trong tab và mọi ô hiện lỗi. Danh sách **Broken
formulas** phía trên thanh công thức nêu từng cột hỏng kèm lý do và nút **Fix**, chọn cột đó và đặt con trỏ vào thanh công
thức.

Khi server từ chối lưu vì một cột tính toán (xem các quy tắc ở [Thêm cột tính toán](#add-a-calculated-column)), cột đó
cũng có trong danh sách, kèm *Not saved:* và lý do của server, ví dụ *Not saved: The formula calls a function that does not
exist.* Dòng này mất đi khi bạn xoá cột hoặc đổi tên hay công thức của nó.

![Danh sách Broken formulas: 1 column has a broken formula, cột Rounded với Not saved: The formula calls a function that does not exist, và nút Fix](/img/platform/sheets/sheets-broken-formulas-light.png)

Egret không bao giờ hiện thông báo lỗi gốc của query engine; các lý do ở trên là câu của chính Egret.

## Data tab trong công thức sheet tab {#data-tabs-in-sheet-tab-formulas}

Một ô sheet tab có thể tổng hợp hoặc tra cứu cột của data tab, ví dụ:

```text
=SUMIFS(Sales[Revenue], Sales[Region], B2)
=XLOOKUP(A2, Customers[id], Customers[name], "not found")
```

Các hàm sau nhận cột data tab trên sheet tab: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, `SUMIF`, `SUMIFS`,
`COUNTIF`, `COUNTIFS`, `AVERAGEIF`, `AVERAGEIFS`, `MINIFS`, `MAXIFS`, `XLOOKUP`, `VLOOKUP` và `INDEX`/`MATCH`. Các đối số
khác có thể là bất cứ gì một ô sheet tab chứa được: một giá trị, một ô như `B2`, hoặc một công thức khác. Lời gọi tuân theo
[quy tắc trên data tab](#rules-on-data-tabs), nên tra cứu chỉ tìm khớp chính xác.

Ô như vậy được engine tính **cho từng người xem**, dưới danh tính người đó: row filter và mask cột của họ được áp dụng, nên
hai người mở cùng workbook có thể thấy tổng khác nhau ở cùng một ô. Công thức dùng mọi dòng của data tab mà người xem được
đọc, không phải các dòng mà bộ lọc của tab đang hiện. Kết quả **không bao giờ được lưu**: nó chỉ có trong workbook đang mở
của người xem. Khi mở workbook, mỗi data tab được ghim vào snapshot hiện tại nếu có thể, nên mọi công thức đọc data tab trong
phiên đó đọc cùng dữ liệu cho tới khi **Refresh**.

Trong workbook có [điểm refresh](explore/sheets/index.md#refresh-point), công thức đọc dữ liệu của điểm đó, đúng dữ liệu mà
data tab đang hiện. Nếu engine không còn giữ dữ liệu đó, cả data tab lẫn công thức đều đọc dữ liệu mới nhất.

**Cột tính toán** của data tab cũng đọc được, ví dụ `SUM(Orders[Net])`. Có hai loại không đọc được, và được xử lý như cột
không tồn tại: cột tính toán tự đọc một data tab khác, và cột có công thức bị lỗi.

**Tra cứu lồng nhau.** Một đối số có thể dùng kết quả của lời gọi data tab khác, ví dụ
`=XLOOKUP(XLOOKUP(A2, Orders[id], Orders[customer]), Customers[id], Customers[name])`. Mỗi mức chờ mức nó dùng, tối đa
**4 mức**; lời gọi sâu hơn hiện `#N/A` với *Too many nested data-tab lookups (more than 4 levels)*. Các lời gọi trên cùng
data tab ở cùng mức chạy chung một truy vấn, và được tách thành nhiều truy vấn khi có hơn 200.

| Trường hợp | Ô | Thông báo |
|---|---|---|
| Cột data tab nằm ngoài các hàm trên, như `=Sales[Revenue]` hoặc `=Sales[Revenue]*2` | `#VALUE!` | *Use a data tab column inside SUM, SUMIFS, … or XLOOKUP* |
| Data tab bạn không đọc được | `#REF!` | *You do not have access to …* (tên bảng) |
| Cột bị mask với bạn | `#VALUE!` | *The column … is masked for you* |
| `INDEX` hoặc `MATCH` ở dạng khác các dạng nêu trên, ví dụ `=INDEX(Sales[Revenue], 3)`. Các công thức khác giữ nguyên giá trị | `#VALUE!` | *On data tabs INDEX works only as INDEX(Tab[column], MATCH(value, Tab[key], 0))* |
| Hơn **20** truy vấn data tab trong một lần tính (mỗi data tab và mỗi tầng lồng nhau một truy vấn, nhiều hơn khi một tầng có trên 200 lời gọi) | `#VALUE!` | *This sheet reads too many data-tab columns at once; split it into smaller sheets* |
| Giá trị không được đọc: lần tính 5 giây không còn thời gian để bắt đầu truy vấn (truy vấn đã bắt đầu thì chỉ được dùng phần thời gian còn lại) | `#VALUE!` | *The calculation ran out of time before this value could be read; try again* |
| Cột của hai data tab trong một hàm | `#VALUE!` | *Use columns of one data tab inside a single function* |
| Cột của data tab trên hai database trong một hàm | `#VALUE!` | *Data tabs on different databases cannot be used in one formula function* |
| Các lời gọi data tab chờ lẫn nhau | `#VALUE!` | *This formula refers to itself* |

**Cột tính toán** dựng trên một cột bị mask với bạn không bị từ chối: nó được tính trên các giá trị đã mask, như trên
chính data tab đó.

Hai lỗi cuối không được giữ lại: lần tính kế tiếp (lần sửa kế tiếp, hoặc khi mở lại workbook) hỏi lại engine. Một truy vấn
không bao giờ chạy lâu hơn thời gian còn lại của lần tính (xem giới hạn 5 giây ở
[Sheet tab](explore/sheets/sheet-tabs.md#limits)).

Kết quả đọc từ data tab được dùng lại tối đa **60 giây**; sau đó lần tính kế tiếp đọc lại, nên thay đổi quyền của bạn
(row filter hay mask mới, hoặc quyền bị thu hồi) hiện ra trong ô sheet tab trong khoảng một phút.

Nếu bạn mất quyền với một data tab sau khi workbook đã mở, các ô dùng nó cho `#REF!` với *There is no tab named …* thay vì
*You do not have access to …*.

Để kết hợp hai data tab, dùng mỗi tab một hàm: `=SUM(Orders[amount]) - SUM(Refunds[amount])`.

## Ai thấy gì {#who-sees-what}

- Cột tính toán và kết quả sheet tab, kể cả công thức sheet tab đọc data tab, được tính cho người xem và **không bao giờ
  được lưu**: workbook chỉ giữ chữ của công thức và những gì đã gõ. Row filter và mask của từng người xem được áp dụng.
- Cột tính toán trên cột **bị mask** cho ra thứ engine trả về với dữ liệu đã mask (chuỗi đã mask hoặc ô trống), không bao
  giờ là giá trị gốc. Tiêu đề hiện biểu tượng mask khi một cột mà nó phụ thuộc bị mask với bạn: trực tiếp, qua các cột tính
  toán khác, hoặc qua tra cứu sang tab khác.
- Giá trị **dán** từ data tab vào sheet tab được lưu lại, và mọi người mở được workbook đều thấy; xem
  [Copy, dán và fill](explore/sheets/sheet-tabs.md#copy-cut-and-paste).

## Đọc thêm {#further-reading}

- [Danh sách hàm](explore/sheets/functions.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Egret Sheets](explore/sheets/index.md)
