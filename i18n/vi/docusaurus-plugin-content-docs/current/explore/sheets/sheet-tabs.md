---
sidebar_position: 4
---

# Sheet tab {#sheet-tabs}

**Sheet tab** là một lưới A1 tự do trong workbook, nằm cạnh các data tab. Dùng nó cho dữ liệu nhập, giả định và bảng tổng
hợp: gõ số và chữ, viết công thức, định dạng ô, và lấy tổng hoặc kết quả tra cứu từ data tab bằng `SUMIFS` hay `XLOOKUP`.

Khác với data tab, sheet tab do bạn sửa. Egret lưu **những gì bạn gõ** (số, chữ và chữ của công thức), định dạng và kích
thước dòng, cột. Egret không bao giờ lưu **kết quả** của công thức: kết quả được tính trên server cho từng người mở
workbook, nên một công thức trên data tab cho mỗi người xem tổng trên các dòng của chính họ.

<!-- TODO(screenshot): a sheet tab with inputs, a SUMIFS cell over a data tab and the tab strip with both kinds of tab. Name: sheets-sheet-tab-light.png (F6) -->

## Thêm tab {#add-a-tab}

Bạn cần workbook mà bạn sửa được.

1. Nhấn **+** (*Add tab*) ở cuối dải tab.
2. Chọn:
   - **New sheet tab**: thêm một sheet tab trống tên *Sheet1* (hoặc số *Sheet* trống kế tiếp) và mở nó.
   - **New data tab…**: mở **New data tab** (*Choose the data the new tab shows. It stays read-only and follows its
     source.*). Chọn nguồn như khi [tạo workbook](explore/sheets/index.md), đặt **Tab name** rồi nhấn **Add tab**.

Một workbook có tối đa `max_tabs` tab, cộng cả hai loại (mặc định 20; xem [Cài đặt và giới hạn](explore/sheets/settings.md)).
Khi tới giới hạn, **+** và **Duplicate** bị mờ kèm *This workbook already has the most tabs allowed (20).*

Sheet tab mới có 1.000 dòng × 26 cột (A–Z). Nó lớn dần khi bạn điền dữ liệu, tối đa **100.000 dòng** và **702 cột** (A–ZZ).

## Quản lý tab {#manage-tabs}

Nhấp chuột phải vào tab (hoặc nhấn Shift+F10 hay phím context-menu trên tab) để có:

| Mục | Tác dụng |
|---|---|
| **Rename** | Sửa tên tại chỗ; Enter giữ tên, Esc huỷ. Nhấp đúp hoặc F2 cũng vậy |
| **Duplicate** | Thêm một bản sao ngay sau tab, tên *Name (2)* (rồi *(3)*, …), và mở nó |
| **Move left**, **Move right** | Dời tab một vị trí. Bạn cũng có thể kéo tab tới vị trí mới |
| **Delete** | Hỏi *Delete the tab “…”?* (*The tab leaves this workbook. Undo brings it back until you leave the screen.*); xác nhận bằng **Delete tab**. Bị mờ ở tab cuối cùng |

Bản sao của một sheet tab bắt đầu với cùng ô, định dạng và kích thước như bản gốc. Hai tab dùng chung nội dung đã lưu cho tới
khi một trong hai được sửa; từ đó mỗi tab giữ nội dung riêng.

### Tên tab {#tab-names}

Tên tab dài 1 tới 31 ký tự và không trùng trong workbook, không phân biệt hoa thường. Khi tên bị từ chối, ô nhập báo lý do:

| Quy tắc | Thông báo |
|---|---|
| Không rỗng | *Type a name for the tab.* |
| Tối đa 31 ký tự | *A tab name can be at most 31 characters.* |
| Không chứa `[ ] : * ? / \` | *A tab name can't contain any of these characters:* `[ ] : * ? / \` |
| Không bắt đầu bằng `__` | *A tab name can't start with two underscores (__).* |
| Không trùng | *Another tab is already called “…”. Choose a different name.* |

Nếu bạn nhấp ra ngoài khi tên đang bị từ chối, tên cũ được giữ và Egret báo *“…” was not saved:* kèm lý do.

<!-- TODO(B6/B8): the server does not check tab names yet; see the English page. -->

## Nhập và sửa ô {#enter-and-edit-cells}

| Để | Làm |
|---|---|
| Thay nội dung ô | Chọn ô và bắt đầu gõ |
| Sửa nội dung ô | Nhấn F2 hoặc Enter, hoặc nhấp đúp |
| Giữ nội dung và di chuyển | Enter / Shift+Enter (xuống / lên), Tab / Shift+Tab (phải / trái). Sau một chuỗi Tab, Enter quay về cột nơi chuỗi bắt đầu |
| Huỷ sửa | Esc |
| Xoá vùng chọn | Delete (chỉ nội dung; định dạng giữ nguyên) |
| Gõ lại từ đầu trong ô | Backspace mở ô trống |

Công thức bắt đầu bằng `=`; xem [Công thức và cột tính toán](explore/sheets/formulas.md) về cú pháp, trình soạn và lỗi.
Khi gõ công thức, phím mũi tên trỏ vào ô; F2 chuyển giữa trỏ ô và di chuyển con trỏ, còn F4 xoay vòng
`A1 → $A$1 → A$1 → $A1`.

Để nhập chữ mà nếu không sẽ bị hiểu là công thức hoặc số, bắt đầu bằng `'`: `'=not a formula` hiện `=not a formula` dạng chữ.

Ô hiện ngay những gì bạn gõ, và hiện kết quả khi server trả lời. Số, ngày và giờ căn phải, chữ căn trái, lỗi căn giữa màu
đỏ; di chuột lên lỗi để đọc lý do.

<!-- TODO(F3): Ctrl+Enter and Alt+Enter are not wired in the cell editor; see the English page. -->

## Định dạng ô {#format-cells}

| Phím | Định dạng | Mã |
|---|---|---|
| Ctrl+Shift+1 | Số | `#,##0.00` |
| Ctrl+Shift+2 | Giờ | `h:mm AM/PM` |
| Ctrl+Shift+3 | Ngày | `d-mmm-yy` |
| Ctrl+Shift+4 | Tiền tệ | `$#,##0.00` |
| Ctrl+Shift+5 | Phần trăm | `0%` |
| Ctrl+Shift+6 | Khoa học | `0.00E+00` |
| Ctrl+B, Ctrl+I, Ctrl+U | Đậm, nghiêng, gạch chân (bật hoặc tắt theo ô đang chọn) | |

Trên macOS dùng ⌘ thay cho Ctrl. Định dạng số là mã định dạng Excel, và chữ hiển thị được định dạng trên server, nên ô hiện
đúng như Excel hiện với cùng mã.

<!-- TODO(F3/F6): the Format menu is not mounted yet; see the English page. -->

## Dòng và cột {#rows-and-columns}

Nhấp chuột phải vào tiêu đề cột, số dòng hoặc một ô (hoặc dùng nút menu trên tiêu đề cột) để mở menu dòng hoặc cột. Menu tác
động lên mọi dòng hoặc cột đang chọn khi mục bạn nhấp nằm trong vùng chọn.

| Mục | Tác dụng |
|---|---|
| **Insert 1 column left** / **right**, **Insert 1 row above** / **below** | Chèn đúng số lượng đang chọn. Công thức trỏ qua chỗ chèn được điều chỉnh |
| **Delete column C**, **Delete rows 2–4**, … | Xoá chúng. Công thức trỏ vào ô đã xoá hiện `#REF!` |
| **Hide …** / **Show …** | Ẩn (rộng hoặc cao bằng 0) hoặc hiện lại với kích thước trước đó |
| **Freeze up to column C** / **row 5** | Giữ các cột tới C, hoặc các dòng tới 5, luôn trong tầm nhìn |
| **Unfreeze all** | Hiện khi đang cố định dòng hoặc cột |

Mặc định cột rộng **120 px** và dòng cao **21 px**. Kéo mép tiêu đề cột để đổi độ rộng (24 tới 2.000 px), hoặc nhấp đúp để
vừa nội dung.

