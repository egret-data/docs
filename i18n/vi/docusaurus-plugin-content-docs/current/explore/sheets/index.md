---
sidebar_position: 1
---

# Egret Sheets

Egret Sheets mở một bảng trong catalog, một dataset, một saved query hoặc một câu lệnh SQL thành một **workbook**: một lưới
kiểu bảng tính trên dữ liệu trực tiếp. Bạn cuộn qua hàng triệu dòng, sắp xếp và lọc trên query engine, xem tổng của vùng
chọn và copy ô sang Excel hoặc Google Sheets. Mọi lần đọc đều chạy dưới danh tính **người đang xem workbook**, nên row filter
và column mask của chính họ được áp dụng, không phải của người tạo.

Dùng workbook khi bạn muốn xem từng dòng như trong bảng tính. Để dựng chart hoặc một trang số liệu, dùng
[Charts](explore/charts/index.md) và [Dashboards](explore/dashboards/index.md).

<!-- TODO(D1, screenshots from F6): sheets-list-light.png — the Sheets list with a few workbooks. -->
<!-- TODO(D1, screenshots from F6): sheets-workbook-light.png and sheets-workbook-dark.png — a workbook on a 1M-row table with the status bar showing a selection summary. -->

Một workbook có một hoặc nhiều **data tab**. Mỗi data tab hiển thị một nguồn và **chỉ đọc**: bạn thay đổi cách dữ liệu được
hiển thị (sắp xếp, lọc, cột), không bao giờ thay đổi chính dữ liệu.

:::note
Trong bản phát hành này data tab chỉ đọc được database **Trino**. Đếm dòng, tóm tắt vùng chọn và phím nhảy Ctrl+Mũi tên
trả về `400 unsupported_engine` trên engine khác.
:::

## Danh sách Sheets

Mở **Explore → Sheets**. Mục này xuất hiện khi workspace bật module `sheets` (xem [Cài đặt và giới hạn](explore/sheets/settings.md))
và bạn có `sheet:read`. Danh sách hiện các workbook bạn đọc được, với cột **Name** và **Updated** (đều sắp xếp được) và ô
**Search workbooks…**.

Menu hành động của mỗi dòng có **Open**, và khi có `sheet:write` thêm **Duplicate** (tạo *Copy of …*, do bạn sở hữu, không
mang theo các share của bản gốc) và **Move to Trash**.

Nếu module đang tắt, trang báo *Egret Sheets is not turned on for this workspace.*

## Tạo workbook

Bạn cần `sheet:write` và quyền đọc nguồn dữ liệu.

### Từ danh sách Sheets

1. Vào **Explore → Sheets** và nhấn **+ Workbook** (khi danh sách trống: **Create your first workbook**).
2. Trong **New workbook**, chọn **Source type**:

   | Source type | Bạn chọn gì |
   |---|---|
   | **Table** | Một **Database**, rồi tên **Catalog**, **Schema** và **Table** |
   | **Dataset** | Một dataset của workspace này |
   | **Saved query** | Một saved query của workspace này |
   | **SQL** | Một **Database** và một **SQL query**. Chỉ chấp nhận câu lệnh chỉ đọc, kiểm tra giống như SQL Lab |

3. Sửa **Workbook name** nếu muốn. Tên đi theo nguồn cho tới khi bạn đổi; nguồn SQL có tên *SQL query*.
4. Nhấn **Create**. Workbook mở ra với một data tab trên nguồn đó.

<!-- TODO(D1, screenshots from F6): sheets-new-workbook-light.png — the New workbook dialog on the Table source type. -->

### Open in Sheets

Bạn cũng có thể tạo workbook ngay tại nơi chứa dữ liệu. Mỗi nơi chỉ hiện **Open in Sheets** khi workspace bật module và bạn
có `sheet:write`; workbook được đặt tên theo nguồn và mở ngay.

