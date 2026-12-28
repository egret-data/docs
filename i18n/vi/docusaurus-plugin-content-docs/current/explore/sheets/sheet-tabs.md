---
sidebar_position: 4
---

# Sheet tab {#sheet-tabs}

**Sheet tab** là một lưới A1 tự do trong workbook, nằm cạnh các data tab. Dùng nó cho dữ liệu nhập, giả định và bảng tổng
hợp: gõ số và chữ, viết công thức, định dạng ô, và lấy tổng hoặc kết quả tra cứu từ data tab bằng `SUMIFS` hay `XLOOKUP`.

Khác với data tab, sheet tab do bạn sửa. Egret lưu **những gì bạn gõ** (số, chữ và chữ của công thức), định dạng và kích
thước dòng, cột. Egret không bao giờ lưu **kết quả** của công thức: kết quả được tính trên server cho từng người mở
workbook, nên một công thức trên data tab cho mỗi người xem tổng trên các dòng của chính họ.

![Sheet tab Budget đã định dạng: tiêu đề gộp qua A1:E1 chữ đậm màu trắng trên nền xanh đậm, hàng tiêu đề nền xám với đường kẻ dày bên dưới, viền mảnh quanh bảng, cột Owner gộp từng hai hàng trên nền vàng, một số màu đỏ, cột Note có chữ xuống dòng và một mục bị gạch ngang, và hàng tổng chữ đậm trên nền xanh lá dưới đường kẻ đôi](/img/platform/sheets/sheets-format-sheet-light.png)

Để đặt các dòng trực tiếp của một nguồn ngay trên sheet, xem [Đối tượng trên sheet](explore/sheets/objects.md).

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

Tên tab dài 1 tới 31 ký tự và không trùng trong workbook, không phân biệt hoa thường. Tên được so sánh sau khi bỏ khoảng
trắng hai đầu và chuẩn hoá chữ về dạng Unicode NFC, nên *Café* gõ bằng dấu kết hợp trùng với *Café* gõ bằng chữ có dấu
sẵn. Khi tên bị từ chối, ô nhập báo lý do:

| Quy tắc | Thông báo |
|---|---|
| Không rỗng | *Type a name for the tab.* |
| Tối đa 31 ký tự | *A tab name can be at most 31 characters.* |
| Không chứa `[ ] : * ? / \` | *A tab name can't contain any of these characters:* `[ ] : * ? / \` |
| Không bắt đầu bằng `__` | *A tab name can't start with two underscores (__).* |
| Không bắt đầu hoặc kết thúc bằng `'` | *A tab name can't start or end with an apostrophe (').* |
| Không trùng | *Another tab is already called “…”. Choose a different name.* |

Server kiểm tra cùng các quy tắc này cho tên sheet tab khi lưu workbook: tên vi phạm bị từ chối với `400 invalid_input`,
`details.field` = `tabs[i].name` và cùng thông báo.

Nếu bạn nhấp ra ngoài khi tên đang bị từ chối, tên cũ được giữ và Egret báo *“…” was not saved:* kèm lý do. Dòng báo tự
tắt sau vài giây.

Đổi tên một tab sẽ viết lại mọi công thức trên mọi sheet tab có nhắc tới nó, kể cả tham chiếu data tab như
`Orders[Revenue]`. Tên mới được đặt trong dấu nháy khi cần: đổi *Inputs* thành *Q1 plan* biến `=Inputs!A1` thành
`='Q1 plan'!A1`, và một tên trông giống ô, như *Q2*, thành `'Q2'!A1`. Chữ trong `"chuỗi"` không bao giờ bị đổi. Đổi tên cột
tính toán chưa viết lại công thức (xem [Công thức và cột tính toán](explore/sheets/formulas.md#edit-rename-delete-move-and-format)).

## Nhập và sửa ô {#enter-and-edit-cells}

| Để | Làm |
|---|---|
| Thay nội dung ô | Chọn ô và bắt đầu gõ |
| Sửa nội dung ô | Nhấn F2 hoặc Enter, hoặc nhấp đúp |
| Giữ nội dung và di chuyển | Enter / Shift+Enter (xuống / lên), Tab / Shift+Tab (phải / trái). Sau một chuỗi Tab, Enter quay về cột nơi chuỗi bắt đầu. Nhấp vào ô khác cũng giữ nội dung |
| Huỷ sửa | Esc |
| Đưa cùng một nội dung vào mọi ô đang chọn | Gõ nội dung, rồi Ctrl+Enter. Tham chiếu dịch chuyển theo từng ô như khi fill |
| Xuống dòng trong một ô | Alt+Enter khi đang sửa |
| Xoá vùng chọn | Delete (chỉ nội dung; định dạng giữ nguyên) |
| Gõ lại từ đầu trong ô | Backspace mở ô trống |

**Thanh công thức** phía trên lưới hiện địa chỉ ô đang chọn và nội dung được lưu trong ô: công thức, không phải kết quả.
Nhấp vào để sửa ô ngay tại đó, với cùng trợ giúp như trong ô; Enter hoặc Tab giữ nội dung, Esc huỷ. Nếu bạn chỉ được đọc
workbook, thanh hiện nội dung mà không cho sửa.

Công thức bắt đầu bằng `=`; xem [Công thức và cột tính toán](explore/sheets/formulas.md) về cú pháp, trình soạn và lỗi.
Khi gõ công thức, phím mũi tên trỏ vào ô; F2 chuyển giữa trỏ ô và di chuyển con trỏ, còn F4 xoay vòng
`A1 → $A$1 → A$1 → $A1`.

Để nhập chữ mà nếu không sẽ bị hiểu là công thức hoặc số, bắt đầu bằng `'`: `'=not a formula` hiện `=not a formula` dạng chữ.

Ô hiện ngay những gì bạn gõ, và hiện kết quả khi server trả lời. Số, ngày và giờ căn phải, chữ căn trái, lỗi căn giữa màu
đỏ; di chuột lên lỗi để đọc lý do.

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
| Ctrl+\ | Xoá định dạng (Clear formatting) | |

Trên macOS dùng ⌘ thay cho Ctrl, và ⌃⇧1 tới ⌃⇧6 cho định dạng số (xem [Phím tắt](#keyboard-shortcuts)). Định dạng số là mã định dạng Excel, và chữ hiển thị được định dạng trên server, nên ô hiện
đúng như Excel hiện với cùng mã.

### Menu Format {#the-format-menu}

Menu **Format** trên thanh menu tác động lên vùng chọn. Các mục được gom vào các menu con:

![Menu Format mở trên ô tiêu đề đã gộp A1 của sheet tab Budget, menu con Merge cells hiện Merge all, Merge horizontally và Merge vertically bị mờ kèm lý do Select two or more cells to merge, còn Unmerge dùng được](/img/platform/sheets/sheets-format-menu-light.png)

![Cùng menu Format và menu con Merge cells ở giao diện tối](/img/platform/sheets/sheets-format-menu-dark.png)

| Menu con hoặc mục | Gồm |
|---|---|
| **Number ▸** | **Number**, **Currency**, **Percent**, **Plain text**, **Automatic**, **Date**, **Time**, **Scientific**; **Decrease decimal places** và **Increase decimal places** (bớt hoặc thêm một chữ số thập phân trên định dạng hiện tại, bắt đầu từ `#,##0` nếu chưa có); **Custom format…** để nhập mã định dạng Excel, tối đa 100 ký tự. **Automatic** bỏ định dạng; **Plain text** hiện nội dung đúng như đã gõ |
| **Text ▸** | **Bold** (Ctrl+B), **Italic** (Ctrl+I), **Underline** (Ctrl+U), **Strikethrough**; **Font ▸** (Arial, Calibri, Courier New, Georgia, Roboto Mono, Times New Roman, Verdana); **Font size ▸** (6 đến 36 pt; mặc định 10 pt; ô trên thanh công cụ nhận tới 72) |
| **Alignment ▸** | **Align left**, **Align center**, **Align right**; **Vertical align ▸** (**Top**, **Middle**, **Bottom**); **Wrapping ▸** (**Overflow**, mặc định, cho chữ dài tràn sang các ô trống bên phải; **Wrap** xuống dòng trong ô; **Clip** cắt chữ ở mép ô) |
| **Merge cells ▸** | **Merge all**, **Merge horizontally**, **Merge vertically**, **Unmerge** (xem [Gộp ô](#merge-cells)) |
| **Borders ▸** | Các kiểu viền có sẵn (xem [Viền](#borders)) |
| **Text colour ▸**, **Fill colour ▸** | Bảng màu (xem [Màu](#colours)) |
| **Conditional formatting**, **Alternating colours…** | Màu theo giá trị, và các dòng luân phiên hai màu (xem [Định dạng có điều kiện và màu xen kẽ](explore/sheets/conditional-formatting.md)) |
| **Paint format** | Chép định dạng của vùng chọn sang các ô bạn chọn tiếp theo |
| **Clear formatting** (Ctrl+\\) | Bỏ mọi định dạng của vùng chọn (định dạng số, font, màu, căn lề, viền), giữ nội dung |

Các mục bị mờ khi bạn chỉ được đọc workbook, và trên các tab khác (*Select a cell on a sheet tab to format it*); rê chuột
lên để xem lý do. **Edit → Delete values** (hoặc phím Delete) xoá nội dung và giữ định dạng.

### Thanh công cụ {#the-toolbar}

Thanh công cụ phía trên lưới có các mục hay dùng nhất, từ trái sang phải: **Undo**, **Redo** và **Paint format**; **Zoom**;
**Format as currency**, **Format as percent**, **Decrease decimal places**, **Increase decimal places** và **123** (*More
number formats*); ô **Font** và ô **Font size**; **Bold**, **Italic**, **Underline**, **Strikethrough** và **Text colour**;
**Fill colour**, **Borders** và **Merge**; **Align**, **Vertical align** và **Wrap**; **Insert chart** và **Insert pivot
table**; và **Refresh**. Một nút ở trạng thái nhấn khi ô đang chọn có định dạng đó, và nút thả xuống đánh dấu lựa chọn của ô
đang chọn.

![Toàn bộ thanh công cụ trên màn hình rộng, dưới thanh menu: undo, redo và paint format, zoom ở 100%, các định dạng số, ô Font hiện Default, ô Font size hiện 10 giữa − và +, các nút chữ, màu nền, viền, gộp ô và căn lề, rồi các nút chèn và refresh](/img/platform/sheets/sheets-toolbar-light.png)

Thanh công cụ luôn nằm trên một hàng. Phần không đủ chỗ được đưa vào **…** (*More*) ở đầu bên phải, nên trên điện thoại hầu
hết các nút nằm ở đó:

![Workbook trên màn hình điện thoại rộng 390 px khi mở More: một bảng dưới thanh công cụ có các định dạng số, ô Font và Font size, các nút chữ, màu, viền, gộp ô và căn lề, phía trên sheet Budget](/img/platform/sheets/sheets-format-toolbar-390.png)

Thanh công cụ là một điểm dừng Tab: Tab đi vào thanh rồi sang lưới, ← / → di chuyển giữa các nút, còn Esc quay về lưới.

### Font và cỡ chữ {#font-and-font-size}

- **Font** hiện font của ô đang chọn, mỗi tên được vẽ bằng chính kiểu chữ đó. **Default** là font của chính Egret, Inter.
  Font này đi kèm Egret nên không ai phải cài gì. Các font còn lại được dùng khi máy của người xem có chúng.
- **Font size** nhận số nguyên từ **6 đến 72**. Gõ số rồi nhấn Enter, chọn trong danh sách, hoặc nhấn **−** và **+** để đổi
  từng đơn vị. Esc, hoặc rời ô mà không nhấn Enter, giữ cỡ cũ.

### Zoom {#zoom}

**Zoom** trên thanh công cụ (hoặc **View → Zoom**) hiện lưới ở 50%, 75%, 90%, 100%, 125%, 150% hoặc 200%. Zoom dùng được trên
data tab và sheet tab, kể cả với người chỉ được đọc workbook. Mức zoom là của riêng bạn: nó được giữ trong trình duyệt này, cho
mọi workbook, và không bao giờ lưu vào workbook, nên người khác không thấy thay đổi.

![Menu Zoom mở trên thanh công cụ với 150% được đánh dấu, phía trên sheet Budget được vẽ lớn gấp rưỡi](/img/platform/sheets/sheets-zoom-light.png)

### Màu {#colours}

**Text colour** và **Fill colour** (trên thanh công cụ hoặc menu **Format**) mở cùng một bảng màu: mười cột màu trong sáu
hàng, từ đen và các sắc xám tới các màu rực và đậm hơn. Bấm một màu, hoặc di chuyển bằng phím mũi tên rồi nhấn Enter, để áp
dụng cho vùng chọn.

Muốn dùng màu khác, gõ mã dạng `#rrggbb` (ví dụ `#1e3a8a`) vào ô dưới bảng màu rồi nhấn **Apply**; **Apply** bị mờ cho tới
khi mã hợp lệ. **Reset** bỏ màu: chữ trở về màu chữ của giao diện, còn nền về không màu.

![Bảng màu Fill colour mở từ thanh công cụ trên vùng chọn F3:F6: lưới màu 10 x 6, ô nhập #rrggbb với Apply, và Reset](/img/platform/sheets/sheets-format-colour-light.png)

Ô có màu nền nhưng không có màu chữ riêng sẽ dùng màu chữ của giao diện, nên ở giao diện tối chữ của nó sáng màu. Hãy đặt
thêm màu chữ nếu muốn ô có nền đọc như nhau ở cả hai giao diện.

### Gộp ô {#merge-cells}

Chọn từ hai ô trở lên, rồi chọn một mục trong **Format → Merge cells** hoặc nút thả xuống **Merge** trên thanh công cụ:

| Mục | Kết quả |
|---|---|
| **Merge all** | Cả vùng chọn thành một ô |
| **Merge horizontally** | Mỗi hàng của vùng chọn thành một ô |
| **Merge vertically** | Mỗi cột của vùng chọn thành một ô |
| **Unmerge** | Tách mọi vùng đã gộp mà vùng chọn chạm tới về lại các ô đơn |

Vùng gộp giữ **giá trị và định dạng của ô trên cùng bên trái** (của cả vùng chọn, của mỗi hàng hoặc của mỗi cột). Khi một
ô khác trong vùng có giá trị, Egret hỏi trước: *Merge cells?* — *Merging keeps only the upper-left value.* **OK** gộp và
bỏ các giá trị đó; **Cancel** giữ nguyên các ô. Undo lấy lại các giá trị. Vùng chọn lớn hơn 50.000 ô luôn được hỏi.

![Hộp thoại Merge cells? trên vùng chọn B3:C4 đang chứa bốn số: Merging keeps only the upper-left value, với Cancel và OK](/img/platform/sheets/sheets-format-merge-confirm-light.png)

Vùng gộp hiển thị và được chọn như một ô: bấm vào bất kỳ phần nào cũng chọn cả vùng, name box hiện địa chỉ ô trên cùng bên
trái, và phím mũi tên bước qua cả vùng trong một lần. Các mục gộp bị mờ với *Select two or more cells to merge* khi chỉ
chọn một ô, còn **Unmerge** bị mờ với *The selection holds no merged cells*.

### Viền {#borders}

**Format → Borders** và nút **Borders** trên thanh công cụ có cùng các kiểu viền: **All borders**, **Outer borders**,
**Inner borders**, **Horizontal borders**, **Vertical borders**, **Top border**, **Bottom border**, **Left border**,
**Right border** và **Clear borders**.

Menu vẽ đường mảnh màu đen. Popover **Borders** trên thanh công cụ còn có danh sách **Border style** (thin, medium, thick,
dashed, dotted, double) và bảng màu **Border colour**: chọn chúng trước, rồi nhấn một kiểu viền.

![Popover Borders mở từ thanh công cụ trên F3:F6: mười kiểu viền trong hai cột, danh sách Border style đang là thin, và bảng màu Border colour với ô nhập #rrggbb](/img/platform/sheets/sheets-format-borders-light.png)

### Paint format {#paint-format}

**Paint format** (nút con lăn sơn, hoặc **Format → Paint format**) chép định dạng từ chỗ này sang chỗ khác:

1. Chọn các ô có định dạng bạn muốn.
2. Nhấn **Paint format**. Nút giữ trạng thái nhấn.
3. Chọn các ô cần định dạng. Chúng nhận định dạng (định dạng số, font, màu, căn lề và viền); nội dung không đổi.

Một lần bấm áp dụng định dạng một lần. Bấm đúp nút để giữ nó bật, sơn được nhiều chỗ; bấm lại hoặc nhấn Esc để dừng.

Font, màu, viền và ô gộp được lưu cùng workbook. File Excel xuất ra giữ lại chúng, file Excel import vào cũng vậy; file
CSV chỉ có giá trị. Xem [Import và export](explore/sheets/import-export.md#formats-in-an-excel-file).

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

Mặc định cột rộng **120 px** và dòng cao **21 px**. Kéo mép tiêu đề cột để đổi độ rộng (50 tới 500 px, ở mọi mức zoom), hoặc
nhấp đúp vào mép để cột vừa với nội dung.

Chèn hoặc xoá dòng, cột sẽ viết lại công thức trên **mọi** sheet tab của workbook, không chỉ tab bạn vừa đổi. Một vùng mất
một phần dòng hoặc cột thì co lại; tham chiếu mà mọi ô của nó bị xoá, hoặc bị đẩy quá dòng 100.000 hay cột ZZ, thành
`#REF!`. Undo trả lại ô, định dạng, kích thước và công thức.

<!-- TODO(F3): rows cannot be resized; frozen rows are not pinned while scrolling. -->

## Copy, cắt và dán {#copy-cut-and-paste}

Chọn ô, rồi:

| Phím | Kết quả |
|---|---|
| Ctrl+C | Copy các ô. Viền nét đứt đánh dấu chúng; viền giữ nguyên để bạn dán tiếp, tới khi nhấn Esc hoặc gõ vào một ô |
| Ctrl+X | Cắt các ô. Lần dán kế tiếp chuyển ô tới đó, và công thức trên mọi sheet tab trỏ vào chúng đi theo. Công thức trỏ vào các ô bị lần dán ghi đè hiện `#REF!` |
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
access.* Thông báo hiện một lần cho mỗi trình duyệt. Mỗi lần dán như vậy được ghi vào audit log là `sheet.paste`, kèm tab, data tab và số ô, không bao giờ kèm giá trị.

![Thông báo sau khi dán giá trị từ data tab vào sheet tab, với Dismiss](/img/platform/sheets/sheets-paste-notice-light.png)

Admin của workspace có thể chặn kiểu dán này bằng cài đặt `paste_from_data` (xem
[Cài đặt và giới hạn](explore/sheets/settings.md#limits)). Khi đó không gì được dán và thông báo *Your admin has turned off
pasting values from data tabs into sheet tabs. Use SUMIFS or XLOOKUP to show data-tab values instead.* hiện trong một banner
ở cuối lưới đến khi bạn bấm Dismiss (qua API: `403
paste_blocked`, *Your admin does not allow pasting data-tab values into sheet tabs; use SUMIFS or XLOOKUP instead*).
Việc chặn dựa vào trình duyệt báo ô đến từ đâu, nên đây là hướng dẫn chứ không phải biện pháp bảo mật: giá trị vẫn có thể
được gõ vào hoặc dán từ nơi khác.

![Lần dán bị từ chối: Your admin has turned off pasting values from data tabs into sheet tabs, hiện trong một banner ở cuối lưới đến khi bạn bấm Dismiss](/img/platform/sheets/sheets-paste-blocked-light.png)

Một lần copy hoặc dán tối đa **100.000 ô**: *This selection has … cells. Copy takes up to 100,000: select fewer cells.* /
*This paste would fill … cells. Paste up to 100,000 cells at a time.*

## Fill {#fill}

| Làm | Kết quả |
|---|---|
| Kéo fill handle (ô vuông ở góc vùng chọn) | Nối tiếp vùng chọn vào các ô bạn kéo qua (xem quy tắc chuỗi bên dưới). Công thức được copy với tham chiếu dịch chuyển. Kéo ngược vào trong vùng chọn sẽ xoá các ô bạn rời khỏi |
| Giữ Ctrl khi thả | Đếm tăng cả từ một số đơn lẻ (*1* cho *2, 3, …*) thay vì lặp lại |
| Nhấp đúp fill handle | Điền xuống tới hết khối dữ liệu ở cột bên trái (hoặc bên phải) |
| Ctrl+D / Ctrl+R | Copy dòng trên cùng xuống / cột trái nhất sang phải trong vùng chọn. Khi chọn một ô, copy ô phía trên / bên trái |

Fill xét các giá trị đã gõ và nối tiếp theo quy tắc đầu tiên khớp; nếu không quy tắc nào khớp, fill lặp lại chúng:

| Giá trị | Fill cho |
|---|---|
| Một số | Lặp lại số đó (giữ Ctrl: đếm tăng 1) |
| Hai số trở lên | Theo xu hướng: *1, 3* cho *5, 7, …*; bước không đều thì theo đường thẳng khớp nhất, như Excel |
| Ngày | Các ngày tiếp theo, hoặc cùng bước như giữa các ngày |
| *Q1* … *Q4* | Quý tiếp theo, quay về *Q1* sau *Q4* |
| *Mon* hoặc *Monday*, *Jan* hoặc *January* | Ngày hoặc tháng tiếp theo, quay vòng, giữ kiểu viết và hoa thường |
| Chữ kết thúc bằng số, như *Item1* hay *Item09* | *Item2*, *Item10*, giữ các số 0 |

Fill lên trên hoặc sang trái nối tiếp các giá trị theo chiều ngược lại.

## Undo, lưu và xung đột {#undo-saving-and-conflicts}

Ctrl+Z hoàn tác, Ctrl+Y (hoặc Ctrl+Shift+Z) làm lại, tối đa 100 bước. Một lần dán hoặc fill là một bước. Chỉnh sửa ô và
thay đổi workbook (thêm, đổi tên, di chuyển hoặc xoá tab, cột tính toán) dùng chung một danh sách, nên Ctrl+Z hoàn tác theo
đúng thứ tự bạn đã làm. Mở một tab khác không tính là một bước. Bạn nhấn được Ctrl+Z ngay sau một thay đổi, kể cả khi thay đổi đó còn
đang được lưu. Hoàn tác được lưu như mọi chỉnh sửa, thành một phiên bản mới trong **Version history**.

Mỗi chỉnh sửa được lưu ngay. Nếu không lưu được, một thanh phía trên lưới báo lý do và các chỉnh sửa tiếp theo chờ tới khi
bạn xử lý:

| Mã trạng thái | Khi nào | Thanh báo |
|---|---|---|
| `413 sheet_too_large` | Thay đổi làm workbook vượt giới hạn ô có dữ liệu (`max_cells`, mặc định **200.000**; `details.kind` = `filled`), hoặc chạm hơn **100.000** ô một lúc (`details.kind` = `touched`). `details.limit` và `details.would` cho các con số | *Not saved: this workbook can hold 200,000 filled cells and this change would make 213,400. Remove some content, then try again.* hoặc *Not saved: this change touches 120,000 cells, more than the 100,000 cells one change can touch at once. Change a smaller range.* |
| `503 sheet_eval_timeout` | Tính toán mất hơn **5 giây**, hoặc server quá bận để bắt đầu: mỗi workbook chỉ tính một thay đổi mỗi lần, chỉ vài workbook cùng lúc, và mỗi workspace dùng tối đa một nửa số suất tính đó, nên một workspace bận không chặn các workspace khác | *The calculation took too long, so the change was not saved. Simplify the formulas, then try again.* |
| `400 invalid_op` | Một thay đổi trong lô không áp dụng được, ví dụ ô nằm ngoài sheet, dòng vượt `max_sheet_rows` của workspace, hoặc kích thước quá 2.000 px | *Change N could not be applied: …* |
| `403 paste_blocked` | Dán từ data tab khi workspace chặn | *Your admin has turned off pasting values from data tabs into sheet tabs. Use SUMIFS or XLOOKUP to show data-tab values instead.* |
| `409 version_conflict` | Người khác đã lưu workbook từ khi bạn mở | *This sheet was changed by someone else, so your last change was not saved. Reload to see the latest version.* kèm **Reload**. Sau khi tải lại, [Unsaved changes](explore/sheets/working-together.md#unsaved-changes) liệt kê những gì bạn đã gõ |
| `410 session_expired` | Phiên của tab đã quá 8 giờ | *This sheet's session expired. Reload to keep working.* |

Thông báo của server, cho client API, là *This workbook can hold 200,000 filled cells; this change would make 213,400*,
*One change can touch 100,000 cells; this one touches …* và *This workbook took too long to calculate*.

## Phím tắt {#keyboard-shortcuts}

**Help → Keyboard shortcuts** hiện các phím tắt của đúng hệ điều hành bạn đang dùng, ngay trong workbook.

### Sửa ô {#keys-edit}

| Windows và Linux | macOS | Tác dụng |
|---|---|---|
| Gõ phím | Gõ phím | Thay nội dung ô đang chọn |
| F2 hoặc Enter | F2 hoặc Enter | Sửa ô đang chọn (hoặc nhấp đúp) |
| Enter / Shift+Enter, Tab / Shift+Tab | Enter / ⇧Enter, Tab / ⇧Tab | Giữ nội dung và di chuyển xuống / lên, phải / trái |
| Esc | Esc | Huỷ sửa; bỏ viền copy |
| Delete | Delete | Xoá giá trị; giữ định dạng |
| Ctrl+Enter | ⌘Enter | Đưa nội dung vào mọi ô đang chọn (khi đang sửa) |
| Alt+Enter | ⌥Enter | Xuống dòng trong ô (khi đang sửa) |
| F4 | F4 | Xoay vòng `$` trong tham chiếu (trong công thức) |
| Ctrl+Z | ⌘Z | Hoàn tác |
| Ctrl+Y hoặc Ctrl+Shift+Z | ⇧⌘Z | Làm lại |
| Ctrl+C / Ctrl+X / Ctrl+V | ⌘C / ⌘X / ⌘V | Copy / cắt / dán |
| Ctrl+Shift+V | ⇧⌘V | Chỉ dán giá trị |
| Ctrl+D / Ctrl+R | ⌘D / ⌘R | Fill xuống / sang phải |

### Định dạng {#keys-format}

| Windows và Linux | macOS | Tác dụng |
|---|---|---|
| Ctrl+B / Ctrl+I / Ctrl+U | ⌘B / ⌘I / ⌘U | Đậm / nghiêng / gạch chân |
| Ctrl+Shift+1 | ⌃⇧1 | Định dạng số |
| Ctrl+Shift+2 | ⌃⇧2 | Định dạng giờ |
| Ctrl+Shift+3 | ⌃⇧3 | Định dạng ngày |
| Ctrl+Shift+4 | ⌃⇧4 | Định dạng tiền tệ |
| Ctrl+Shift+5 | ⌃⇧5 | Định dạng phần trăm |
| Ctrl+Shift+6 | ⌃⇧6 | Định dạng khoa học |
| Ctrl+\ | ⌘\ | Xoá định dạng |

Trên macOS, định dạng số dùng ⌃ (Control), vì ⇧⌘3, ⇧⌘4 và ⇧⌘5 là phím chụp màn hình.

### Di chuyển {#keys-move}

| Windows và Linux | macOS | Tác dụng |
|---|---|---|
| Ctrl+↑ / Ctrl+↓ / Ctrl+← / Ctrl+→ | ⌘↑ / ⌘↓ / ⌘← / ⌘→ | Tới mép dữ liệu theo hướng đó; thêm Shift để mở rộng vùng chọn tới đó |
| Alt+↓ hoặc Ctrl+Shift+PgDn | ⌥↓ hoặc ⌃⇧PgDn | Tab kế tiếp, từ lưới hoặc từ dải tab |
| Alt+↑ hoặc Ctrl+Shift+PgUp | ⌥↑ hoặc ⌃⇧PgUp | Tab trước đó |
| ← / →, Home / End | ← / →, Home / End | Trên tab: tab trước hoặc sau, tab đầu hoặc cuối |
| F2 | F2 | Trên tab: đổi tên (hoặc nhấp đúp) |
| F6 / Shift+F6 | F6 / ⇧F6 | Phần kế tiếp / trước đó của màn hình: thanh menu, thanh công cụ, name box, lưới, side panel, dải tab. Khi đang sửa ô hoặc công thức, phím này không làm gì, nên không mất chữ |

Các phím chuyển tab hoạt động từ lưới (data tab hoặc sheet tab) và từ dải tab, và lưới của tab mới nhận focus. Ctrl+PgDn và
Ctrl+PgUp không kèm Shift vẫn thuộc về trình duyệt, để chuyển tab của chính nó.

### Menu {#keys-menus}

| Windows và Linux | macOS | Tác dụng |
|---|---|---|
| Alt+Shift+F | ⌃⌥F | Mở menu **File** |
| Alt+Shift+E | ⌃⌥E | Mở menu **Edit** |
| Alt+Shift+V | ⌃⌥V | Mở menu **View** |
| Alt+Shift+I | ⌃⌥I | Mở menu **Insert** |
| Alt+Shift+O | ⌃⌥O | Mở menu **Format** |
| Alt+Shift+D | ⌃⌥D | Mở menu **Data** |
| Alt+Shift+H | ⌃⌥H | Mở menu **Help** |
| Shift+F10 hoặc phím Menu | ⇧F10 | Mở menu dòng và cột của ô đang chọn |
| Ctrl+/ | ⌘/ | Mở **Keyboard shortcuts**, danh sách này ngay trong workbook |

Chart đang được chọn có phím riêng; xem [Dùng chart bằng bàn phím](./connected-tables.md#chart-keyboard).

Khi một hộp thoại, menu hoặc bảng màu đang mở, phím tắt không tác động tới các ô phía sau.

## Giới hạn {#limits}

| Giới hạn | Giá trị |
|---|---|
| Kích thước sheet tab | `max_sheet_rows` dòng (mặc định 100.000) × 702 cột (A–ZZ) |
| Ô có dữ liệu trong một workbook, cộng mọi sheet tab | `max_cells` (mặc định 200.000) |
| Số ô một thay đổi được chạm tới | 100.000 |
| Số thay đổi gửi trong một request | 500 (lưới tự chia lô lớn hơn, vẫn là một bước undo) |
| Thời gian tính mỗi thay đổi | 5 giây |
| Số ô gửi khi mở tab | 50.000 ô đầu tiên theo dòng; phần còn lại đọc khi bạn cuộn |
| Độ rộng cột hoặc chiều cao dòng | Tối đa 2.000 px |
| Copy hoặc dán | 100.000 ô |
| Số tab mỗi workbook | `max_tabs` (mặc định 20) |

`max_tabs`, `max_cells` và `max_sheet_rows` là cài đặt của workspace và chỉ có thể hạ xuống; các giới hạn còn lại cố định
trong bản này. Tab đã có dòng vượt quá `max_sheet_rows` vừa hạ vẫn sửa, di chuyển, xoá nội dung và thu nhỏ được, nhưng
không thêm được ô mới vượt mức.

## Đọc thêm {#further-reading}

- [Bảng, pivot và chart trên sheet](explore/sheets/connected-tables.md)
- [Import và export](explore/sheets/import-export.md)
- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [Danh sách hàm](explore/sheets/functions.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
