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

![Một workbook có một sheet: bảng kết nối 4.821 đơn hàng, pivot Total theo region và status ở bên cạnh và biểu đồ cột Total theo region bên dưới pivot; phía trên lưới là thanh menu, thanh công cụ, ô name box và thanh công thức](/img/platform/sheets/sheets-workbook-light.png)

Một workbook có một hoặc nhiều **data tab**. Mỗi data tab hiển thị một nguồn và **chỉ đọc**: bạn thay đổi cách dữ liệu được
hiển thị (sắp xếp, lọc, cột), không bao giờ thay đổi chính dữ liệu. Bạn có thể thêm [cột tính toán](explore/sheets/formulas.md) vào data tab, và thêm **sheet tab**, lưới A1 tự do
cho dữ liệu nhập và bảng tổng hợp (xem [Sheet tab](explore/sheets/sheet-tabs.md)).

:::note
Trong bản phát hành này data tab được xây dựng cho database **Trino**. Trên engine khác (StarRocks), đếm dòng, tóm tắt
vùng chọn, phím nhảy Ctrl+Mũi tên và window sâu (nhảy quá màn hình đầu tiên hoặc một view đã sắp xếp) trả về
`400 unsupported_engine`.
:::

## Danh sách Sheets

Mở **Explore → Sheets** (`/explore/{workspace}/sheets`; một workbook mở tại `/explore/{workspace}/sheets/{id}`). Mục này
xuất hiện khi workspace bật module `sheets` (xem [Cài đặt và giới hạn](explore/sheets/settings.md)) và bạn có
`sheet:read`. Danh sách hiện các workbook bạn đọc được, với cột **Name**, **Owner** và **Updated** (**Name** và
**Updated** sắp xếp được) và ô **Search workbooks…**. **Owner** là người tạo workbook: *You* với workbook của chính bạn,
còn lại là tên hiển thị của người tạo mà danh sách gửi kèm mỗi workbook (`created_by_name` trong API), hoặc *—* khi chưa
biết tên (ví dụ tài khoản đã bị xoá). Trang không cần quyền xem danh sách thành viên để hiện cột này.

