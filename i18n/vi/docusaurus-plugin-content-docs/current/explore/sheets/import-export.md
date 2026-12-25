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

File chứa tab đúng như **bạn** thấy:

| Tab | File chứa gì |
|---|---|
| Data tab | Mọi dòng của view, với bộ lọc, thứ tự sắp xếp, các cột đang hiện (theo thứ tự của chúng) và cột tính toán, tại snapshot đang hiển thị. Giá trị bị che vẫn bị che, bộ lọc dòng vẫn áp dụng |
| Sheet tab | Giá trị của các ô đã dùng (kết quả công thức, không phải công thức) |
| Tab pivot hoặc chart | Bảng kết quả, dạng phẳng |

Dòng đầu tiên là tên cột. File có tên *Workbook - Tab.csv* hoặc *Workbook - Tab.xlsx*.

### Tiến trình và huỷ {#progress-and-cancel}

Export chạy trên server. Hộp **Downloads** ở góc dưới bên phải màn hình hiện từng lần export cùng số dòng đã ghi
(*Exporting Revenue 2026 - Orders.xlsx… 120,000 rows*) và nút **Cancel**. Hộp vẫn còn khi bạn chuyển tab. Khi file sẵn
sàng, trình duyệt tự tải về và dòng đó báo *Downloaded …*; đóng nó bằng **×**.

![Hộp Downloads ở góc dưới bên phải: Exporting Revenue 2026 - Orders.xlsx… 120,000 rows, kèm Cancel](/img/platform/sheets/sheets-export-progress-light.png)

- **Chỉ tải được một lần.** File bị xoá ngay sau khi tải về, và sau một giờ nếu chưa ai tải. Tải lại trang không đưa lần
  export trở lại. Muốn có file lần nữa thì export lại. File đã dùng hoặc đã hết hạn báo *This download has expired or was
  already used. Export again.*
- **Giới hạn số dòng.** Một lần export ghi tối đa `export_max_rows` dòng của workspace (mặc định 1.000.000; file Excel
  còn dừng ở mức 1.048.575 dòng của chính Excel). Vượt mức đó file bị cắt và dòng đó báo *Only the first 1,000,000 rows
  were exported (workspace limit).* Xem [Cài đặt và giới hạn](explore/sheets/settings.md#limits).
- Bạn chạy được **hai** lần export cùng lúc: *You already have 2 downloads in progress. Wait for one to finish.*
- Lần export chạy quá 10 phút sẽ dừng: *The export took more than 10 minutes. Add a filter or export fewer columns.*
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

![Bản xem trước khi import Customers.xlsx: Worksheet, Date order, Decimal separator, First row is column names; mỗi cột có ô chọn kiểu, cột First order báo 1 cell does not fit, cột Credit limit báo Cells that do not fit import as text; 1,284 rows · 7,704 filled cells; tên tab Customers; Cancel và Import](/img/platform/sheets/sheets-import-preview-light.png)

| Điều khiển | Tác dụng |
|---|---|
| **Worksheet** (Excel) | Worksheet cần import. Worksheet ẩn được liệt kê kèm *(hidden)* |
| **Encoding**, **Delimiter** (CSV) | Cách đọc chữ. Egret tự nhận ra cả hai; đổi khi bản xem trước trông sai (ví dụ *Windows-1258 (Vietnamese)*) |
| **Date order** | Cách đọc ngày như *03/04/2026*: *Day/Month/Year*, *Month/Day/Year* hoặc *Year/Month/Day* |
| **Decimal separator** | *Point (1,234.5)* hoặc *Comma (1.234,5)* |
| **First row is column names** | Bật: dòng đầu là tên cột. Tắt: dòng đầu được import như dữ liệu, và các cột được đặt tên A, B, C… |
| Kiểu, cho từng cột | *Text*, *Number*, *Percent*, *Date*, *Date and time* hoặc *True/false*. Kiểu Egret nhận ra đứng đầu danh sách |
| **Tab name** | Tên của tab mới, kiểm tra theo cùng [quy tắc](explore/sheets/sheet-tabs.md#tab-names) như mọi tab |

Bảng hiện những dòng đầu của file, bên dưới là số dòng và số ô có dữ liệu. Đổi worksheet, encoding hoặc delimiter sẽ đọc
lại bản xem trước nhưng giữ tên tab bạn đã gõ và kiểu bạn đã chọn cho những cột vẫn cùng vị trí và cùng tên.

Nếu bạn đóng hộp thoại khi **Import** đang chạy, tab vẫn được thêm khi file đã lưu xong.

**Ô không khớp kiểu.** Ô không khớp kiểu của cột được tô đỏ, và cột báo có bao nhiêu ô như vậy (*1 cell does not fit*).
Các ô đó được import **dạng chữ**, nên không mất gì. Khi bạn đổi kiểu một cột, cột báo *Cells that do not fit import as
text*. Giá trị có số 0 ở đầu, như số điện thoại hay mã số thuế (*0912345678*), làm cột thành *Text* để giữ số 0.

Dưới bảng có ghi chú về những gì Egret đã đổi, ví dụ công thức được import thành giá trị tính lần cuối, vùng gộp ô chỉ giữ
giá trị ở ô trên cùng bên trái, hay chữ dài hơn 32.767 ký tự bị cắt. Giá trị bắt đầu bằng `=` được import dạng chữ, không
bao giờ thành công thức.

Nếu sheet làm workbook vượt giới hạn ô có dữ liệu (`max_cells`, mặc định 200.000), bản xem trước báo đỏ (*This sheet has
… filled cells; a workbook holds 200,000. Import fewer rows or columns.*) và **Import** bị mờ. Bản tải lên được giữ một
giờ; sau đó **Import** báo *This upload has expired. Upload the file again.*

Trên điện thoại, hộp thoại gần như chiếm cả màn hình và bảng xem trước cuộn ngang:

![Bản xem trước khi import ở độ rộng 390 px: các tuỳ chọn xếp chồng, bảng xem trước cuộn ngang, Import và Cancel ở dưới cùng](/img/platform/sheets/sheets-import-preview-390.png)

## Đọc thêm {#further-reading}

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