| Nơi | Nguồn của workbook mới |
|---|---|
| **SQL Lab**, sau khi truy vấn chạy xong | Câu lệnh trong editor, hoặc chỉ đoạn đang chọn nếu có |
| Trang của một **dataset** | Dataset đó |
| Trang **table**, **view** hoặc **materialized view** trong **Data** | Bảng đó. Workbook được tạo trong workspace đầu tiên mà catalog được gán, nơi bạn bật Sheets và có `sheet:write` |

Saved query không có nút **Open in Sheets**; dùng **New workbook → Saved query**.

Nếu bạn không đọc được nguồn, trang báo *You do not have access to* kèm tên đối tượng và liên kết tới
[Access requests](workspace-settings/access-requests.md).

## Làm việc với workbook

Thanh trên cùng có tên workbook (sửa trực tiếp), trạng thái lưu, **Undo** và **Redo**, **Columns**, **History** và
**Move to Trash**. Bên dưới là dải tab, với chip **Data as of** cho biết lúc dữ liệu được đọc (theo UTC).

### Cuộn và nhảy

Cuộn như mọi bảng tính. Lưới lấy dòng từ engine khi bạn cuộn, mỗi request tối đa `window_max_rows` dòng (mặc định 500).
Lần đầu bạn nhảy xa trong một bảng lớn, Egret dựng một chỉ mục vị trí cho view đó; trong lúc dựng, các dòng hiện ra sau
một lúc chờ ngắn.

- **Go to row** ở thanh trạng thái (hoặc Ctrl+G / ⌘+G) hỏi số dòng từ 1 tới tổng số dòng và nhảy tới đó.
- **Ctrl+↓ / Ctrl+↑** (⌘ trên macOS) nhảy tới ô có dữ liệu cuối hoặc đầu của cột, như bảng tính trên máy. Server tìm điểm
  biên, nên phím này hoạt động cả ngoài các dòng đã tải.

### Sắp xếp và lọc

Mở menu cột bằng nút menu trên tiêu đề cột, hoặc nhấp chuột phải vào tiêu đề.

| Mục menu | Tác dụng |
|---|---|
| **Sort A → Z**, **Sort Z → A** | Sắp xếp toàn bộ view trên engine theo cột này |
| **Clear sort** | Hiện khi cột đang được sắp xếp |
| **Filter…** | Thêm bộ lọc trên cột này |
| **Hide column** / **Show column** | Ẩn hoặc hiện cột |
| **Freeze up to this column** | Giữ cột này và các cột bên trái trong tầm nhìn khi cuộn ngang |
| **Rename…** | Đặt nhãn hiển thị. Cột nguồn giữ nguyên tên |
| **Format** | Hiển thị dạng số, phần trăm, tiền tệ, ngày hoặc văn bản (xem bên dưới) |

Các toán tử lọc là **is**, **is not**, **contains**, **starts with**, **is greater than**, **is less than**, **is empty** và
**is not empty**. Bộ lọc đang áp dụng hiện thành chip phía trên lưới; bỏ một bộ lọc bằng nút **×** của nó. Thay đổi sắp xếp
và lọc được lưu ngay và view mở lại với chúng, nên số dòng đi theo.

<!-- TODO(D1, screenshots from F6): sheets-column-menu-light.png — the column menu open on a numeric column. -->

Các lựa chọn **Format** là **General**, **Number (1,234)**, **Number (1,234.56)**, **Percent (12.3%)**, **US dollar
($1,234.56)**, **Date (2026-12-22)**, **Date (22/12/2026)**, **Date (Dec 22, 2026)** và **Plain text**. Định dạng số dành
cho cột số, định dạng ngày cho cột date và timestamp.

### Cột

**Columns** mở một bảng liệt kê mọi cột, kể cả cột ẩn. Với mỗi cột bạn có thể đặt **Label**, đổi **Format**, ẩn hoặc hiện,
**Freeze up to this column**, **Move left** hoặc **Move right**, và thêm bộ lọc. Bạn cũng có thể kéo tiêu đề để đổi thứ tự
cột và kéo mép tiêu đề để đổi độ rộng.

