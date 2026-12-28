---
sidebar_position: 5
---

# Import và export {#import-and-export}

Tải một tab, hoặc các ô bạn đã chọn, về dạng file CSV hoặc Excel, và đưa một file CSV hoặc Excel vào workbook thành một
[sheet tab](explore/sheets/sheet-tabs.md) mới. Cả hai nằm trong menu **File** của màn hình workbook.

![Menu File của workbook Revenue 2026 trên data tab Orders: Import file…, Export tab as Excel (.xlsx), Export tab as CSV, và hai mục Export selection bị mờ kèm Select cells on a data or sheet tab to export them](/img/platform/sheets/sheets-file-menu-io-light.png)

## Ai được import và export {#who-can-import-and-export}

| Thao tác | Bạn cần |
|---|---|
| Export một tab hoặc vùng chọn | Quyền đọc workbook và quyền `sheet:export` (cấp sẵn cho `ws_editor` và `ws_admin`) |
| Import một file | Workbook bạn sửa được (`sheet:write` và quyền ghi trên workbook) |

Người xem của workspace (`ws_viewer`) không có thao tác nào: các mục **Export** không hề có trong menu **File**, còn
**Import file…** bị mờ kèm *You can view this workbook but not edit it*. Một editor chỉ được đọc một workbook vẫn export
được workbook đó, vì export không thay đổi nó.

## Export {#export}

1. Mở tab bạn cần. Muốn export một phần, hãy chọn các ô trước (trên data tab hoặc sheet tab).
2. Mở **File** và chọn một trong các mục:
   - **Export tab as Excel (.xlsx)** hoặc **Export tab as CSV**: cả tab.
   - **Export selection as Excel (.xlsx)** hoặc **Export selection as CSV**: chỉ các ô đang chọn. Bị mờ kèm
     *Select cells on a data or sheet tab to export them* khi chưa chọn gì, và trên tab pivot, tab chart.

Bạn cũng có thể nhấp chuột phải vào một tab trên dải tab và chọn **Download as CSV** hoặc **Download as Excel (.xlsx)**.
Trên chart tab, hai mục này là **Download data as CSV** và **Download data as Excel (.xlsx)**: file chứa bảng kết quả
của biểu đồ.

Khi trên sheet có bảng kết nối, cả hai menu ghi dưới mỗi định dạng file sẽ chứa gì của các bảng đó. Gợi ý của Excel nêu giới hạn số dòng export của workspace: sheet và các bảng vượt mức đó bị cắt tại đó, và hộp Downloads báo như vậy.

