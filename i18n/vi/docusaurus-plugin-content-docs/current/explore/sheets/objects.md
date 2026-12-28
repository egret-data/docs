---
sidebar_position: 4.2
---

# Đối tượng trên sheet

**Bảng kết nối** nằm trên một sheet, giữa các ô của bạn, và hiện các dòng trực tiếp của một nguồn: một bảng trong catalog, một
dataset, một saved query hoặc một câu lệnh SQL. Dùng nó khi bạn muốn đặt tiêu đề, ghi chú và công thức quanh dữ liệu, hoặc đặt
nhiều bảng trên một sheet. Các dòng luôn chỉ đọc, và mỗi người mở workbook thấy chúng theo row filter và mask của chính họ.

![Một sheet có tiêu đề Orders to check và một ghi chú ở dòng 1 và 2, bảng kết nối Orders bắt đầu từ A4: dòng đầu có bộ lọc Status is O, nguồn và 7,333 rows, rồi tới các cột Order, Status, Total xếp từ cao xuống thấp, Date và Priority](/img/platform/sheets/sheets-object-table-light.png)

Workbook có từ trước bản này tự có bảng, pivot và chart trên sheet; xem [những gì thay đổi](#turn-on). Quản trị viên có thể tạm giữ
lại bằng [`doc_schema`](reference/configuration-keys.md#sheets).

## Chèn bảng kết nối {#insert}

Bạn cần một workbook bạn sửa được và quyền đọc nguồn. Nguồn SQL cần thêm `query:run`.

1. Chọn ô sẽ là góc trên bên trái của bảng.
2. Vào **Insert → Connected table…**.
3. Chọn nguồn như trong [Tạo workbook](explore/sheets/index.md#tạo-workbook). Sửa **Table name** nếu muốn.
4. Nhấn **Insert**.

![Hộp thoại Insert a connected table với loại nguồn Table, database Warehouse, tpch, tiny, orders và tên bảng orders](/img/platform/sheets/sheets-object-insert-light.png)

Bảng bắt đầu với 15 dòng và mỗi cột của nguồn chiếm một cột của sheet, tối đa 500. Dòng đầu là tên bảng, bộ lọc, nguồn và số dòng;
dòng thứ hai là tiêu đề cột. Cuộn bên trong bảng để tới các dòng khác. **Undo** gỡ bảng ra.

Tên bảng theo [quy tắc tên tab](explore/sheets/sheet-tabs.md) và không trùng với tab hay bảng khác trong workbook. Công
thức dùng tên này: `=SUM(Orders[Total])`.

### Khi không đặt được bảng ở đó

Hộp thoại vẫn mở với những gì bạn đã điền và cho biết lý do. Không có gì được thêm.

![Cùng hộp thoại đó cho bảng customer tại A10, với thông báo That would overlap the table "Orders" (A4:E15). Move the table or pick another place.](/img/platform/sheets/sheets-object-insert-refused-light.png)

| Thông báo | Cần làm gì |
|---|---|
| *That would overlap the table “…”* | Đóng hộp thoại, chọn một ô trống rồi chèn lại. Ô có dữ liệu và ô đã gộp cũng gây vướng |
| *You do not have access to …* | Mở **Access requests** để xin quyền với nguồn |
| *You need permission to run queries to add a SQL table.* | Nhờ quản trị workspace cấp `query:run`, hoặc dùng dataset hay saved query |
| *… is editing this workbook.* | Đợi, hoặc xin quyền sửa. Xem [Làm việc cùng nhau](explore/sheets/working-together.md) |
| *The workbook was changed elsewhere, …* | Bản mới nhất đã được tải. Xem lại sheet rồi nhấn **Insert** lần nữa |
| *The connection was lost before the server answered. …* | Nhấn **Insert** lần nữa. Bảng chỉ được thêm một lần |

## Sắp xếp và lọc {#sort-and-filter}

Nhấp chuột phải vào tiêu đề cột, hoặc nhấn mũi tên trên đó, để mở menu của cột. Bằng bàn phím, nhấn Shift+F10 trên một ô của cột;
nếu bạn có quyền comment, phím này mở menu của dòng, và mục **Column …** trong đó dẫn tới menu của cột.

![Menu của cột Total trong bảng Orders: Sort A tới Z, Sort Z tới A, Filter, Hide column, Freeze up to this column, Rename và Format](/img/platform/sheets/sheets-object-column-menu-light.png)

| Mục | Tác dụng |
|---|---|
| **Sort A → Z**, **Sort Z → A**, **Clear sort** | Sắp xếp mọi dòng của nguồn theo cột này. Mỗi bảng có một cột sắp xếp |
| **Filter…** | Giữ lại các dòng khớp. Mỗi cột một bộ lọc; bộ lọc mới thay bộ lọc cũ |
| **Hide column** | Bỏ cột khỏi bảng |
| **Freeze up to this column** | Giữ các cột tới cột này luôn hiện khi bạn cuộn ngang trong bảng |
| **Rename…** | Đổi tiêu đề cột, không đổi nguồn |
| **Format** | Định dạng số hoặc ngày của cột |

Mỗi bộ lọc là một thẻ nhỏ cạnh tên bảng. Nhấn **×** trên thẻ để bỏ bộ lọc. Khi không đủ chỗ, nút **+2** liệt kê tất cả.

Mỗi thay đổi là một bước undo và áp dụng cho mọi người mở workbook. Nó chỉ tác động tới bảng này, kể cả khi hai bảng đọc cùng một
nguồn. Sau khi sắp xếp hoặc lọc, bảng quay về dòng đầu tiên.

Nếu kiểu dữ liệu của cột không có thứ tự, lần sắp xếp được huỷ, menu cho biết lý do, và **Sort** bị tắt với cột đó.

## Tùy chọn của bảng {#options}

Khung bên **Table options** gom mọi thiết lập của một bảng vào một chỗ. Mở nó từ menu ở cuối dòng tên bảng, hoặc chọn bảng rồi vào
**Data → Table options…**. Khi bạn chọn bảng khác, khung chuyển theo. Nếu chỉ có quyền xem workbook, bạn đọc được khung này nhưng
không sửa được.

![Sheet có bảng Orders đang được chọn và khung Table options bên cạnh: tên Orders với nút Rename, nguồn tpch.tiny.orders với Change source, và danh sách cột](/img/platform/sheets/sheets-object-options-light.png)

| Mục | Bạn làm được gì |
|---|---|
| Tên bảng | Gõ tên mới rồi nhấn **Rename**. Các công thức dùng tên cũ được đổi theo |
| **Source** | **Change source…** đọc một bảng, dataset, saved query hoặc câu SQL khác ngay tại chỗ đó |
| **Columns** | Mở một cột để sắp xếp, ẩn, di chuyển, cố định, đặt nhãn, định dạng hoặc lọc |
| **Filters** | Xem mọi bộ lọc và bỏ chúng |
| **Refresh** | Xem khi nào workbook có dữ liệu mới, và làm mới ngay |

### Đổi nguồn

Bảng giữ nguyên vị trí, kích thước và thiết lập cột. Nếu nguồn mới thiếu một cột mà bảng đang dùng để sắp xếp, lọc, định dạng hay tính
toán, hộp thoại nêu tên cột đó trước. Nhấn **Change anyway** để tiếp tục: phần dùng cột đó ngừng hoạt động cho tới khi bạn sửa.
Cột của saved query và câu SQL chỉ biết được sau khi chạy, nên hộp thoại liệt kê những cột bảng đang dùng.

### Làm mới dữ liệu {#refresh}

Việc làm mới áp dụng cho mọi bảng trong workbook, không chỉ bảng này.

![Mục Refresh: Daily at 08:00 (Asia/Bangkok), lần chạy tiếp theo, thời điểm của dữ liệu, lần chạy gần nhất Succeeded, và hai nút Refresh now, Refresh settings](/img/platform/sheets/sheets-object-refresh-light.png)

- **Refresh now** lấy dữ liệu mới, rồi mở lại các bảng và sheet, nên công thức đọc bảng dùng các dòng mới.
- **Next run** tính theo múi giờ của lịch.
- Nếu một lần chạy thất bại, **Last run** nêu tên từng bảng không đọc được và lý do. Workbook giữ dữ liệu đang có.
- **Refresh settings…** đổi thời điểm lấy dữ liệu mới. Chỉ chủ sở hữu workbook đặt hoặc sửa được lịch.

## Tìm bảng và đọc số liệu của bảng {#find}

Khi một bảng được chọn, ô tên hiện tên bảng và thanh trạng thái nói về bảng đó: số dòng, thời điểm của dữ liệu và, khi bạn chọn các ô
trong một cột, số lượng, tổng, trung bình, nhỏ nhất và lớn nhất. Các con số tính trên mọi dòng bạn chọn, kể cả dòng không hiện trên
màn hình. Chúng cần nguồn Trino.

![Bảng Orders với ba ô của cột Total được chọn; ô tên hiện Orders và thanh trạng thái hiện 15,000 rows, Go to row, Count 3 cùng Sum, Avg, Min và Max](/img/platform/sheets/sheets-object-status-light.png)

- **Tới một bảng:** gõ tên bảng vào ô tên rồi nhấn Enter, không phân biệt chữ hoa chữ thường. Mũi tên cạnh ô tên liệt kê mọi bảng và
  sheet.
- Bảng có tên giống một ô, như `Q1`, thì chọn từ danh sách đó: gõ `Q1` sẽ tới ô Q1.
- **Tới một dòng của bảng:** nhấn Ctrl+G, hoặc **Go to row** trên thanh trạng thái.

## Cho một bảng phủ cả sheet {#fill}

Một bảng có thể chiếm cả sheet và hoạt động như một [data tab](explore/sheets/index.md): lưới đầy màn hình, thanh trạng thái, bảng
**Columns…** và cột tính toán.

1. Mở menu ở cuối dòng tên bảng, hoặc nhấp chuột phải vào dòng đó.
2. Chọn **Fill the sheet**.

![Menu của bảng Orders với Extract to cells, Explode table, Move or resize, Table options, Download as CSV, Download as Excel, Pivot table, Fill the sheet và Delete table](/img/platform/sheets/sheets-object-actions-light.png)

Sheet không được chứa gì khác. Nếu có, thông báo phía trên lưới cho biết vướng gì.

Để quay lại, chọn **Data → Show as a table in the sheet**. Bảng trở về chỗ cũ với số dòng như trước.

![Bảng Orders phủ cả sheet, menu Data đang mở: Refresh, Refresh settings, Columns, Show as a table in the sheet, Table options, và các mục đang tắt](/img/platform/sheets/sheets-object-filled-light.png)

Trên sheet đã bị phủ kín, menu **Insert** có **Connected table on a new sheet…**, vì không còn ô trống.

## Đặt pivot trên sheet {#pivots}

Pivot tổng hợp một bảng kết nối ngay trong các ô của sheet. Công thức đọc được các ô đó, nhưng không ai gõ vào được. Mỗi người thấy
tổng của những dòng họ được đọc.

1. Vào **Insert → Pivot table**, hoặc chọn **Pivot table…** trong menu của bảng.
2. Chọn bảng ở **Table**.
3. Chọn **New sheet**, hoặc **Selected cell** để đặt giữa các ô của bạn.
4. Nhấn **Insert**, rồi thêm trường trong khung **Pivot table**. [Các trường và vùng](explore/sheets/pivots.md) có trang riêng.

![Hộp thoại Insert a pivot table: bảng Orders, và lựa chọn giữa New sheet và Selected cell (G4)](/img/platform/sheets/sheets-object-pivot-insert-light.png)

Nếu ô đã chọn bị vướng, hộp thoại vẫn mở và cho biết vướng gì.

Khung mở ra khi bạn chọn một ô của pivot và đóng lại khi bạn rời đi. Nếu bạn đã đóng bằng **×**, vào **View → Pivot or chart editor**
để mở lại. Các thay đổi liên tiếp được lưu cùng lúc và là một bước undo.

![Một sheet có pivot đơn hàng theo độ ưu tiên với số lượng và tổng tiền, một giá trị đang được chọn, và khung Pivot table với các trường của Orders](/img/platform/sheets/sheets-object-pivot-light.png)

### Định dạng pivot

Chữ đậm, màu, căn lề và định dạng số áp dụng cho một phần của pivot, không phải cho một ô. Chú thích của nút cho biết phần nào, ví dụ
*Applies to all Sum of Total values in this pivot*. Các phần gồm tiêu đề, nhãn dòng, giá trị của một trường, tổng phụ và tổng chung.
Định dạng giữ nguyên khi pivot dài ra hay ngắn lại. Ô của pivot không gộp được và không có đường viền.

### Xem các dòng tạo nên một giá trị

Nhấp đúp vào một giá trị hoặc một tổng, hoặc chọn nó rồi nhấn Enter. Một sheet mới mở ra với các dòng đã dùng để tính. Bạn cần
`sheet:write`, vì việc này thêm một sheet vào workbook.

Nếu có người sửa workbook sau khi pivot được vẽ, sẽ không có gì mở ra và Egret báo cho bạn biết. Sheet được đọc lại; sau đó hãy thử lại.
Khi pivot đang được tính, hãy đợi đến khi có giá trị.

### Xoá bảng hoặc pivot

- **Bảng:** chọn **Delete table…** trong menu của bảng. Hộp thoại nêu tên các pivot và chart đọc bảng đó, và chúng bị xoá cùng.
- **Pivot:** chọn một ô của pivot, rồi nhấn **Delete pivot…** ở cuối khung.

![Câu hỏi Delete Orders? với dòng Also delete Pivot 1? và hai nút Cancel, Delete table and pivot](/img/platform/sheets/sheets-object-delete-light.png)

Một lần **Undo** đưa tất cả trở lại.

## Workbook có từ trước bản này {#turn-on}

Ở các bản trước, mỗi bảng, pivot hoặc chart có một tab riêng. Giờ chúng nằm trên sheet. Bạn không phải tự chuyển gì:

- **Mở** một workbook như vậy sẽ thấy nó ở dạng mới, và chưa lưu gì. Lần **lưu** đầu tiên của một người được sửa sẽ lưu nó ở dạng mới.
  Người chỉ xem không bao giờ làm nó thay đổi.
- Mỗi data tab, pivot tab và chart tab là một sheet chứa bảng, pivot hoặc chart đó. Cài đặt, comment, công thức và lịch refresh được giữ
  nguyên, và dashboard vẫn hiện các chart. Data tab là một [sheet bị bảng phủ kín](#fill) và hoạt động như trước.
- Chart được nâng cấp rộng 640 × 360 pixel, đặt ở ô B2. **Move to own sheet** trong menu của nó cho nó chiếm cả màn hình như cũ.
- Tên mà sheet không dùng được sẽ đổi: *Hours/region* thành *Hours_region*, và nếu có hai tab tên *Orders* thì tab sau là *Orders (2)*.
- **New data tab…** thêm một sheet bị bảng phủ kín. Undo cần hai bước: bảng, rồi tới sheet.
- Xoá một data tab cũng xoá các pivot và chart đọc nó, như trước. Sheet chứa chúng vẫn còn, nhưng trống.
- Thay đổi trên bảng không lưu được sẽ bị huỷ kèm thông báo.

Nếu workbook đang mở trong trình duyệt lúc nâng cấp, bạn cứ làm tiếp. Tải lại trang khi tiện để có màn hình mới. Nếu một lần lưu bị từ
chối đúng lúc đó, Egret báo cho bạn và giữ lại những gì bạn đã gõ để bạn copy hoặc nhập lại.

Dành cho quản trị viên: [Nâng cấp](deploy-operate/upgrade.md#sheets-format-2) (tiếng Anh) nói cách tạm
giữ lại và đường quay về.

## Giới hạn và vấn đề đã biết

- Một bảng hiện tối đa 500 dòng và 500 cột cùng lúc; cuộn bên trong bảng để xem phần còn lại.
- Bảng rộng hơn màn hình có nút menu nằm ngoài mép phải. Hãy nhấp chuột phải vào dòng tên bảng.
- Trên màn hình cỡ điện thoại (hẹp hơn 640 px), dòng tên bảng không có menu; bạn đọc được pivot và mở được các dòng của nó, nhưng
  không chèn hay sửa được.
- Số chưa có định dạng số sẽ bớt chữ số thập phân cho vừa cột: 411522.630333333 có thể hiện là 411522.63. Số có định dạng, ngày, và số có
  phần nguyên không vừa cột sẽ hiện là `###`. Giá trị vẫn nguyên vẹn: thanh công thức và bản copy có đầy đủ. Hãy kéo mép của tiêu đề cột,
  hoặc nhấp đúp vào mép đó để cột vừa với nội dung.
- Pivot có từ trước bản này dùng mã ngắn làm tiêu đề giá trị, như `sum:amount`, cho tới khi bạn sửa nó một lần
  trong khung.

## Đọc thêm

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Công thức và cột tính toán](explore/sheets/formulas.md)
- [API: đối tượng trên sheet](explore/sheets/collaboration-api.md#sheet-objects)