### Tab

Nhấp chuột phải vào tab để có **Rename** và **Delete tab**, hoặc nhấp đúp để đổi tên. Xoá tab cần xác nhận; *Undo brings it
back until you leave the screen.* Không xoá được tab cuối cùng. Giao diện trong bản này chưa thêm được tab: workbook mới có
một tab, và chỉ thêm tab qua API (tối đa `max_tabs`, mặc định 20).

<!-- TODO(D1, verify against F6): keyboard access for the tab strip (F2 to rename, arrow keys between tabs) is in the plan but not in the code reviewed for this page. -->

### Thanh trạng thái và tóm tắt vùng chọn

Thanh trạng thái dưới lưới hiện số dòng (*Counting rows…* cho tới khi biết) và **Go to row**. Chọn các ô trong một cột, nó
hiện **Count**, **Sum**, **Avg**, **Min** và **Max**, do engine tính trên toàn bộ vùng chọn, không chỉ trên các dòng đã
tải. **Count** là số ô không rỗng; với cột không phải số chỉ có **Count**, bốn giá trị còn lại để trống.

- Vùng chọn trên nhiều cột hiện *Select cells in one column to see a summary*.
- Khoảng hơn 100.000 dòng hiện *Selection too large to summarise*. Chọn cả cột thì tóm tắt mọi dòng của view.

### Copy

Chọn ô và nhấn Ctrl+C (⌘+C) để copy, rồi dán vào Excel hoặc Google Sheets. Một lần copy chứa tối đa `copy_max_cells` ô
(mặc định 100.000). Cột bị mask được copy với giá trị đã mask.

<!-- TODO(D1, verify against F6): the S1 spec copies TSV + HTML through the grid's clipboard module with the copy_max_cells budget; in the code reviewed (feat/r5-sheets-f5-status) the grid still uses the built-in copy and does not read copy_max_cells. Re-check this section when F6 lands. -->

## Tự động lưu và phiên bản

Thay đổi tự lưu khoảng 1,5 giây sau khi bạn dừng; thay đổi sắp xếp và lọc lưu ngay. Tiêu đề hiện **Saved**, **Unsaved
changes**, **Saving…** hoặc **Not saved: reconnecting** (Egret tiếp tục thử lại). Rời trang khi còn thay đổi chưa lưu sẽ
được hỏi trước.

Mỗi lần lưu là một **version** mới. Các lần lưu của cùng một người trong vòng 60 giây được gộp thành một version, và mỗi
workbook giữ 200 version gần nhất.

**History** mở danh sách version: mỗi mục có tác giả, thời gian và nhãn như *Restored from v12*. **Preview** hiển thị version
đó; **Restore** ghi nó lại thành một version **mới**, nên không có gì bị ghi đè.

Nếu người khác đã lưu workbook kể từ lúc bạn mở, lần lưu của bạn bị từ chối và tiêu đề báo *This workbook changed elsewhere.
Your edit is kept as an unsaved copy.* Nhấn **Reload** để tải version của họ. Chỉnh sửa của bạn nằm trong **History** dưới
tên **Unsaved copy**, với **Preview unsaved copy** và **Restore unsaved copy**. Bản unsaved copy chỉ nằm trong tab trình
duyệt của bạn; rời trang là mất.

<!-- TODO(D1, screenshots from F6): sheets-history-light.png — the History panel with a restored version. -->

Nếu bạn có `sheet:read` nhưng không sửa được workbook, nó mở ở chế độ **View only**: *you can read this workbook but not
change it.*

## Thùng rác

**Move to Trash** (trong workbook hoặc trong danh sách) ẩn workbook khỏi danh sách. Workbook trong thùng rác chỉ đọc: không
mở được dữ liệu, không lưu, không duplicate và không khôi phục version được.