![Menu File trên một sheet có bảng kết nối. Dưới Export tab as Excel: Its tables' rows up to the 1,000,000-row export limit, on their own sheets when long. Dưới Export tab as CSV: Tables in place; a long one may have only its first rows](/img/platform/sheets/sheets-export-tables-menu-light.png)

### Xuất một bảng kết nối {#export-a-table}

File của một sheet có cả các [bảng kết nối](./objects.md) của nó, nhưng trong CSV một bảng dài có thể chỉ có các dòng đầu. Để lấy mọi
dòng của một bảng trong một file riêng:

- Mở menu ở đầu bên phải dòng tên bảng, hoặc nhấp chuột phải vào dòng đó, rồi chọn **Download as CSV** hoặc **Download as Excel
  (.xlsx)**. Bạn cần `sheet:export`, không cần quyền sửa: menu của người chỉ đọc chỉ có hai mục này.
- Hoặc nhấp vào bảng, mở **File** và chọn **Export table “Orders” as Excel (.xlsx)** hoặc **as CSV**. Nếu sheet chỉ có một bảng, bạn không cần
  nhấp vào bảng trước; nếu có nhiều bảng, hai mục này bị mờ với dòng *Select a table first*.

![Menu của bảng Orders với người chỉ đọc: Download as CSV và Download as Excel (.xlsx)](/img/platform/sheets/sheets-export-table-reader-light.png)

File chứa mọi dòng của bảng, với bộ lọc, thứ tự sắp xếp và các cột đang hiện, đúng như bạn thấy.

### File chứa gì {#what-the-file-holds}

File chứa tab đúng như **bạn** thấy:

| Tab | File chứa gì |
|---|---|
| Data tab | Mọi dòng của view, với bộ lọc, thứ tự sắp xếp, các cột đang hiện (theo thứ tự của chúng) và cột tính toán, tại snapshot đang hiển thị. Giá trị bị che vẫn bị che, bộ lọc dòng vẫn áp dụng |
| Sheet tab | Giá trị của các ô đã dùng (kết quả công thức, không phải công thức). File Excel còn giữ [hình thức của tab](#formats-in-an-excel-file) |
| Tab pivot hoặc chart | Bảng kết quả, dạng phẳng |

Dòng đầu tiên là tên cột; với CSV của sheet tab, đó là các chữ cái cột A, B, C… File Excel của sheet tab không có dòng
này: mỗi ô giữ nguyên địa chỉ của nó, nên C3 vẫn là C3 trong file, kể cả khi bạn export một vùng chọn. File có tên
*Workbook - Tab.csv* hoặc *Workbook - Tab.xlsx*.

Bảng lấp đầy cả sheet (**Fill the sheet** trong menu của nó) được export như một data tab. Các bảng kết nối khác nằm trong
[file của sheet chứa chúng](#connected-tables-in-the-file).

### Bảng kết nối trong file {#connected-tables-in-the-file}

[Bảng kết nối](explore/sheets/connected-tables.md) trên một sheet tab nằm trong file đúng chỗ của nó trên sheet: một dòng ghi tên bảng, rồi
tên các cột, rồi các dòng. Bộ lọc, thứ tự sắp xếp, các cột đang hiện và cột tính toán của bảng đều áp dụng. Dữ liệu được đọc bằng quyền
của **bạn**, nên mask và bộ lọc dòng áp dụng như trên màn hình. Mọi ô khác giữ nguyên địa chỉ.

Khi bảng lớn hơn chỗ của nó trên sheet, kết quả tuỳ loại file:

| | Excel | CSV |
|---|---|---|
| Bảng vừa với chỗ của nó | Mọi dòng, tại chỗ | Mọi dòng, tại chỗ |
| Nhiều dòng hoặc cột hơn chỗ của nó hiện được | Các dòng đầu tại chỗ, và **mọi** dòng và cột trên một worksheet riêng mang tên bảng | Xem bên dưới |
| Bạn export một vùng chọn | Chỉ các ô đang chọn | Chỉ các ô đang chọn |
| Bạn không được đọc nguồn của bảng | Chỉ có tên bảng | Chỉ có tên bảng |

Trong Excel, dòng ghi tên cho biết phần còn lại ở đâu: *Orders: first 8 of 48,210 rows. All rows are on the sheet "Orders".* Tên mà Excel
không nhận làm tên worksheet sẽ được đổi: tối đa 31 ký tự, `_` thay cho các ký tự như `/` và `:`, và thêm `(2)` khi tên đã có.

File CSV chỉ có một lưới:

- **Mọi dòng chạy tiếp xuống dưới chỗ của bảng** khi đó là bảng duy nhất có nhiều dòng hơn chỗ của nó, và bên dưới, trong các cột của
  bảng, không có ô có dữ liệu, pivot hay bảng nào khác. Các ô bên cạnh giữ nguyên dòng của chúng.
- **Nếu không, file chỉ có các dòng đầu,** đúng bằng số dòng chỗ đó hiện được. Hộp Downloads báo: *The file has the first 8 rows of
  "Orders". For all rows, export the sheet as Excel or download the table by itself.*
- **Các cột không vừa chỗ của bảng** có trong file khi bên phải bảng không có gì. Nếu không, thông báo cho biết file có bao nhiêu cột.

![Hộp Downloads sau khi xuất CSV của một sheet có ba bảng. Missing: các dòng của Payroll, không có quyền đọc nguồn. Missing: chỉ có 8 dòng đầu của Orders. Note: Customers có dữ liệu mới nhất](/img/platform/sheets/sheets-export-tables-notes-light.png)

*Missing* là các dòng không có trong file; *Note* là dữ liệu chỉ mới hơn so với trên màn hình của bạn. Khi có hơn ba ghi chú, nhấn **Show … more
notes**. Hộp Downloads còn báo khi:

- **Một bảng không có trong file:** *The rows of "Orders" are not in this file: you do not have access to its source.* File có tên bảng,
  thứ mà ai mở workbook cũng thấy, nhưng không có tên cột, không có dòng nào và không có số dòng.
- **Dữ liệu của bảng khác với màn hình:** *"Orders" has the latest data in this file: its data of when you opened the sheet, or of the last
  refresh, can no longer be read.* Điều này xảy ra khi các cột của bảng đã thay đổi trong lúc đó.

Bảng và công thức được đọc tại cùng một snapshot, nên `=SUM(Orders[total])` bằng tổng các dòng trong file. Có hai điều làm chúng khác nhau:
công thức tính cả những dòng mà bộ lọc của chính bảng đang ẩn, và những dòng bị giới hạn số dòng cắt khỏi file.

Màu, font và định dạng có điều kiện của riêng bảng không có trong file. Định dạng số của bảng thì có.

### Định dạng trong file Excel {#formats-in-an-excel-file}

File Excel của một sheet tab, hoặc của vùng chọn trên đó, trông giống như tab:

| Có trong file | Không có trong file |
|---|---|
| Định dạng số, ngày và giờ | Công thức: ô chứa kết quả của nó |
| Font, cỡ chữ, đậm, nghiêng, gạch chân, gạch ngang, màu chữ, màu nền và viền | Chữ đặt là *clip*: Excel không có tuỳ chọn này, nên chữ dài tràn sang ô trống bên cạnh |
| Căn lề và xuống dòng trong ô | Vùng gộp bị mép vùng chọn hoặc giới hạn số dòng cắt ngang, và các vùng vượt tổng 200.000 ô gộp |
| Ô gộp, độ rộng cột, chiều cao dòng, dòng và cột ẩn | Kích thước vượt giới hạn của Excel: cột dừng ở 1.790 pixel, dòng ở 546 |
| Dòng và cột được cố định | [Quy tắc định dạng có điều kiện](#rules-in-an-excel-file) sẽ cho màu khác khi nằm trong file |
| [Quy tắc định dạng có điều kiện](explore/sheets/collaboration-api.md#conditional-formatting), kèm thứ tự và *stop*; màu xen kẽ dưới dạng màu nền thường | Màu xen kẽ khi tổng cộng vượt 200.000 ô |

File CSV chỉ chứa giá trị. Data tab, tab pivot và tab chart được export thành bảng thường trong cả hai loại file.

### Quy tắc trong file Excel {#rules-in-an-excel-file}

File Excel của một sheet tab chứa các quy tắc định dạng có điều kiện của tab, nên màu vẫn đổi theo khi ai đó sửa một con số
trong Excel. Một số quy tắc bị bỏ lại:

- **Quy tắc mà bạn không được thấy màu:** quy tắc đọc một cột bị mask với bạn, hoặc một nguồn bạn không được đọc.
- **Quy tắc đọc thứ không có trong file:** một sheet khác, hoặc các ô có dữ liệu nằm ngoài file khi bạn export một vùng chọn hay khi giới
  hạn số dòng cắt file. Công thức tự viết đọc một ô nằm dưới bảng kết nối cũng bị bỏ: trên sheet ô đó trống, trong file nó có giá trị. Thang màu cũng bị bỏ khi một phần các số của nó nằm ngoài file, trừ khi mọi đầu của thang là số cố định.
- **Quy tắc mà file không thể hiện giống được,** hiếm gặp: quy tắc chữ trên ô chứa số dài hơn 15 chữ số, chữ dài hơn 255 ký tự sau
  khi `*`, `?` và `~` được viết theo cách của Excel, hoặc quy tắc bị các bảng đã kết nối cắt thành hơn 20 vùng.
- **Quy tắc chỉ nói *không đậm*, *không nghiêng*, *không gạch chân* hoặc *không gạch ngang*.** File không chứa được điều này. Quy
  tắc còn đặt thêm thứ khác thì được giữ, chỉ mất phần đó.

Mục tải về cho biết đã bỏ bao nhiêu, không nêu tên cột: *2 conditional formatting rules and ranges of alternating colours were
left out of the file; its colours are not exported.* File CSV và file của data tab không chứa quy tắc nào, và đếm tất cả.

Có vài điểm khác khi xem trong Excel:

- **Stop trên thang màu** không tồn tại trong Excel. Thang màu vẫn được giữ, nhưng các quy tắc sau cũng áp dụng cho các ô đó.
- **Một số quy tắc hiện thành công thức**, như `=AND(ISNUMBER(A1),A1>100)` hoặc `=LEN(A1)=0`. Nếu để nguyên, Excel coi chữ lớn hơn
  mọi số, ô trống bằng 0 và ô chỉ có dấu cách là ô trống, nên sẽ tô cả những ô Egret không tô. Khi bạn import lại file, Egret đọc
  chúng về đúng quy tắc ban đầu.
- **Một quy tắc trên nhiều vùng rời nhau có thể thành nhiều quy tắc**, mỗi vùng một quy tắc.
- **Lỗi là chữ trong file, và công thức không hiện gì là ô trống.** Quy tắc số, chữ và ô trống đã tính đến điều này. Công thức tự
  viết thì không: `=A1<100` tô cả ô trông như trống, và `=ISTEXT(A1)` tô cả ô có lỗi. Hãy viết `=AND(ISNUMBER(A1),A1<100)` để tránh.
- **Quy tắc *does not contain*** không tô các ô không hiện gì khi trong vùng còn có ô trống, số hoặc lỗi.

Quy tắc không tô các ô của bảng đã kết nối, giống như trên sheet.

Màu xen kẽ không đi theo dòng mới hoặc dòng được sắp xếp lại trong Excel, và khi import lại chỉ còn là màu nền thường.

### Tiến trình và huỷ {#progress-and-cancel}

Export chạy trên server. Hộp **Downloads** ở góc dưới bên phải màn hình hiện từng lần export cùng số dòng đã ghi
(*Exporting Revenue 2026 - Orders.xlsx… 120,000 rows*) và nút **Cancel**. Hộp vẫn còn khi bạn chuyển tab. Khi file sẵn
sàng, trình duyệt tự tải về và dòng đó báo *Downloaded …*; đóng nó bằng **×**.

![Hộp Downloads ở góc dưới bên phải: Exporting Revenue 2026 - Orders.xlsx… 120,000 rows, kèm Cancel](/img/platform/sheets/sheets-export-progress-light.png)

- **Chỉ tải được một lần.** File bị xoá ngay sau khi tải về, và sau một giờ nếu chưa ai tải. Tải lại trang không đưa lần
  export trở lại. Muốn có file lần nữa thì export lại. File đã dùng hoặc đã hết hạn báo *This download has expired or was
  already used. Export again.*
- **Giới hạn số dòng.** Một lần export ghi tối đa `export_max_rows` dòng của workspace (mặc định 1.000.000; file Excel
  còn dừng ở mức 1.048.575 dòng của chính Excel). Trên sheet tab, các dòng của sheet được tính trước, rồi đến các bảng kết nối của nó. Vượt mức đó file bị cắt và dòng đó báo *Only the first 1,000,000 rows
  were exported (workspace limit).* Xem [Cài đặt và giới hạn](explore/sheets/settings.md#limits).
- Bạn chạy được **hai** lần export cùng lúc: *You already have 2 downloads in progress. Wait for one to finish.*
- Lần export chạy quá 10 phút sẽ dừng: *The export took more than 10 minutes. Add a filter or export fewer columns.*
  Các bảng của một sheet được đọc lần lượt; khi có nhiều bảng rất lớn, hãy export từng bảng riêng.
- Không có `sheet:export` thì server từ chối với `403 export_forbidden` (*You can open this workbook but not download its
  data. Ask a workspace admin for export rights.*).

## Import {#import}

1. Mở **File → Import file…** và chọn một file `.xlsx`, `.csv` hoặc `.tsv`, hoặc thả file vào bất kỳ đâu trên lưới của
   workbook.
2. File được tải lên và bản xem trước mở ra (xem bên dưới).
3. Kiểm tra kiểu của từng cột, đặt tên tab rồi nhấn **Import**.

File trở thành một **sheet tab mới** ở cuối dải tab, và Egret mở tab đó. Ctrl+Z gỡ nó đi trong một bước. Nhấn **Cancel**
thì không có gì được thêm; bản tải lên bị xoá.

File có phần mở rộng khác `.xlsx`, `.csv` hoặc `.tsv` (không phân biệt hoa thường) bị từ chối trước khi tải lên, kể cả
khi trình duyệt báo đó là CSV, với *Save the file as .xlsx or .csv and try again.*; tên không có phần mở rộng thì xét
theo kiểu file trình duyệt báo. File lớn hơn `import_max_mb` của workspace (mặc định 100 MB) cũng vậy, với *This file is … MB;
the limit is … MB.* Sau đó Egret đọc nội dung file đã tải lên để biết định dạng: file `.xls`, `.xlsb` hoặc `.ods` đổi
tên, và file Excel có mật khẩu, nhận cùng câu *Save the file as .xlsx or .csv and try again.*

Câu này cũng hiện với file Excel bị hỏng hoặc có cấu trúc bất thường: một phần bên trong bị lặp hoặc bị mã hoá, file có
hơn 10.000 phần, không chỉ ra workbook nào hoặc chỉ ra nhiều hơn một, hoặc có phần quá lớn sau khi giải nén (hơn 128 MB
chữ dùng chung hoặc 16 MB style). Hãy thử mở file bằng Excel, LibreOffice hoặc Google Sheets, lưu một bản mới
rồi import bản đó.

File thả vào lúc không import được (bạn chỉ xem được workbook, hoặc đang có hộp thoại import mở) bị bỏ qua; trình duyệt
không mở file đó. Nếu workbook đã có số tab tối đa, file không được tải lên và Egret hiện cùng lý do với mục **Import
file…** đang tắt (*This workbook already has the most tabs allowed (…).*).

**Import file…** bị mờ khi đang có hộp thoại import mở (*Finish the import that is open first*) và khi workbook đã có
số tab tối đa.

### Bản xem trước {#the-preview}

![Bản xem trước khi import Customers.xlsx: Worksheet, Date order, Decimal separator, First row is column names; mỗi cột có ô chọn kiểu, cột First order báo 1 cell does not fit và ô đó màu đỏ; 1,284 rows · 7,704 filled cells; tên tab Customers; Cancel và Import](/img/platform/sheets/sheets-import-preview-light.png)

| Điều khiển | Tác dụng |
|---|---|
| **Worksheet** (Excel) | Worksheet cần import. Worksheet ẩn được liệt kê kèm *(hidden)* |
| **Encoding**, **Delimiter** (CSV) | Cách đọc chữ. Egret tự nhận ra cả hai; đổi khi bản xem trước trông sai (ví dụ *Windows-1258 (Vietnamese)*) |
| **Date order** | Cách đọc ngày như *03/04/2026*: *Day/Month/Year*, *Month/Day/Year* hoặc *Year/Month/Day* |
| **Decimal separator** | *Point (1,234.5)* hoặc *Comma (1.234,5)* |
| **First row is column names** | Bật: dòng đầu là tên cột. Tắt: dòng đầu được import như dữ liệu, và các cột được đặt tên A, B, C… |
| **Keep formatting** (Excel) | Bật: giữ font, màu, định dạng số, ô gộp, độ rộng cột và định dạng có điều kiện; dòng chữ bên cạnh đếm chúng. Tắt: chỉ lấy giá trị |
| Kiểu, cho từng cột | *Text*, *Number*, *Percent*, *Date*, *Date and time* hoặc *True/false*. Kiểu Egret nhận ra đứng đầu danh sách |
| **Tab name** | Tên của tab mới, kiểm tra theo cùng [quy tắc](explore/sheets/sheet-tabs.md#tab-names) như mọi tab |

Bảng hiện những dòng đầu của file, bên dưới là số dòng và số ô có dữ liệu. Đổi worksheet, encoding hoặc delimiter sẽ đọc
lại bản xem trước nhưng giữ tên tab bạn đã gõ và kiểu bạn đã chọn cho những cột vẫn cùng vị trí và cùng tên.

Nếu bạn đóng hộp thoại khi **Import** đang chạy, tab vẫn được thêm khi file đã lưu xong.

**Ô không khớp kiểu.** Ô không khớp kiểu của cột được tô đỏ, và cột báo có bao nhiêu ô như vậy (*1 cell does not fit*).
Các ô đó được import **dạng chữ**, nên không mất gì. Khi bạn đổi kiểu một cột, cột báo *Cells that do not fit import as
text*. Giá trị có số 0 ở đầu, như số điện thoại hay mã số thuế (*0912345678*), làm cột thành *Text* để giữ số 0.

Dưới bảng có ghi chú về những gì Egret đã đổi, ví dụ công thức được import thành giá trị tính lần cuối, một số định dạng
bị bỏ, hay chữ dài hơn 32.767 ký tự bị cắt. Giá trị bắt đầu bằng `=` được import dạng chữ, không
bao giờ thành công thức.

**Thông báo sau khi import.** Khi server phải bỏ nhiều hơn bản xem trước đã báo, một thẻ ở góc dưới bên phải cho biết điều đó sau khi tab được
thêm. Thẻ nằm đó đến khi bạn đóng bằng **×**.

![Thẻ Imported Sales.xlsx. More changed than the preview said: 1 conditional formatting rule was left out: custom formulas.](/img/platform/sheets/sheets-import-late-light.png)

Nếu sheet làm workbook vượt giới hạn ô có dữ liệu (`max_cells`, mặc định 200.000), bản xem trước báo đỏ (*This sheet has
… filled cells; a workbook holds 200,000. Import fewer rows or columns.*) và **Import** bị mờ. Bản tải lên được giữ một
giờ; sau đó **Import** báo *This upload has expired. Upload the file again.*

Trên điện thoại, hộp thoại gần như chiếm cả màn hình và bảng xem trước cuộn ngang:

![Bản xem trước khi import ở độ rộng 390 px: các tuỳ chọn xếp chồng, bảng xem trước cuộn ngang, Import và Cancel ở dưới cùng](/img/platform/sheets/sheets-import-preview-390.png)

### Import Excel giữ lại những gì {#what-an-excel-import-keeps}

File Excel mang theo hình thức của nó:

| Giữ lại | Thay đổi hoặc bị bỏ |
|---|---|
| Định dạng số, ngày và giờ dài tối đa 100 ký tự | Ngày ngắn mặc định của Excel, vốn hiện theo vùng của từng người đọc, thành *yyyy-mm-dd* |
| Đậm, nghiêng, gạch chân, gạch ngang, cỡ chữ từ 6 đến 72, màu chữ và màu nền | Font và cỡ chữ mặc định của file thành mặc định của Egret. Font Egret không có cũng vậy; Egret có Inter, Arial, Calibri, Courier New, Georgia, Roboto Mono, Times New Roman và Verdana |
| Viền: mảnh, vừa, dày, gạch, chấm và đôi | Kiểu viền khác thành kiểu gần nhất trong số này. Nền chuyển màu bị bỏ |
| Căn trái, giữa, phải; trên, giữa, dưới; xuống dòng trong ô | Chữ xoay, thụt lề, thu nhỏ cho vừa ô và các kiểu căn lề khác |
| Ô gộp: 10.000 vùng và 200.000 ô gộp mỗi sheet | Các vùng gộp vượt mức đó; các ô của chúng giữ giá trị |
| Độ rộng cột, chiều cao dòng, dòng và cột ẩn, dòng và cột cố định | Định dạng của ô trống nằm ngoài phần đã dùng của sheet |
| [Định dạng có điều kiện](explore/sheets/collaboration-api.md#conditional-formatting) gồm quy tắc số, chữ, ô trống, công thức riêng và thang màu, đúng thứ tự và kèm *stop* | Data bar, icon set, giá trị cao nhất hoặc thấp nhất, giá trị trùng, quy tắc ngày, trên hoặc dưới trung bình |
| Tối đa 100 quy tắc trên một sheet, trong đó 10 quy tắc công thức riêng | Quy tắc vượt mức đó, có hơn 20 vùng hoặc dài hơn 255 ký tự; công thức đọc sheet khác hoặc dùng hàm Egret không có |
| | *Stop* trên thang màu, biểu đồ và hình ảnh |

Bản xem trước đếm những gì bị đổi hoặc bị bỏ, ví dụ *2 cells lost all or part of their format.* hoặc *3 conditional
formatting rules were left out: custom formulas, data bars.* Biểu đồ và hình ảnh bị bỏ mà không có ghi chú. Nếu không đọc
được định dạng trong file, giá trị vẫn được import, kèm *The formats in this file could not be read; only the values are
imported.*

Trong file có định dạng, mỗi ô còn giữ đúng loại giá trị của nó. Một tiêu đề nằm trên cột số làm bản xem trước gọi cột đó
là *Text*, nhưng các số vẫn được import thành số. Nếu bạn tự chọn kiểu khác cho cột thì kiểu đó áp dụng cho mọi ô. File
không có định dạng, và mọi file CSV, có dòng đầu in đậm và luôn hiện khi cuộn.

Nếu bạn bỏ bớt cột qua API, độ rộng, ô gộp, quy tắc và cột cố định đi theo các cột bạn giữ. Quy tắc đọc một cột bạn đã bỏ sẽ
bị bỏ theo, và mọi công thức riêng cũng vậy khi bạn đổi thứ tự cột; câu trả lời của commit đếm chúng. Muốn chỉ import giá trị, hãy tắt
**Keep formatting**, hoặc gửi `keep_formats: false` trong yêu cầu [commit](reference/rest-api/sheets.md).

### Giờ {#times}

Excel lưu giờ thành một phần của ngày: 09:00 là 0,375. Egret giữ con số đó cùng định dạng giờ của ô, nên sheet hiện
*9:00* và bạn tính toán được với nó. Điều này đúng với nửa đêm, với khoảng thời gian trên 24 giờ như *30:15* (định dạng
`[h]:mm`), và với workbook từ các bản Excel cũ cho Mac đếm ngày từ năm 1904.

- Bản xem trước gọi cột giờ là *Number* và hiện con số, ví dụ 0.375. Ô sau khi import hiện giờ.
- Giờ nằm chung cột với ngày làm cột thành *Date and time*. Chọn *Text* để lấy giờ dạng chữ, ví dụ *09:00:00*.
- *mm:ss* hiện phút và giây, *mm:ss.0* tới *mm:ss.000* hiện cả phần lẻ của giây.
- Giờ có định dạng dài hơn 100 ký tự vẫn là giờ và hiện dạng *9:00:00*.

### Giới hạn khi import {#limits-of-an-import}

| Giới hạn | Giá trị |
|---|---|
| Kích thước file | `import_max_mb`, mặc định 100 MB |
| Số ô có dữ liệu trong workbook | `max_cells`, mặc định 200.000 |
| Chữ trong một ô | 32.767 ký tự, như Excel; chữ dài hơn bị cắt, có ghi chú |
| Chữ trong mọi ô của một sheet Excel | 128 MB |
| Một đoạn chữ, hoặc khoảng trắng giữa hai thẻ, bên trong file Excel | 4 MB. Không phần mềm bảng tính nào ghi nhiều đến vậy; mức này chặn các file được tạo ra để làm đầy bộ nhớ server |
| Số file được đọc cùng lúc | Mỗi người một file, mỗi server hai file. Lần import khác đợi tối đa 10 giây rồi báo *Other files are being imported right now. Try again in a minute.* Chỗ vừa trống được dành trước cho workspace chưa đọc file nào |
| Thời gian đọc một file | 120 giây |

File vượt một trong hai giới hạn về chữ bị từ chối với *Save the file as .xlsx or .csv and try again.*

## Đọc thêm {#further-reading}

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
