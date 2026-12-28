---
sidebar_position: 7
---

# Chart {#charts}

**Chart tab** vẽ một data tab, một pivot hoặc một vùng của sheet tab bằng cùng các loại chart và cùng trình chỉnh sửa như
[chart Explore](explore/charts/index.md). Nó vẫn nối với nguồn: **Reload** vẽ lại với dữ liệu mới. Chart cũng có thể thành
một ô trên [dashboard](explore/dashboards/cards.md#sheet-chart-cards), nơi nó vẫn chạy với tư cách người đang xem.

![Chart cột dựng trên một pivot, trình chỉnh sửa chart trong side panel bên phải](/img/platform/sheets/sheets-s3-chart-pivot-light.png)

Bạn cần `sheet:write` để thêm hoặc sửa chart. Chart trên data tab và pivot cần **Trino**; chart vùng đọc giá trị của sheet và
không cần engine.

## Chèn chart {#insert-a-chart}

Chọn **Insert → Chart** trên thanh menu, hoặc nhấn **Insert chart** trên thanh công cụ. Chart tab mở cùng trình soạn trong
[side panel](explore/sheets/index.md#side-panel); đóng nó bằng **×** để xem chart toàn chiều rộng. Để mở lại, nhấn
**Edit** ở hàng phía trên chart (chỉ hiện khi bạn được sửa workbook), nhấp đúp vào hàng đó, hoặc chọn
**View → Pivot or chart editor**. Chart đọc từ đâu tuỳ bạn đang ở đâu:

| Bạn đang ở | Chart đọc |
|---|---|
| Data tab | Các dòng của tab đó |
| Pivot tab | Pivot: chỉ chọn được field Rows, Columns và giá trị của pivot, và bộ lọc cùng cách nhóm ngày của pivot được áp dụng |
| Sheet tab đang chọn ô | Vùng đã chọn (**Chart (range)**). Không chọn gì thì mục bị mờ |

Ô chọn **Source** ở đầu trình soạn đổi được giữa data tab, pivot và vùng sau đó.

![Chart 1 khi trình soạn đã đóng: biểu đồ cột chiếm cả tab, hàng phía trên có Save to dashboard và Edit](/img/platform/sheets/sheets-chart-result-header-light.png)

## Loại chart {#chart-types}

Bar, row, line, area, scatter, combo, pie, number, trend, progress, gauge, funnel, waterfall, box plot và Sankey. Thư viện
không đưa ra **Table**, **Pivot Table**, **Object detail** hay **Map**: dùng pivot tab cho pivot, và
[Explore](explore/charts/index.md) cho phần còn lại. Chọn loại rồi điền trình chỉnh sửa (X-axis, y-axis, series, cài đặt) như
ở [Trình chỉnh sửa chart](explore/charts/the-chart-editor.md).

Chỉ chọn được field mà nguồn đưa ra. Trên data tab là các cột cùng **Sum of …**, **Count of rows**…; trên pivot là field của
chính pivot.

## Chart vùng {#range-charts}

Chart vùng đọc giá trị từ các ô bạn chọn trên sheet tab, như **bạn** thấy (công thức hiện tổng của riêng bạn). Dòng đầu của
vùng là dòng tiêu đề; tiêu đề trống thành *Column B*. Cột mà mọi giá trị là số (cho phép ô trống) là số, còn lại là chữ. Một
vùng chứa tối đa **10.000 ô**. Ô công thức lỗi bị bỏ ra, kèm cảnh báo đếm số ô đó.

![Chart cột Plan và Actual của một sheet tab, theo tháng](/img/platform/sheets/sheets-s3-chart-range-light.png)

Chart vùng **không nhóm theo ngày**: dùng cột chữ hoặc số cho X-axis, hoặc dựng chart trên data tab nếu cần tháng hay tuần.

Với chart nằm trên sheet, hoặc có sheet riêng, vùng đi theo chỉnh sửa của bạn như công thức:

- Dòng hoặc cột chèn **trước** vùng sẽ dời vùng đi; chèn **bên trong** thì trở thành một phần của vùng. Dòng thêm ngay dưới
  vùng không thuộc vùng.
- Dòng và cột bị xóa rời khỏi vùng. Khi bạn cắt và dán toàn bộ vùng sang chỗ khác, chart đi theo.
- Khi **mọi** ô của vùng bị xóa, hoặc bị ô khác cắt dán đè lên toàn bộ, chart báo *The cells this chart uses were deleted.
  Pick another source.* Thẻ trên dashboard cũng báo như vậy. Hoàn tác sẽ đưa các ô và chart trở lại.
- Thao tác chèn làm vùng vượt quá 10.000 ô bị từ chối, kèm tên chart. Hãy chọn vùng nhỏ hơn cho chart trước.
- Bản sao của một sheet có chart đọc các ô của chính nó.

## Danh mục trống {#empty-categories}

Trên chart dựng từ data tab hoặc pivot, các dòng có giá trị X-axis trống không bị mất. Khi X-axis là field **chữ**, nhóm trống
được vẽ thành một cột riêng có nhãn **(blank)**, cùng chữ mà pivot dùng, và thẻ trên dashboard vẽ y như vậy. Khi X-axis là
field **ngày** hoặc **số**, các dòng có giá trị trống bị bỏ ra, vì giá trị trống không có chỗ trên trục thời gian hay trục
số. Chart trong [Explore](explore/charts/index.md) không đổi.

## Save to dashboard {#save-to-dashboard}

1. Mở chart tab và nhấn **Save to dashboard**.
2. Chọn một dashboard trong danh sách. Danh sách chỉ có dashboard bạn quản lý được. (Bạn cũng cần quyền đọc workbook.)
3. Nhấn **Save**. Hộp thoại có liên kết tới ô mới.

![Hộp thoại Save to dashboard liệt kê các dashboard người dùng quản lý được](/img/platform/sheets/sheets-s3-save-to-dashboard-light.png)

Ô được thêm bên dưới thẻ cuối, rộng 6 cột và cao 4 hàng; di chuyển và đổi cỡ như mọi thẻ. Chỉ **chart tab** lưu được, pivot
thì không. Ô luôn chạy phiên bản **hiện tại** của workbook: sửa chart thì ô theo. **Open in Sheets** trên ô mở workbook ở đúng chart đó. Xem
[Sheet chart card](explore/dashboards/cards.md#sheet-chart-cards) để biết người xem dashboard thấy gì.

Trước khi chuyển workbook vào Trash hoặc xoá chart tab, Egret cho biết chart được dùng trên dashboard nào (*Revenue chart is
on 2 dashboards: Sales and Ops*). Vẫn xoá thì ô báo chart đã bị xoá.

## Chạy và lỗi {#running-and-errors}

Chart chạy và lỗi như pivot: cùng nút **Cancel** sau một giây, giới hạn 60 giây, 10.000 dòng và cùng các thông báo đơn giản
cho field thiếu, nguồn bị xoá hay không có quyền. Xem [Pivot table](explore/sheets/pivots.md#running-warnings-and-errors).

Nếu engine hết bộ nhớ, tab chart hiện *This chart needs more memory than the engine allows. Remove a count distinct or add a filter.* (API trả `422 viz_too_heavy`).

## Đọc thêm {#further-reading}

- [Pivot table](explore/sheets/pivots.md)
- [Sheet chart card trên dashboard](explore/dashboards/cards.md#sheet-chart-cards)
- [Pivot và chart theo vai trò](explore/sheets/roles.md)
- [Giới hạn đã biết](known-limitations.md#egret-sheets-pivots-and-charts)