<!-- TODO(B8): insert/delete ops answer 501 until B8. TODO(F3): rows cannot be resized; frozen rows are not pinned while scrolling. -->

## Copy, cắt và dán {#copy-cut-and-paste}

Chọn ô, rồi:

| Phím | Kết quả |
|---|---|
| Ctrl+C | Copy các ô. Viền nét đứt đánh dấu chúng; viền giữ nguyên để bạn dán tiếp, tới khi nhấn Esc hoặc gõ vào một ô |
| Ctrl+X | Cắt các ô. Lần dán kế tiếp chuyển ô tới đó, và công thức trỏ vào chúng đi theo |
| Ctrl+V | Dán. Trong cùng workbook, công thức, định dạng và giá trị đi kèm và tham chiếu dịch chuyển như trong Excel. Vùng chọn là bội số đúng của khối đã copy thì khối được lặp lại |
| Ctrl+Shift+V | Chỉ dán giá trị, không công thức hay định dạng |

**Từ Excel, Google Sheets và LibreOffice.** Số, ngày, giá trị đúng/sai, chữ và định dạng số được giữ. Công thức từ ngoài
Egret được dán dưới dạng **giá trị**. Ô chữ dễ bị hiểu thành thứ khác (bắt đầu bằng `=`, `+`, `-`, `@`, `'`, chữ số hoặc ký
hiệu tiền tệ, hoặc trông như số, ngày, TRUE/FALSE hay lỗi) được lưu với `'` ở đầu, nên vẫn là chữ.

**Sang Excel và Google Sheets.** Bản copy mang chữ phân cách bằng tab và một bảng HTML. Ô chữ bắt đầu bằng `=`, `+`, `-`
hoặc `@` được đánh dấu là chữ trong HTML, nên Excel không chạy nó như công thức.

**Từ data tab.** Dán các ô copy từ data tab sẽ lưu giá trị vào sheet tab, nơi mọi người mở được workbook đều thấy, bất kể
quyền dữ liệu của họ. Lần đầu, Egret báo: *You pasted values from a data tab. They are saved in this sheet and everyone who
can open the workbook sees them, whatever their data access. Use SUMIFS or XLOOKUP to show data that follows each viewer’s
access.* Thông báo hiện một lần cho mỗi trình duyệt. Mỗi lần dán như vậy được ghi vào audit log là `sheet.paste`.

<!-- TODO(B9): admin switch sheets.paste_from_data is planned in B9 and not built; see the English page. -->

Một lần copy hoặc dán tối đa **100.000 ô**: *This selection has … cells. Copy takes up to 100,000: select fewer cells.* /
*This paste would fill … cells. Paste up to 100,000 cells at a time.*

## Fill {#fill}

| Làm | Kết quả |
|---|---|
| Kéo fill handle (ô vuông ở góc vùng chọn) | Copy vùng chọn vào các ô bạn kéo qua, dịch chuyển tham chiếu |
| Giữ Ctrl khi thả | Tiếp tục chuỗi thay vì copy: số, ngày, *Mon…Sun*, *Jan…Dec*, *Item1, Item2…*, *Q1…Q4* |
| Nhấp đúp fill handle | Điền xuống tới hết khối dữ liệu ở cột bên trái (hoặc bên phải) |
| Ctrl+D / Ctrl+R | Copy dòng trên cùng xuống / cột trái nhất sang phải trong vùng chọn. Khi chọn một ô, copy ô phía trên / bên trái |

<!-- TODO(B8): copy, move and fill ops answer 501 on the B6 branch; see the English page. -->

## Undo, lưu và xung đột {#undo-saving-and-conflicts}

Ctrl+Z hoàn tác, Ctrl+Y (hoặc Ctrl+Shift+Z) làm lại, tối đa 100 bước. Một lần dán hoặc fill là một bước. Hoàn tác được lưu
như mọi chỉnh sửa, thành một phiên bản mới trong **History**.