Menu hành động của mỗi dòng có **Open**; khi có `sheet:write` thêm **Duplicate** (tạo *Copy of …*, do bạn sở hữu, không
mang theo các share của bản gốc) và **Move to "Tên thư mục"**, **Remove from folder** hoặc **Move to new folder…** khi bạn
được di chuyển workbook đó; và **Move to Trash** khi bạn sở hữu workbook hoặc có `sheet:manage`. Thanh công cụ có
**Bookmarks**, **Bulk select**, **Trash** và **New folder** bên cạnh **+ Workbook** (xem
[Thư mục, bookmark và chọn nhiều](#folders-bookmarks-and-bulk-select)).

Nút **Trash** hiện với người có `sheet:manage`, và với người có một workbook do mình tạo đang nằm trong thùng rác (xem
[Thùng rác](#trash)). Người không thuộc hai nhóm này không thấy nút.

Nếu module đang tắt, trang báo *Egret Sheets is not turned on for this workspace.*, và liên kết tới một workbook cũng
báo như vậy thay vì mở ra.

![Danh sách Sheets với ba workbook, các cột Name, Owner và Updated, nút Trash và + Workbook](/img/platform/sheets/sheets-list-light.png)

## Thư mục, bookmark và chọn nhiều {#folders-bookmarks-and-bulk-select}

### Bookmark

Mỗi dòng có một ngôi sao ở đầu ô **Name**. Nhấn vào để bookmark workbook; ngôi sao tô đầy. Bookmark là **riêng tư**:
chúng thuộc về tài khoản của bạn và người khác không thấy. Để chỉ hiện các workbook bạn đã bookmark, nhấn **Bookmarks**
trên thanh công cụ; khi không có, trang báo *No bookmarked workbooks.* Nhấn lại để xem tất cả. Bookmark chỉ cần
`sheet:read`.

### Thư mục

Thư mục gom workbook thành một danh sách phẳng một cấp. Chúng được chia sẻ: mọi người xem được danh sách Sheets đều thấy
cùng các thư mục workbook, và chúng tách biệt với thư mục của charts, dashboards hay datasets.

Nhấn **New folder** trên thanh công cụ, nhập tên trong hộp thoại rồi nhấn **Create** (toast báo *Folder created*). Tên
thư mục được cắt khoảng trắng hai đầu và phải không trùng trong các thư mục workbook của workspace, không phân biệt hoa
thường. Tạo thư mục cần `sheet:write`; đổi tên hoặc xoá thư mục còn cần quyền ghi trên chính thư mục đó.

Khi workspace có ít nhất một thư mục workbook, danh sách được gom dưới các tiêu đề có thể thu gọn — các thư mục theo thứ
tự chữ cái, rồi đến **Uncategorized** — kèm số workbook trong mỗi thư mục. Nhấn vào tiêu đề để thu gọn hoặc mở ra; Egret
nhớ lựa chọn này trong trình duyệt. Dòng tóm tắt đếm số workbook và số thư mục (*2 workbooks · 2 folders*). Khi không
có thư mục, danh sách lại phẳng. Màn hình **Trash** luôn phẳng: không có tiêu đề thư mục và không đếm thư mục.

Workbook chuyển giữa các thư mục theo một trong các cách sau:

- **Menu hàng.** Mở **…** trên workbook và chọn **Move to "Tên thư mục"**. **Remove from folder** đưa nó về
  *Uncategorized*. **Move to new folder…** hỏi tên, tạo thư mục và chuyển workbook vào đó trong một bước (toast
  *Moved*).
- **Kéo và thả.** Kéo một hàng thả lên tiêu đề thư mục, hoặc lên *Uncategorized*.
- **Chọn nhiều.** Nhấn **Bulk select**, đánh dấu các workbook, rồi nhấn **Move n to folder…** và chọn một thư mục,
  **Uncategorized** hoặc **New folder…**.

Di chuyển workbook cần `sheet:write` trên workbook và thuộc một trong hai: bạn sở hữu nó hoặc có `sheet:manage` trên nó,
cùng quyền ghi trên thư mục đích. Người không có quyền đó không được hiện lệnh di chuyển trên hàng và không kéo được
hàng đó; menu hàng vẫn có **Open** (và **Duplicate** khi có `sheet:write`). Người tạo bị **Blocked** trên thư mục hoặc
bị giáng xuống **Viewer** không dời được workbook, và không ai dời được workbook vào thư mục **Blocked** với họ. Hàng mà họ không được chuyển vào thùng rác hay di chuyển thì không có ô chọn trong
chọn nhiều. Di chuyển bị từ chối thì hiện lý do bằng toast, cùng câu chữ các danh sách Explore khác dùng, và workbook vẫn
nằm chỗ cũ. Di chuyển không đổi tài liệu, phiên bản lịch sử hay lease chỉnh sửa.

Menu **⋯** của tiêu đề thư mục có:

| Mục | Tác dụng | Cần |
|---|---|---|
| **Share…** | Cấp quyền cho người dùng hoặc nhóm trên thư mục và các workbook trong đó; share Editor còn cho họ ghi | `sheet:manage` |
| **Rename** | Đổi tên thư mục | `sheet:write` trên thư mục |
| **Delete** | Xoá thư mục; các workbook trong đó chuyển về *Uncategorized* | `sheet:write` trên thư mục |

**Delete** hỏi trước (*Delete folder?*); hộp thoại nêu tên thư mục và cho biết điều gì xảy ra với những gì bên trong
("The 2 workbooks in it move to Uncategorized; none is deleted.", hoặc "It is empty."). Xoá thư mục không bao giờ xoá
workbook. Share trên thư mục có hiệu lực với các workbook bên trong khi chúng còn ở đó, và chuyển workbook ra ngoài sẽ
lấy lại share đó. Xoá thư mục gỡ các share đã đặt trên nó, nên chúng không còn áp dụng cho các workbook chuyển về
*Uncategorized*; nhưng không bao giờ gỡ một Block. Đổi tên hoặc xoá thư mục cần `sheet:write` trên thư mục đó, và tạo
hay dời workbook vào thư mục cần quyền ghi trên thư mục đích; người bị chặn trên thư mục nhận `403`
(`folder_write_required`). Thư mục còn grant **Blocked** đang hiệu lực thì không xoá được: yêu cầu xoá trả `409`
(`folder_has_blocks`) và đề nghị gỡ các grant Blocked trước. Workbook mà thư mục của nó đã bị xoá trước bản này cũng giữ
Block: khi nâng cấp, mỗi deny trên thư mục đã mất được mang sang workbook trước khi xoá id thư mục, còn share allow thì
không được mang sang. Thư mục là danh sách phẳng và không dời chỗ.

Khi **Search workbooks…** hoặc bộ lọc **Bookmarks** đang bật, các workbook khớp vẫn nằm dưới tiêu đề của mình và thư mục
không có kết quả khớp bị ẩn đi. Workbook mà thư mục của nó bị người khác xoá trong lúc danh sách đang mở hiện dưới
*Uncategorized*.

Từ workbook đang nằm trong một thư mục, **File → New workbook** mở hộp thoại **New workbook** với thư mục đó, nên
workbook mới được tạo ở đó; **File → Import file…** thêm tab đã import vào chính workbook đó (vốn đã ở cùng thư mục), và
**Make a copy** giữ thư mục của workbook khi bạn được ghi ở đó.

![Danh sách Sheets gom theo các thư mục Finance và Ops, rồi Uncategorized, với một workbook được đánh dấu sao và các nút Bookmarks, Bulk select, Trash, New folder, + Workbook](/img/platform/sheets/sheets-list-folders-light.png)

### Chọn nhiều

Nút danh sách trên thanh công cụ bật cột ô chọn cho các workbook bạn được di chuyển hoặc chuyển vào thùng rác (ô chọn ở
đầu bảng chọn mọi hàng đang hiện). Đánh dấu vài workbook, rồi dùng **Move n to folder…** hoặc **Move n to Trash** cạnh
ô tìm kiếm. Các thư mục đang thu gọn không được **select all** tính vào. **Move n to Trash** hỏi trước (*2 workbooks move
to the Trash. You can restore them from there.*).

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
   | **SQL** | Một **Database** và một **SQL query**. Phải là câu lệnh chỉ đọc, kiểm tra giống như SQL Lab, và chạy dưới danh tính người đang xem workbook theo policy của engine. Cần thêm `query:run` |

3. Sửa **Workbook name** nếu muốn. Tên đi theo nguồn cho tới khi bạn đổi; nguồn SQL có tên *SQL query*.
4. Nhấn **Create**. Workbook mở ra với một data tab trên nguồn đó. Khi hộp thoại được mở từ một workbook nằm trong thư
   mục (**File → New workbook**), workbook mới được tạo trong thư mục đó.

![Hộp thoại New workbook ở loại nguồn Table, đã điền iceberg, sales, orders và tên workbook Revenue 2026](/img/platform/sheets/sheets-new-workbook-light.png)

### Open in Sheets

Bạn cũng có thể tạo workbook ngay tại nơi chứa dữ liệu. Mỗi nơi chỉ hiện **Open in Sheets** khi workspace bật module và bạn
có `sheet:write`. Từ SQL Lab và trang dataset, workbook được đặt tên theo nguồn và mở ngay; từ trang table, hộp
**New workbook** mở ra với nguồn đã điền sẵn và bạn bấm **Create**.

| Nơi | Nguồn của workbook mới |
|---|---|
| **SQL Lab**, sau khi truy vấn chạy xong | Câu lệnh đã chạy, trên kết nối nó đã chạy (chỉ đoạn chọn nếu bạn chạy đoạn chọn), kể cả khi bạn đã sửa editor sau đó. Không có với câu lệnh chứa placeholder `{{param}}` |
| Trang của một **dataset** | Dataset đó |
| Trang **table**, **view** hoặc **materialized view** trong **Data** | Bảng đó, điền sẵn trong hộp **New workbook**. Workbook được tạo trong workspace đầu tiên mà catalog được gán, nơi bạn bật Sheets và có `sheet:write` |

Saved query không có nút **Open in Sheets**; dùng **New workbook → Saved query**
([KI-465](known-issues.md#egret-sheets)).

Câu lệnh SQL chứa placeholder `{{param}}` không thành workbook được: data tab không có cách điền tham số, nên SQL Lab không
hiện **Open in Sheets** cho nó. Hãy thay placeholder bằng giá trị trước.

Nếu bạn không đọc được nguồn, trang báo *You do not have access to* kèm tên đối tượng và liên kết tới
[Access requests](workspace-settings/access-requests.md).

![Một tab workbook mà người xem không đọc được nguồn: You do not have access to sales.orders, kèm liên kết Access requests](/img/platform/sheets/sheets-access-message-light.png)

## Làm việc với workbook

Màn hình workbook bố trí giống một bảng tính trên máy tính, từ trên xuống:

- **Dòng tiêu đề**: tên workbook và trạng thái lưu. Tên hiện như chữ thường: bấm vào để sửa. Enter kết thúc việc sửa, Esc trả lại
  tên cũ.
- **Thanh menu**: **File**, **Edit**, **View**, **Insert**, **Format**, **Data** và **Help** (xem [Menu](#menus)).
- **Thanh công cụ**: một hàng gồm các mục menu hay dùng nhất: **Undo**, **Redo**, zoom, định dạng số, font và cỡ chữ, định
  dạng chữ và ô, căn lề, **Insert chart**, **Insert pivot table** và **Refresh**. Phần không đủ chỗ nằm trong **…** (*More*).
  Rê chuột lên nút để xem tên và phím tắt; xem [Thanh công cụ](explore/sheets/sheet-tabs.md#the-toolbar).
- **Name box và thanh công thức** (xem [Name box và thanh công thức](#name-box-and-formula-bar)).
- **Lưới** của tab đang mở, với **side panel** bên phải khi có panel đang mở (xem [Side panel](#side-panel)).
- **Tab và thanh trạng thái** ở dưới cùng: dải tab bên trái, thanh trạng thái bên phải nó, và **Data as of** ở đầu bên
  phải, cho biết lúc dữ liệu được đọc (theo UTC). Xem [Độ mới của dữ liệu](#data-freshness) để biết thời điểm đó nghĩa là
  gì.

Các nút **Undo**, **Redo**, **Columns**, **History** và **Move to Trash** của các bản trước không còn ở đầu màn hình: chúng
nay nằm trong menu **Edit**, **Data** và **File**.

### Menu {#menus}

| Menu | Mục |
|---|---|
| **File** | **New workbook**, **Open…** (danh sách Sheets), **Make a copy**, **Import file…**, **Export tab as Excel (.xlsx)**, **Export tab as CSV**, **Export selection as Excel (.xlsx)**, **Export selection as CSV**, **Export table as Excel (.xlsx)** và **Export table as CSV** (trên sheet có bảng kết nối), **Version history**, **Move to trash** |
| **Edit** | **Undo** (Ctrl+Z), **Redo** (Ctrl+Y), **Cut** (Ctrl+X), **Copy** (Ctrl+C), **Paste** (Ctrl+V), **Delete values** (Delete), **Go to row…** |
| **View** | **Gridlines**, **Zoom ▸** (xem [Zoom](explore/sheets/sheet-tabs.md#zoom)), **Pivot or chart editor**, **Data connections panel** |
| **Insert** | **Connected table…**, **Pivot table**, **Chart**, **Sheet** |
| **Format** | **Number ▸**, **Text ▸** (đậm, nghiêng, gạch chân, gạch ngang, font, cỡ chữ), **Alignment ▸** (căn ngang, căn dọc, xuống dòng), **Merge cells ▸**, **Borders ▸**, **Text colour ▸**, **Fill colour ▸**, **Paint format**, **Clear formatting** (Ctrl+\\); xem [Định dạng ô](./sheet-tabs.md#format-cells) |
| **Data** | **Refresh**, **Refresh settings…** (xem [Điểm refresh](#refresh-point)), **Columns…**, **Extract to cells…**, **Update extract…**, **Explode table…**, **Move or resize table…** (xem [Bảng, pivot và chart trên sheet](explore/sheets/connected-tables.md)) |
| **Help** | **Keyboard shortcuts**, **Egret Sheets docs** |

Mục nào không chạy được thì bị mờ, rê chuột lên sẽ thấy lý do: ví dụ *Select a cell on a sheet tab to format it* cho các
mục **Format** trên data tab, *Open a data tab to use this* cho **Refresh** trên sheet tab, hoặc *You can view this
workbook but not edit it* cho mọi mục chỉnh sửa trong workbook **View only**. Một số điểm cần lưu ý:

- **Import file…** và các mục **Export** được mô tả trong [Import và export](explore/sheets/import-export.md). Các mục
  **Export** không có trong menu với người không có `sheet:export`.
- **Paste** trong menu bị mờ vì menu của trình duyệt không đọc được clipboard; nhấn **Ctrl+V** (⌘+V).
- **Format**, **Cut** và **Delete values** dùng trên [sheet tab](explore/sheets/sheet-tabs.md). Định dạng hiển thị của data
  tab đặt trong [menu cột](#sắp-xếp-và-lọc).
- **Gridlines** bật hoặc tắt đường lưới của sheet tab. Lựa chọn được giữ trong trình duyệt của bạn, cho mọi workbook.
- **Data → Refresh** mở lại data tab, giống như mở lại workbook (xem [Độ mới của dữ liệu](#data-freshness)).
- **Move to trash** bị mờ trừ khi bạn là chủ sở hữu workbook hoặc có `sheet:manage` (xem [Thùng rác](#trash)).

Thanh menu là một điểm dừng Tab: ← và → chuyển giữa các menu, ↓ hoặc Enter mở menu, Esc đóng menu và trả focus về tên menu.
Alt+Shift cùng một chữ cái (⌃⌥ trên macOS) mở menu ngay từ lưới, và Esc khi đó trả về đúng ô cũ. Thanh công cụ cũng là một
điểm dừng Tab: ← và → chuyển giữa các nút, Home và End tới nút đầu và cuối. F6 chuyển từ phần này sang phần kế tiếp của màn
hình.

### Name box và thanh công thức {#name-box-and-formula-bar}

**Name box** bên trái thanh công thức hiện ô đang chọn (`B5`) hoặc vùng chọn (`A1:D20`). Gõ một địa chỉ vào đó rồi nhấn
Enter để nhảy tới:

| Bạn gõ | Đi tới |
|---|---|
| `B5` | Ô đó của tab đang mở |
| `A1:D20` | Chọn vùng đó của tab đang mở |
| `Sheet2!C3`, `'Sheet 2'!C3` | Ô đó của tab khác (đặt tên có khoảng trắng trong dấu nháy; `''` là một dấu nháy trong tên) |
| `Orders` | Tab có tên đó (không phân biệt hoa thường) |

Địa chỉ nằm ngoài lưới, tab không tồn tại hoặc một công thức đều bị từ chối, kèm thông báo ngắn dưới ô (ví dụ *This sheet
has 702 columns.*); Esc đặt lại địa chỉ hiện tại và quay về lưới. Nút **▾** cạnh ô (*Go to tab*) liệt kê mọi tab.

Cả workbook có **một thanh công thức**. Nội dung của nó tuỳ theo tab:

- Trên **sheet tab**, nội dung đã gõ của ô đang chọn, sửa như trong ô (xem [Sheet tab](explore/sheets/sheet-tabs.md)).
- Trên **data tab**, công thức của [cột tính toán](explore/sheets/formulas.md#edit-rename-delete-move-and-format) đang chọn;
  cột khác hiện *Select a calculated column to see and edit its formula.*
- Trên một ô của **pivot**, *Pivot table (read-only)*; trong **bảng kết nối**, *Table cells are read-only.*

### Side panel {#side-panel}

**Version history**, **Columns** và trình soạn **pivot**, **chart** mở trong một panel bên phải lưới, nên lưới vẫn hiện.
Mỗi lúc chỉ mở một panel: mở panel khác sẽ thay nó. Kéo mép trái để đổi độ rộng; **×** (*Close panel*) hoặc Esc đóng panel
và trả focus về chỗ cũ.

Chọn một pivot sẽ mở trình soạn của nó trong panel, và rời đi sẽ đóng lại. Trình soạn của chart mở bằng nhấp đúp hoặc Enter. Đóng trình
soạn giữ nguyên pivot hoặc chart; **View → Pivot or chart editor** mở lại. Không có `sheet:write` thì không có trình soạn. Xem
[Pivot table](explore/sheets/pivots.md) và [Chart](explore/sheets/charts.md).

Khi màn hình hẹp hơn 769 px (768 px trở xuống), panel thành **bottom sheet**: rộng hết màn hình, nằm sát mép dưới và cao
tối đa 45% chiều cao màn hình. Ở đó không kéo đổi kích thước được. Kết quả vẫn hiện phía trên nó, và cuối trang có chừa
chỗ để bạn cuộn dải tab và thanh trạng thái ra khỏi sheet.

Cột boolean hiện một ô tick không bấm được; khi copy cho ra `TRUE` hoặc `FALSE`. Một đường liền đánh dấu mép các cột được
cố định (freeze).

### Cột bị mask

Khi giá trị của cột bị policy mask với bạn, tiêu đề cột hiện biểu tượng con mắt có gạch chéo. Rê chuột vào để đọc *Values in
this column are masked by a policy*. Engine tự áp dụng mask, nên lưới, phần tóm tắt vùng chọn và khi copy đều mang giá trị
đã mask.

Biểu tượng chỉ hiện khi server **biết** cột bị mask. Qua API, đó là trường `masked` của từng cột trong danh sách `columns` của
tab, kiểu `boolean | null`:

| `masked` | Ý nghĩa | Tiêu đề cột |
|---|---|---|
| `true` | Mọi engine profile phục vụ bảng đều mask cột này với bạn | Biểu tượng kèm tooltip |
| `false` | Không engine profile nào biến đổi cột | Không có biểu tượng |
| `null` | Egret không xác định được | Không có biểu tượng |

Cờ này chỉ được tính cho tab có kết nối cơ sở dữ liệu **delegated** (engine chạy truy vấn với chính danh tính của bạn) và
thuộc workspace của bạn. Với kết nối khác, engine chạy dưới email của bạn hoặc một service account, nên Egret không biết
engine mask gì với bạn và `masked` là `null`. **Dataset** trên một bảng vật lý có cờ thật như tab bảng.

`null` cũng xuất hiện với nguồn **SQL**, **dataset** ảo (SQL) hoặc **saved query**, với bảng không có catalog, khi bạn chưa có engine
username, khi catalog chưa đăng ký, khi lần tra cứu lỗi, và khi các profile không thống nhất hoặc policy không quyết định
được. Vì vậy không thấy biểu tượng **không** có nghĩa là cột chưa bị mask.

### Cuộn và nhảy

Cuộn như mọi bảng tính. Lưới lấy dòng từ engine khi bạn cuộn, mỗi request tối đa `window_max_rows` dòng (mặc định 500).
Lần đầu bạn nhảy xa trong một bảng lớn, hoặc sắp xếp nó, Egret dựng một chỉ mục vị trí cho view đó. Trong lúc dựng, thanh
**Preparing rows…** nằm phía trên lưới. Thanh đầy dần theo tiến độ server báo (*Preparing rows… 40%*) và chạy không kèm số
cho tới khi có báo cáo đầu tiên. Con số chỉ ước lượng thô: nó tăng theo bước khi từng phần của quá trình dựng xong, không
đều theo thời gian, và không có ước tính thời gian. Các dòng hiện ra khi dựng xong.

- **Go to row** ở thanh trạng thái (hoặc Ctrl+G / ⌘+G) hỏi số dòng từ 1 tới tổng số dòng và nhảy tới đó.
- **Ctrl+↓ / Ctrl+↑** (⌘ trên macOS) nhảy tới ô có dữ liệu cuối hoặc đầu của cột, như bảng tính trên máy. Server tìm điểm
  biên, nên phím này hoạt động cả ngoài các dòng đã tải.

### Sắp xếp và lọc

Mở menu cột bằng nút menu trên tiêu đề cột, nhấp chuột phải vào tiêu đề, hoặc từ bàn phím bằng Shift+F10 hay phím
context-menu (mở menu của cột chứa ô đang chọn). Khi menu hoặc hộp thoại của nó đóng, focus quay về lưới. Trong workbook
**View only**, menu chỉ ghi *View only: you can read this workbook but not change it.*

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

![Menu cột mở trên cột số order_id](/img/platform/sheets/sheets-column-menu-light.png)

Các lựa chọn **Format** là **General**, **Number (1,234)**, **Number (1,234.56)**, **Percent (12.3%)**, **US dollar
($1,234.56)**, **Date (2026-12-22)**, **Date (22/12/2026)**, **Date (Dec 22, 2026)** và **Plain text**. Định dạng số dành
cho cột số, định dạng ngày cho cột date và timestamp.

### Cột

**Data → Columns…** (hoặc **View → Data connections panel**) mở mục **Columns** trong side panel, liệt kê mọi cột, kể cả cột ẩn. Với mỗi cột bạn có thể đặt **Label**, đổi **Format**, ẩn hoặc hiện,
**Freeze up to here**, **Move left** hoặc **Move right**, và thêm bộ lọc. Bạn cũng có thể kéo tiêu đề để đổi thứ tự
cột, kéo mép tiêu đề để đổi độ rộng, hoặc nhấp đúp vào mép để cột vừa với nội dung.

### Tab

Nhấp chuột phải vào tab (hoặc nhấn Shift+F10 hay phím context-menu trên tab) để có **Rename** và **Delete**; nhấp đúp
hoặc nhấn F2 trên tab để đổi tên. Trong ô tên, Enter giữ tên mới, Esc huỷ. Xoá tab hỏi *Delete the tab “…”?* kèm cảnh báo
*Undo brings it back until you leave the screen*; xác nhận bằng **Delete tab**. **Delete** bị mờ ở tab cuối cùng. Đổi tên
và xoá cần workbook bạn sửa được.

![Menu tab mở trên tab Customers, với Rename, Duplicate, Move left, Move right (bị làm mờ ở tab cuối), Delete, Download as CSV và Download as Excel (.xlsx)](/img/platform/sheets/sheets-tab-menu-light.png)

Từ bàn phím, ← và → chuyển giữa các tab (quay vòng ở hai đầu), Home và End tới tab đầu và cuối, Enter hoặc Space mở tab.

Menu còn có **Duplicate**, **Move left** và **Move right**. Dải tab nằm dưới lưới. Nút **+** (*Add sheet*) bên trái dải tab
thêm một sheet tab hoặc data tab, tối đa `max_tabs` (mặc định 20); **Insert → Sheet** và **Insert → Data table…** cũng làm
vậy. Nút **☰** cạnh đó (*All sheets*) liệt kê mọi tab, hữu ích khi tên dài hoặc nhiều tab không vừa; tab đang mở luôn được
cuộn vào tầm nhìn. Xem [Sheet tab](explore/sheets/sheet-tabs.md#manage-tabs).

### Thanh trạng thái và tóm tắt vùng chọn

Thanh trạng thái, ở dưới cùng bên phải dải tab, hiện số dòng của data tab (*Counting rows…* cho tới khi biết) và **Go to row**. Chọn các ô trong một cột, nó
hiện **Count**, **Sum**, **Avg**, **Min** và **Max**, do engine tính trên toàn bộ vùng chọn, không chỉ trên các dòng đã
tải. **Count** là số ô không rỗng; với cột không phải số chỉ có **Count**, bốn giá trị còn lại để trống.

- Vùng chọn trên nhiều cột hiện *Select cells in one column to see a summary*.
- Khoảng hơn 100.000 dòng hiện *Selection too large to summarise*. Chọn cả cột thì tóm tắt mọi dòng của view.

Trên sheet tab, thanh trạng thái hiện **Sum**, **Avg** và **Count** của các ô đang chọn (Sum và Avg hiện khi có ít nhất
hai ô là số). **Sum** chính xác: `0.1 + 0.2` là `0.3`, tổng có tới 30 chữ số phần nguyên được hiện đủ, không bị làm
tròn. Quá 30 chữ số phần nguyên, Sum và Avg chuyển sang dạng mũ ngắn với sáu chữ số có nghĩa, cắt bớt chứ không làm
tròn, và bỏ phần thập phân: tổng 47 chữ số bắt đầu bằng `1234567` hiện là `1.23456e+46`. **Avg** được làm tròn tới hai
chữ số thập phân. Trên tab pivot hoặc chart, thanh trạng thái chỉ hiện **Data as of** của data tab
mà tab đó đọc.

![Chọn D2:D7 trên sheet tab với 0.1, 0.2, 1234.5678, 0.07, 19.99 và 5; thanh trạng thái hiện Sum 1,259.9278, Avg 209.99 và Count 6](/img/platform/sheets/sheets-status-sheet-sum-light.png)

![Mười ô được chọn trong cột amount; thanh trạng thái hiện 1,000,000 rows, Go to row và Count, Sum, Avg, Min, Max của vùng chọn](/img/platform/sheets/sheets-status-summary-light.png)

### Copy

Chọn ô và nhấn Ctrl+C (⌘+C) để copy, rồi dán vào Excel hoặc Google Sheets. Clipboard nhận cả văn bản phân tách bằng tab
lẫn một bảng HTML, nên khi dán vào bảng tính các ô vẫn tách riêng. Ô được copy đúng như đang hiển thị, theo định dạng của
cột; cột bị mask được copy với giá trị đã mask. Các dòng chưa tải sẽ được lấy trước, nên copy một khoảng dài có thể mất
một lúc; trong lúc đó dòng dưới thanh công cụ ghi *Copying…*.

Mỗi lần copy có hai giới hạn:

- Tối đa **100.000 ô**. Vùng chọn lớn hơn bị từ chối trước khi đọc gì: *This selection has … cells. Copy takes up to
  100,000: select fewer cells.* Lưới dùng mức cố định này; nó chưa đọc giới hạn workspace `copy_max_cells`
  ([KI-464](known-issues.md#egret-sheets)).
- Tối đa **10 MB** văn bản. Vùng chọn nằm trong giới hạn ô nhưng văn bản lớn hơn bị từ chối sau khi đọc: *This selection
  is … MB as text. Copy takes up to 10 MB: select fewer cells or columns.*

Nếu chưa biết số dòng, dòng đó ghi *Row count is still loading. Try copying again in a moment.*

## Tự động lưu và phiên bản

Thay đổi tự lưu khoảng 1,5 giây sau khi bạn dừng; thay đổi sắp xếp và lọc lưu ngay. Tiêu đề hiện **Saved**, **Unsaved
changes**, **Saving…** hoặc **Not saved: reconnecting** (Egret tiếp tục thử lại). **Saved** tính cả tài liệu và chữ trong ô
của mọi sheet tab của workbook, kể cả tab không mở: chữ còn chờ ở tab khác làm tiêu đề không báo **Saved** (và chữ đang chờ
lúc offline hiện **Not saved: reconnecting**). Rời trang khi còn thay đổi chưa lưu sẽ được hỏi trước.

Nếu server từ chối lần lưu bằng `413` vì tài liệu workbook vượt 1 MiB, tiêu đề báo *This workbook is too large to save.
Remove some content, then try again; your edits stay on this page until it saves.* Egret **không** tự thử lại, vì gửi lại cùng tài liệu thì không thể thành công;
lần chỉnh sửa tiếp theo của bạn sẽ thử lưu lại. Rời trang vẫn được hỏi trước.

Mỗi lần lưu là một **version** mới. Các lần lưu trong vòng 60 giây được gộp thành một version: của cùng một người, hoặc của
bất kỳ ai khi [Edit together](explore/sheets/edit-together.md) đang bật. Mỗi workbook giữ 200 version gần nhất.

**File → Version history** mở mục **Version history** trong [side panel](#side-panel), nằm cạnh lưới chứ không đè lên,
nên lưới vẫn hiện khi bạn xem lịch sử. **×** (*Close panel*) đóng panel. Mỗi mục có tên của mọi người đã viết trong version
đó (*Lan*, *Lan and Minh*, hoặc *Lan, Minh and 2 others* với đầy đủ tên trong tooltip và cho trình đọc màn hình), thời gian
và nhãn như *Restored from v12*. Trong API, một mục trong danh sách version giữ `author` là id của tác giả đầu tiên và thêm
`authors`, mọi người đã viết trong version đó với `id` và `display_name`: *Unnamed user* cho người đang hoạt động không có
tên dùng được, *Deleted user* khi họ đã mất hoặc ở ngoài workspace, không bao giờ là email hay một phần email.
**Preview** hiển thị version đó; **Restore** ghi nó lại thành một version **mới**, nên không có gì bị ghi đè.

Mặc định mỗi lúc một người sửa workbook; xem [Làm việc chung trong workbook](explore/sheets/working-together.md). Khi admin
workspace bật [Edit together](explore/sheets/edit-together.md), tối đa 20 người sửa cùng nhau.

Mỗi lần lưu gửi lại `ETag` của workbook trong `If-Match`. Nếu người khác, ví dụ một client gọi API, đã lưu workbook kể từ lúc bạn mở, server trả về
`409` và tiêu đề báo *This workbook changed elsewhere. Your edit is kept as an unsaved copy.* Nhấn **Reload** để tải
version của họ. Chỉnh sửa của bạn nằm trong **Version history** dưới tên **Unsaved copy**, với **Preview unsaved copy** và
**Restore unsaved copy**. Bản unsaved copy chỉ nằm trong tab trình duyệt của bạn; rời trang là mất.

Nếu có người lưu đúng lúc một sheet tab đang được đọc, Egret tự đọc lại. Khi việc đó lặp lại nhiều lần, tab báo *The
workbook changed while it was being read, so this part could not be shown.* Nhấn **Try again**.

![Dưới tên workbook sau xung đột: This workbook changed elsewhere. Your edit is kept as an unsaved copy., với Reload](/img/platform/sheets/sheets-conflict-light.png)

![Bảng Version history với ba version; version hiện tại không khôi phục được](/img/platform/sheets/sheets-history-light.png)

Nếu bạn có `sheet:read` nhưng không có `sheet:write`, hoặc không sửa được workbook này, nó mở ở chế độ **View only**: *you
can read this workbook but not change it.*

## Thùng rác {#trash}

**Move to Trash** (trong danh sách) hoặc **File → Move to trash** (trong workbook) ẩn workbook khỏi danh sách. Workbook trong thùng rác chỉ đọc: lưu,
duplicate hoặc khôi phục một version của nó đều trả về `404`.

Chuyển vào thùng rác, khôi phục và xoá vĩnh viễn được phép với **chủ sở hữu** workbook (người tạo) hoặc bất kỳ ai có
`sheet:manage`. Chủ sở hữu không cần quyền nào khác: người tạo nay chỉ còn `sheet:read` vẫn chuyển vào thùng rác, khôi
phục và xoá được workbook của mình. Trên danh sách, **Move to Trash** chỉ hiện cho chủ sở hữu và người có `sheet:manage`;
trong workbook, **File → Move to trash** bị mờ với người khác. Server từ chối người khác bằng `403`.

Nút **Trash** trên danh sách hiện với người có `sheet:manage`, và với người tạo một workbook đang nằm trong thùng rác.
Người chỉ có `sheet:write` mà chưa chuyển workbook nào vào thùng rác thì không thấy nút, vì nó dẫn tới một trang trống.
Trash liệt kê các workbook trong thùng rác do bạn tạo và những workbook bạn có `sheet:manage` trên đó. Server lọc danh sách
này, nên trang hiện mọi dòng server trả về, mỗi dòng kèm thao tác. `sheet:manage` được
kiểm tra theo từng workbook, nên quyền cấp cho cả workspace hiện mọi workbook trong thùng rác, còn quyền cấp trên một folder
hoặc một workbook chỉ hiện những workbook đó. **Restore** và **Delete permanently** (*This cannot be undone.*) có trên mỗi
dòng được liệt kê. Chỉ workbook đã nằm trong thùng rác mới xoá vĩnh viễn được.

### Chia sẻ và tag khi đối tượng nằm trong thùng rác {#trashed-sharing}

Quy tắc này áp dụng cho workbook và cho mọi loại đối tượng có thùng rác: dataset, chart, dashboard, data app, workflow
và alert. Saved query và folder không có thùng rác.

- Chia sẻ hoặc gắn tag cho một đối tượng trong thùng rác trả **404**, kể cả với admin workspace. Hãy khôi phục đối tượng
  trước.
- Liệt kê share, gỡ share và gỡ tag vẫn chạy với người quản lý được đối tượng (với workbook là `sheet:manage`), nên một
  share tạo trước khi đối tượng vào thùng rác vẫn thu hồi được mà không cần khôi phục.
- Danh sách tag (`GET /api/ws/{workspace}/objects/{kind}/{id}/tags`) trả **404** cho đối tượng trong thùng rác với người
  đọc không quản lý được nó, giống như khi mở chính đối tượng. Người quản lý vẫn thấy tag.
- Người không quản lý được đối tượng nhận cùng một câu trả lời cho đối tượng trong thùng rác và đối tượng bình thường
  (thường là **403**), nên câu trả lời không cho thấy đối tượng đang nằm trong thùng rác.

Bản tiếng Anh của quy tắc nằm ở trang
[Shared objects](/platform/workspace-settings/shared-objects#trashed-objects).

## Độ mới của dữ liệu {#data-freshness}

Khi mở một tab, Egret đọc snapshot Iceberg hiện tại của từng bảng phía sau và **ghim** (pin) tab vào các snapshot đó, nên
mọi window, lần đếm và tóm tắt trong phiên đọc cùng một dữ liệu, kể cả khi bảng đang được ghi. Chip **Data as of** cho biết
lúc tab được mở (theo UTC).

Tab không ghim được sẽ mở ở chế độ **live**: mỗi lần đọc thấy bảng đúng như lúc đó. Đó là trường hợp của nguồn SQL, view,
bảng trên StarRocks hoặc không có catalog, và khi bạn không được đọc `$history` của bảng (xem [Quyền](#permissions)). Chip
vẫn hiện thời điểm mở tab; nó không phân biệt tab live với tab đã ghim ([KI-469](known-issues.md#egret-sheets)).

Để đọc dữ liệu mới hơn, chọn **Data → Refresh** (hoặc nút **Refresh** trên thanh công cụ) trên data tab: nó mở lại tab,
ghim tab vào các snapshot hiện tại, giống như mở lại workbook. API cũng có `POST …/tabs/{tab}/refresh`, ghim lại tab; màn
hình chưa gọi endpoint này trong bản này ([KI-461](known-issues.md#egret-sheets)).

### Điểm refresh {#refresh-point}

Mặc định, workbook đọc dữ liệu mới nhất mỗi lần mở tab (chế độ refresh `on_open`). Ở chế độ `manual` và `scheduled`,
workbook có một **điểm refresh**: mỗi bảng một snapshot, dùng chung cho mọi người mở workbook.

Để chọn chế độ:

1. Mở **Data → Refresh settings…**.
2. Chọn lúc các data tab lấy dữ liệu mới:

   | Lựa chọn | Chế độ trong API | Tác dụng |
   |---|---|---|
   | **Every time a tab opens** (mặc định) | `on_open` | Mỗi tab đọc dữ liệu mới nhất khi mở. Không có điểm refresh |
   | **Manually** | `manual` | Mọi người thấy dữ liệu của điểm refresh cho tới khi một người sửa được workbook bấm **Refresh now** |
   | **On a schedule** | `scheduled` | Điểm refresh dời theo giờ bạn đặt, đọc dưới danh tính owner của workbook. Vẫn dùng được **Refresh now** |

3. Với **On a schedule**, đặt **Repeat** (**Hourly**, **Daily** hoặc **Weekly**), **Day**, **Hour**, **Minute** tương ứng và
   **Time zone**. Tắt **Run this schedule** để tạm dừng mà vẫn giữ giờ đã đặt.
4. Bấm **Save**. **Manually** và **On a schedule** lấy điểm refresh đầu tiên ngay lúc đó. Tab đang mở theo cài đặt mới ở lần
   mở sau.

![Hộp thoại Refresh settings đang chọn On a schedule, lịch hằng ngày lúc 08:00 Asia/Bangkok, thời điểm của dữ liệu, lần chạy tới, lần chạy gần nhất và các nút Refresh now, Close, Save](/img/platform/sheets/sheets-refresh-settings-light.png)

Nút **Refresh now** có trong hộp thoại khi đã lưu **Manually** hoặc **On a schedule**. Nó dời điểm refresh tới dữ liệu
hiện tại cho mọi người, rồi mở lại data tab đang xem (hoặc tab mà pivot hay chart đang xem đọc: một data tab, hoặc sheet
tab chứa vùng ô của chart). Các tab khác hiện dữ liệu mới khi bạn mở chúng lần sau; công thức của sheet tab đang mở cũng
vậy. Nếu có một data tab không đọc được, lần chạy thất bại, điểm refresh giữ nguyên, và hộp thoại nêu tên tab cùng lý
do. Khi một lần refresh khác của workbook đang chạy, hộp thoại báo *A refresh is already running.*

Ai làm được gì:

- Đổi chế độ và **Refresh now** cần quyền sửa workbook. Người chỉ xem vẫn mở được hộp thoại, nhưng chỉ để đọc.
- Chỉ owner của workbook được đặt, đổi hoặc bỏ lịch. Admin workspace có thể
  [tạm dừng một lịch hoặc chặn lịch mới](explore/sheets/settings.md#schedules).
- Lịch chạy khi `automation.enabled` là true (mặc định); lịch hằng ngày và hằng tuần chạy đúng một lần mỗi ngày địa phương kể cả khi đồng hồ đổi giờ, lịch hằng giờ chạy mỗi giờ thực; xem
  [Lịch làm mới theo hẹn](explore/sheets/refresh.md).

API có cùng các cài đặt này: `GET` và `PUT /api/v1/ws/{ws}/sheets/{id}/refresh`, và `POST …/refresh/run` cho
**Refresh now**.

Khi có điểm refresh:

- Data tab, [công thức sheet tab](explore/sheets/formulas.md#data-tabs-in-sheet-tab-formulas) đọc data tab, pivot và chart
  trên data tab, và [card chart từ sheet](explore/dashboards/cards.md#sheet-chart-cards) trên dashboard đều đọc dữ liệu của
  điểm đó.
- **Data as of** trên data tab hiện thời điểm của điểm refresh, và **Data → Refresh** mở lại tab ở đúng điểm đó. Endpoint
  `POST …/tabs/{tab}/refresh` của API đọc dữ liệu mới nhất chỉ cho người gọi và không dời điểm refresh.
- Mỗi người xem vẫn đọc dưới danh tính của mình: điểm refresh quyết định đọc dữ liệu nào, không quyết định ai được đọc.
- Nguồn không ghim được thì đọc live; bảng chưa có trong điểm refresh thì đọc ở snapshot mới nhất.

Bảng Iceberg chỉ giữ snapshot cũ trong một thời gian. Khi engine không còn giữ snapshot của điểm refresh cho một bảng,
data tab và mọi thứ đọc nó dùng dữ liệu **mới nhất**. Một dòng phía trên lưới báo việc này khi bạn mở data tab, hoặc mở
sheet tab có công thức đọc nó: *Data from 08:15, 19 Dec is no longer kept. Showing the latest data.* (`point_expired`
trong API). Trên data tab, **Data as of** khi đó hiện lúc tab được mở thay vì thời điểm của điểm refresh. Cột tính toán
tra cứu giá trị trong một bảng như vậy chỉ đọc dữ liệu mới nhất của riêng bảng đó. Khi engine lỗi vì lý do khác, lần đọc
báo lỗi chứ không hiện dữ liệu khác thay thế.

Dữ liệu mới nhất cũng được dùng khi bảng có cột bị đổi tên hoặc bị xoá sau điểm refresh: *The columns of sales.orders
may have changed since 08:15, 19 Dec. Showing the latest data.* Tab đang mở khi đó tự mở lại. Thêm cột hoặc đổi thứ tự
cột không ảnh hưởng gì.

![Một data tab với dòng Data from 08:15, 19 Dec is no longer kept. Showing the latest data. và Dismiss phía trên lưới, còn thanh trạng thái hiện Data as of 2026-12-24 02:10 UTC](/img/platform/sheets/sheets-open-notice-light.png)

Cùng chỗ này hiện các ghi chú khác mà server gửi khi mở tab:

| Thông báo | Mã trong API | Ý nghĩa |
|---|---|---|
| *Part of this data is newer than the last refresh.* | `point_partial` | Điểm refresh chưa có bảng này, nên bảng được đọc ở snapshot mới nhất |
| *Live data: this source cannot be held at a point in time.* | `live_source` | Nguồn không ghim được, nên được đọc live |
| *2 settings refer to columns that are no longer in sales.orders.* | `stale_refs` | Một sắp xếp, bộ lọc hoặc cài đặt khác nhắc tới cột mà nguồn không còn; cài đặt đó bị bỏ qua |

**Dismiss** ẩn các thông báo cho tới khi tab được mở lại.

API client đọc hoặc export data tab mà không gửi `session` cũng đọc điểm refresh.

Chỉ tab đã ghim mới có **session**: lệnh open trả về một token `session` có chữ ký (và `pinned: true`) mà mọi lần đọc của
tab gửi lại. Tab live (nguồn SQL, view, hoặc bảng không ghim được) nhận `session: null` và `pinned: false`; nó không có gì
để hết hạn và mỗi lần đọc thấy dữ liệu hiện tại.

Session của tab đã ghim có hiệu lực **8 giờ**. Sau đó một lần đọc trả về `410 session_expired`. Lưới tự mở lại tab một lần
và thử lại, nên thường bạn không nhận ra; client API phải mở lại tab (`POST …/tabs/{tab}/open`) và dùng `session` mới.

## Chia sẻ và quyền theo dòng

### Chia sẻ workbook {#share-a-workbook}

1. Mở workbook và bấm **Share** ở góc trên bên phải.
2. Chọn **User** hoặc **Group**, nhập email hoặc tên nhóm, rồi chọn role.
3. Nếu cần, đặt ngày ở **Access expires**. Để trống thì không hết hạn.
4. Bấm **Add**. Thông báo *Access granted* hiện ra, và người hoặc nhóm đó xuất hiện trong danh sách.

![Hộp thoại Share của workbook Revenue: hàng để thêm người dùng hoặc nhóm, và danh sách có finance-analysts là Viewer, carla@example.com là Editor](/img/platform/sheets/sheets-share-dialog-light.png)

| Role | Tác dụng trên workbook này |
|---|---|
| **Viewer** | Đọc workbook. Thành viên đã có `sheet:read`, như ở mọi role mặc định, không được thêm gì |
| **Editor** | Thêm quyền lưu thay đổi, nhưng chỉ qua API. Trên màn hình, thành viên không có `sheet:write` trong workspace (người xem của workspace) vẫn chỉ đọc được workbook ([KI-471](known-issues.md#egret-sheets)). Editor không chia sẻ được workbook: việc đó cần `sheet:manage` |
| **Blocked (No access)** | Không truy cập được, kể cả khi role trong workspace hoặc một share khác cho phép |

Hãy chia sẻ với thành viên của workspace. Share không cho người khác vào: người ngoài workspace mở workbook sẽ thấy
*Forbidden*. Để một thành viên sửa được trên màn hình, hãy cấp cho họ role trong workspace có `sheet:write`, chẳng hạn
`ws_editor`; role đó áp dụng cho mọi workbook họ mở được, không chỉ workbook này.

**People & groups with access** liệt kê các share của riêng workbook; nút thùng rác trên mỗi hàng gỡ share đó. Chọn role khác
trên một hàng để thay role cũ; ngày hết hạn được giữ nguyên. Để đổi ngày hết hạn, hãy thêm lại người hoặc nhóm đó với cùng
role và ngày mới. Nếu workbook nằm trong thư mục, **Inherited from folder**
liệt kê các share của thư mục; không đổi được chúng ở đây.

Nút **Share** chỉ hiện với người có `sheet:manage` trong workspace (mặc định là quản trị workspace). Là người tạo workbook
thì chưa đủ. Tên được gợi ý khi bạn gõ nếu bạn còn có quyền nền tảng `policy:read`; nếu không, hãy nhập đầy đủ email hoặc
tên nhóm.

Mọi share cũng hiện trong [Shared objects](workspace-settings/shared-objects.md). Để chia sẻ bằng script, dùng
`PUT /api/ws/{workspace}/objects/sheet/{id}/grants` (xem [Sharing API](reference/rest-api/shares.md)).

### Mỗi người thấy dữ liệu của riêng mình {#each-person-sees-their-own-data}

Chia sẻ cấp quyền vào **workbook**, không bao giờ vào dữ liệu phía sau. Mỗi người xem đọc dưới danh tính của chính họ:

- Hai người có row filter khác nhau cùng mở một workbook thì mỗi người chỉ thấy dòng của mình, và số dòng cũng như phần tóm
  tắt khác nhau tương ứng.
- Cột bị mask hiện giá trị đã mask trong lưới, phần tóm tắt và khi copy.
- Người không đọc được nguồn thấy *You do not have access to* kèm tên đối tượng và liên kết **Access requests**, không phải
  một lưới trống.

## Quyền {#permissions}

| Quyền | Cho phép | Cấp sẵn cho |
|---|---|---|
| `sheet:read` | Thấy **Sheets**, liệt kê và mở workbook bạn đọc được, đọc dữ liệu, đọc giới hạn | `ws_viewer`, `ws_editor`, `ws_admin` |
| `sheet:write` | Tạo, sửa và duplicate workbook; chuyển vào thùng rác, khôi phục và xoá workbook bạn sở hữu | `ws_editor`, `ws_admin` |
| `sheet:manage` | Chia sẻ workbook; xem workbook trong thùng rác; chuyển vào thùng rác, khôi phục và xoá workbook bạn không sở hữu. Kiểm tra theo từng workbook: quyền cấp trên folder hoặc workbook chỉ áp dụng cho những workbook đó | `ws_admin` |
| `sheet:export` | Cùng quyền đọc workbook, cho phép tải tab hoặc vùng chọn về dạng CSV hoặc Excel (xem [Import và export](explore/sheets/import-export.md)). Không có quyền này thì các mục export bị ẩn và server trả `403 export_forbidden` | `ws_editor`, `ws_admin` |
| `sheet:comment` | Cùng quyền đọc workbook, cho phép viết [comment](explore/sheets/working-together.md#comments) trong workbook đó. Role tự tạo không được thêm quyền này khi nâng cấp | `ws_viewer`, `ws_editor`, `ws_admin` |
| `query:run` | Cần thêm cùng `sheet:write` để thêm tab **SQL** (tạo, lưu) và, cùng `sheet:read`, để mở tab đó | `ws_editor`, `ws_admin` |

Tab **SQL** chạy SQL tuỳ ý, nên tạo workbook có tab SQL, lưu tài liệu có thêm tab SQL và mở tab SQL đều cần `query:run` của
workspace; thiếu quyền này server trả về `403 forbidden`. Editor không có `query:run` vẫn lưu được các thay đổi khác trên
workbook có tab SQL do người khác viết.

Mở workbook còn cần quyền đọc nguồn: đối tượng dataset (`dataset:read`) hoặc saved query (`saved_query:read`), hoặc policy
của engine với một bảng. Nguồn SQL phải là câu lệnh chỉ đọc và chạy dưới danh tính người xem theo policy của engine. Xem
[Permissions](reference/permissions.md).

Để mọi window trong một phiên đọc cùng một dữ liệu, Egret ghim bảng Iceberg vào snapshot hiện tại khi mở tab. Nó đọc
snapshot id từ bảng metadata `$history` của bảng **dưới danh tính của bạn**, như mọi lần đọc khác. Nếu engine từ chối lần
đọc đó, hoặc bảng không có `$history` (view hoặc bảng không phải Iceberg), hoặc lần đọc bị từ chối vì không hợp lệ, tab mở ở
chế độ **live** (không ghim), nên các window sau có thể thấy dữ liệu mới hơn. Mọi lỗi khác của lần đọc đó làm lệnh open thất
bại với một lỗi `5xx` chung. Để có tab được ghim, người xem cần quyền đọc `$history` của bảng ngoài quyền đọc bảng. Mask, row
filter hoặc deny mà Egret biên dịch trên một bảng Trino cũng chặn các bảng metadata của nó với những người bị hạn chế
([KI-341](known-issues.md#resolved)), nên người xem đó luôn đọc live.

Khi engine từ chối một lần đọc theo policy, request trả về `403 source_forbidden` với nguồn nằm trong `object` (thông báo là
*you do not have read access to* nguồn đó), không kèm thông báo của engine. Màn hình báo *You do not have access to* đối
tượng đó, kèm *Access requests lets you ask for it* và liên kết.

## Phím tắt

Các phím này dùng trên data tab. **Help → Keyboard shortcuts** (Ctrl+/, ⌘/ trên macOS) liệt kê phím tắt ngay trong workbook. Sheet tab có thêm phím sửa ô, định dạng, dán và fill; xem
[Sheet tab](explore/sheets/sheet-tabs.md#keyboard-shortcuts).

| Phím | Tác dụng |
|---|---|
| Mũi tên, Tab, Shift+Tab, Enter, Shift+Enter | Di chuyển ô đang chọn |
| Shift+Mũi tên, Shift+click | Mở rộng vùng chọn |
| Ctrl+↓ / Ctrl+↑ (⌘ trên macOS) | Nhảy tới ô có dữ liệu cuối hoặc đầu của cột |
| Ctrl+G (⌘+G) | **Go to row** |
| Ctrl+C (⌘+C) | Copy vùng chọn |
| Nhấp chuột phải vào tiêu đề, Shift+F10, phím context-menu | Mở menu cột (của cột chứa ô đang chọn, khi dùng bàn phím) |
| Ctrl+Z, Ctrl+Y (⌘ trên macOS) | **Undo**, **Redo** |
| Alt+Shift+F, E, V, I, O, D, H (⌃⌥ trên macOS) | Mở menu **File**, **Edit**, **View**, **Insert**, **Format**, **Data** hoặc **Help** |
| F6 / Shift+F6 | Phần kế tiếp / trước đó của màn hình |
| Alt+↓ / Alt+↑ (⌥ trên macOS) | Tab kế tiếp / trước đó |
| ← / → (trên thanh menu), ↓ hoặc Enter, Esc | Chuyển giữa các menu, mở, đóng menu |
| Enter (trong name box) | Nhảy tới ô, vùng hoặc tab đã gõ; Esc quay về lưới |
| Esc | Đóng menu, hộp thoại hoặc side panel; focus quay về chỗ cũ |
| ← / →, Home / End (trên tab) | Tới tab trước hoặc sau, hoặc tab đầu hoặc cuối |
| Enter hoặc Space (trên tab) | Mở tab |
| F2 hoặc nhấp đúp (trên tab) | Đổi tên tab |
| Shift+F10, phím context-menu hoặc chuột phải (trên tab) | Mở menu tab |

## Giới hạn và vấn đề đã biết

- Data tab được xây dựng cho Trino; trên StarRocks, các lần đọc đếm dòng, tóm tắt, điểm biên và window sâu trả về
  `400 unsupported_engine`.
- Data tab chưa sắp xếp trên Trino có thứ tự cố định: các cột có tên kết thúc bằng `id` hoặc `key` trước (tối đa ba cột),
  rồi các cột còn lại từ trái sang phải, giá trị trống ở cuối. Thêm sắp xếp để tự chọn thứ tự. Vì vậy màn hình đầu đọc hết
  cột khoá, hoặc cả bảng khi không có cột nào giống khoá, nên bảng rất lớn mở chậm hơn.
- Các dòng giống nhau ở mọi cột, chỉ khác ở cột `map`, `json` hoặc `array`, có thể đổi chỗ khi cuộn. Khi nguồn không được
  ghim snapshot (view hoặc câu truy vấn), thứ tự giữ nguyên chừng nào dữ liệu không đổi.
- Trên StarRocks, và với nguồn không có cột nào sắp xếp được, 500 dòng đầu không có thứ tự cố định, nên lưới đọc chúng
  trong một request. Client dùng API cũng nên làm vậy (`offset` 0, `limit` 500). Khi đọc theo trang nhỏ hơn, hoặc khi
  `window_max_rows` dưới 500, một dòng có thể xuất hiện hai lần hoặc bị thiếu.
- Data tab chỉ đọc: không sửa, không dán. Công thức nằm trong [cột tính toán](explore/sheets/formulas.md) hoặc trên
  [sheet tab](explore/sheets/sheet-tabs.md), với [giới hạn riêng](explore/sheets/sheet-tabs.md#limits).
- Giới hạn mỗi workbook: tối đa `max_tabs` tab (mặc định 20), 500 cột mỗi tab, tài liệu workbook 1 MiB (lưu bản lớn hơn bị
  từ chối với `413`, hiện là *This workbook is too large to save…*; xem
  [Tự động lưu và phiên bản](#tự-động-lưu-và-phiên-bản)).
- **Data → Refresh** mở lại data tab hiện tại; màn hình chưa có cách mở lại mọi tab cùng lúc và chưa gọi
  `POST …/tabs/{tab}/refresh` ([KI-461](known-issues.md#egret-sheets)).
- Chỉ mục vị trí (chỉ mục biên dùng cho cuộn sâu, sắp xếp và **Go to row**) nằm trong bộ nhớ của tiến trình API server. Nó
  không được lưu: sau khi khởi động lại, hoặc trên một replica API khác, lần đọc sâu đầu tiên của một view dựng lại nó.
  (Thiết kế dự định dùng một bảng Postgres; bản này giữ trong bộ nhớ, tối đa 256 view mỗi tiến trình;
  [KI-470](known-issues.md#egret-sheets).)
- Giao diện chưa có **Open in Sheets** trên saved query; xem
  [Known issues](known-issues.md#egret-sheets).
- Sau khi đổi row filter hoặc mask, việc sắp xếp có thể mất tới **5 phút** mới dùng policy mới khi phân định thứ tự giữa
  các giá trị bằng nhau (Egret cache các cột khoá dùng để sắp xếp).
- Chỉ mục vị trí dùng cho cuộn sâu và **Go to row** được dùng lại tới **10 phút**. Với bảng không được ghim snapshot, nó có
  thể chậm tới 10 phút so với lần refresh nguồn.
- Khi Egret không chuẩn bị được các dòng cho một view, lưới, thanh trạng thái và phím nhảy Ctrl+Mũi tên báo bằng câu dễ
  hiểu thay vì mã lỗi. Cột **Áp dụng cho** nêu các lần đọc của tab có thể trả về mỗi mã: `window`, `summary`, `edge` và
  `count` là `POST …/tabs/{tab}/window`, `/summary`, `/edge` và `/count`. `count` không bao giờ dựng chỉ mục vị trí, nên
  không có `202` và không có lỗi `window_build_*`:

  | Mã trạng thái và mã lỗi | Áp dụng cho | Khi nào | Màn hình báo |
  |---|---|---|---|
  | `202` (không có mã) | window, summary, edge | Chỉ mục vị trí đang dựng; body là `{"building": true, "progress": 0…1}` kèm `Retry-After` | Thanh **Preparing rows…** |
  | `503 window_build_too_large` | window, summary, edge | Engine hết bộ nhớ khi dựng chỉ mục | *This view is too large to sort or scroll deeply. Add a filter or pick fewer columns.* |
  | `503 window_build_unavailable` | window, summary, edge | Lần này không dựng được chỉ mục (thử lại được) | *The rows could not be prepared right now. Try again in a moment.*, kèm nút **Retry** |
  | `503 sheets_not_enabled` | mọi route của Sheets | Workspace tắt module | *Egret Sheets is not turned on for this workspace.* |
  | `400 invalid_input` trên `sort[i].column` | window, summary, edge | Kiểu của cột sắp xếp không có thứ tự: `map`, `json`, `array`, `row`, `interval`, các kiểu geo (`geometry`, `sphericalgeography`), `ipprefix` và các kiểu sketch | *“…” can't be sorted: its type has no order. The sort was undone.* |
  | `400 invalid_input` trên `sort` | window, summary, edge | Nguồn không có cột nào dùng để sắp thứ tự dòng | *This source has no column that can be sorted, so its rows cannot be paged.* |
  | `400 invalid_input` trên `limit` | window | Một window xin nhiều dòng hơn `window_max_rows` | *The rows could not be read: this workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, kèm nút **Retry** |
  | `400 unsupported_engine` | count, summary, edge, window | Lần đọc đếm dòng, tóm tắt, điểm biên hoặc window sâu trên engine không phải Trino | Thông báo của server |
  | `410 session_expired` | window, count, summary, edge (chỉ tab đã ghim) | Session của tab đã quá 8 giờ | Không có gì: lưới mở lại tab và thử lại một lần |
  | `5xx` | mọi lần đọc của tab, và open | Engine làm lỗi truy vấn vì lý do khác, hoặc lần đọc snapshot lúc open lỗi mà không phải do bị từ chối, thiếu `$history` hay dữ liệu vào không hợp lệ (các trường hợp đó mở tab live) | Một lỗi chung. Thông báo của engine không được gửi tới trình duyệt; nó nằm trong log của API server |

  Lưới đọc `window_max_rows` của workspace ([Cài đặt và giới hạn](explore/sheets/settings.md)) trước khi tải dòng và chỉ xin
  window không lớn hơn mức đó, tối đa 500, nên giới hạn dưới 500 vẫn dùng được. Thông báo của dòng `limit` chỉ xuất hiện khi
  giới hạn giảm *sau* lúc lưới đọc nó, hoặc không đọc được, và lần thử thứ hai với window nhỏ hơn cũng bị từ chối.

## Đọc thêm

- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [Danh sách hàm](explore/sheets/functions.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Định dạng có điều kiện và màu xen kẽ](explore/sheets/conditional-formatting.md)
- [Bảng, pivot và chart trên sheet](explore/sheets/connected-tables.md)
- [Import và export](explore/sheets/import-export.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
- [API chỉnh sửa và comment](explore/sheets/collaboration-api.md)
- [Egret Sheets API](reference/rest-api/sheets.md)
- [Permissions](reference/permissions.md)