Chế độ xem **Trash** của danh sách hiện với người có `sheet:manage`. Mỗi dòng ở đó có **Restore** và **Delete permanently**
(*This cannot be undone.*). Chỉ workbook đã nằm trong thùng rác mới xoá vĩnh viễn được.

Chuyển vào thùng rác, khôi phục và xoá được phép với **chủ sở hữu** workbook (người tạo) hoặc bất kỳ ai có `sheet:manage`.

## Chia sẻ và quyền theo dòng

Workbook được chia sẻ giống dashboard hoặc app: cấp nó cho một user hoặc group, và share hiện trong
[Shared objects](workspace-settings/shared-objects.md). Chia sẻ cấp quyền vào **workbook**, không bao giờ vào dữ liệu
phía sau. Mỗi người xem đọc dưới danh tính của chính họ:

- Hai người có row filter khác nhau cùng mở một workbook thì mỗi người chỉ thấy dòng của mình, và số dòng cũng như phần tóm
  tắt khác nhau tương ứng.
- Cột bị mask hiện giá trị đã mask trong lưới, phần tóm tắt và khi copy.
- Người không đọc được nguồn thấy *You do not have access to* kèm tên đối tượng và liên kết **Access requests**, không phải
  một lưới trống.

<!-- TODO(D1, verify against F6): the workbook screen reviewed has no Share button; sharing works through the object grant API (`/api/ws/{workspace}/objects/sheet/{id}/grants`, see the shares API). Describe the Share control here once it lands. -->

## Quyền {#permissions}

| Quyền | Cho phép | Cấp sẵn cho |
|---|---|---|
| `sheet:read` | Thấy **Sheets**, liệt kê và mở workbook bạn đọc được, đọc dữ liệu, đọc giới hạn | `ws_viewer`, `ws_editor`, `ws_admin` |
| `sheet:write` | Tạo, sửa và duplicate workbook | `ws_editor`, `ws_admin` |
| `sheet:manage` | Quản lý share; xem Trash; chuyển vào thùng rác, khôi phục và xoá workbook bạn không sở hữu | `ws_admin` |
| `sheet:export` | Dành cho tính năng export ở giai đoạn sau; chưa route nào kiểm tra | `ws_editor`, `ws_admin` |

Mở workbook còn cần quyền đọc nguồn: đối tượng dataset (`dataset:read`) hoặc saved query (`saved_query:read`), và policy
của engine với bảng hoặc câu SQL. Xem [Permissions](reference/permissions.md).

## Phím tắt

| Phím | Tác dụng |
|---|---|
| Mũi tên, Tab, Shift+Tab, Enter, Shift+Enter | Di chuyển ô đang chọn |
| Shift+Mũi tên, Shift+click | Mở rộng vùng chọn |
| Ctrl+↓ / Ctrl+↑ (⌘ trên macOS) | Nhảy tới ô có dữ liệu cuối hoặc đầu của cột |
| Ctrl+G (⌘+G) | **Go to row** |
| Ctrl+C (⌘+C) | Copy vùng chọn |
| Nhấp chuột phải vào tiêu đề | Mở menu cột |
| Nhấp đúp vào tab | Đổi tên tab |

<!-- TODO(D1, verify against F6): Shift+F10 for the column menu, F2 to rename a tab and arrow keys on the tab strip are planned; they are not in the code reviewed. Add them to this table when they land. -->

## Giới hạn và vấn đề đã biết

- Data tab chỉ đọc database Trino.
- Data tab chỉ đọc: không sửa, dán, công thức hay cột tính toán trong bản này.
- Giới hạn mỗi workbook: tối đa `max_tabs` tab (mặc định 20), 500 cột mỗi tab, tài liệu workbook 1 MB.
- Chưa có nút **Refresh**; mở lại workbook để đọc dữ liệu mới. API có `POST …/tabs/{tab}/refresh`.

## Đọc thêm

- [Cài đặt và giới hạn](explore/sheets/settings.md)
- [Egret Sheets API](reference/rest-api/sheets.md)
- [Permissions](reference/permissions.md)