Mỗi chỉnh sửa được lưu ngay. Nếu không lưu được, một thanh phía trên lưới báo lý do và các chỉnh sửa tiếp theo chờ tới khi
bạn xử lý:

| Mã trạng thái | Khi nào | Thanh báo |
|---|---|---|
| `413 sheet_too_large` | Thay đổi làm workbook vượt **200.000** ô có dữ liệu, hoặc chạm hơn **100.000** ô một lúc | *Not saved: this change would make the workbook too large. Remove some content, then try again.* |
| `503 sheet_eval_timeout` | Tính toán mất hơn **5 giây** | *The calculation took too long, so the change was not saved. Simplify the formulas, then try again.* |
| `400 invalid_op` | Một thay đổi trong lô không áp dụng được, ví dụ ô nằm ngoài sheet hoặc kích thước quá 2.000 px | *Change N could not be applied: …* |
| `409 version_conflict` | Người khác đã lưu workbook từ khi bạn mở | *This sheet was changed by someone else, so your last change was not saved. Reload to see the latest version.* kèm **Reload**. Sau khi tải lại, **Unsaved changes** liệt kê những gì bạn đã gõ, kèm **Copy** |
| `410 session_expired` | Phiên của tab đã quá 8 giờ | *This sheet's session expired. Reload to keep working.* |

Thông báo của server, cho client API, là *This workbook can hold 200,000 filled cells; this change would make 213,400*,
*One change can touch 100,000 cells; this one touches …* và *This workbook took too long to calculate*.

## Phím tắt {#keyboard-shortcuts}

| Phím | Tác dụng |
|---|---|
| Gõ phím | Thay nội dung ô đang chọn |
| F2, Enter, nhấp đúp | Sửa ô đang chọn |
| Enter / Shift+Enter, Tab / Shift+Tab | Giữ nội dung và di chuyển xuống / lên, phải / trái |
| Esc | Huỷ sửa; bỏ viền copy |
| Delete | Xoá nội dung |
| F4 (trong công thức) | Xoay vòng `$` trong tham chiếu |
| Ctrl+Shift+1 … 6 | Định dạng số, giờ, ngày, tiền tệ, phần trăm, khoa học |
| Ctrl+B / I / U | Đậm / nghiêng / gạch chân |
| Ctrl+C / X / V | Copy / cắt / dán |
| Ctrl+Shift+V | Chỉ dán giá trị |
| Ctrl+D / Ctrl+R | Điền xuống / sang phải |
| Ctrl+Z, Ctrl+Y hoặc Ctrl+Shift+Z | Hoàn tác, làm lại |
| Ctrl+PgDn / Ctrl+PgUp, Alt+↓ / Alt+↑ (trên tab) | Tab kế tiếp / trước đó |
| ← / →, Home / End (trên tab) | Tới tab trước hoặc sau, hoặc tab đầu hoặc cuối |
| F2 hoặc nhấp đúp (trên tab) | Đổi tên tab |

Trên macOS dùng ⌘ thay cho Ctrl. Các phím trên tab hoạt động khi tab đang có focus bàn phím.

## Giới hạn {#limits}

| Giới hạn | Giá trị |
|---|---|
| Kích thước sheet tab | 100.000 dòng × 702 cột (A–ZZ) |
| Ô có dữ liệu trong một workbook, cộng mọi sheet tab | 200.000 |
| Số ô một thay đổi được chạm tới | 100.000 |
| Số thay đổi gửi trong một request | 500 (lưới tự chia lô lớn hơn, vẫn là một bước undo) |
| Thời gian tính mỗi thay đổi | 5 giây |
| Số ô gửi khi mở tab | 50.000 ô đầu tiên theo dòng; phần còn lại đọc khi bạn cuộn |
| Độ rộng cột hoặc chiều cao dòng | Tối đa 2.000 px |
| Copy hoặc dán | 100.000 ô |
| Số tab mỗi workbook | `max_tabs` (mặc định 20) |

Các giới hạn này cố định trong bản này; chỉ `max_tabs` là cài đặt của workspace.

## Đọc thêm {#further-reading}

- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [Danh sách hàm](explore/sheets/functions.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
