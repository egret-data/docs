---
sidebar_position: 6
---

# Pivot table {#pivot-tables}

**Pivot tab** tóm tắt một data tab mà không phải rời workbook: kéo field vào **Rows**, **Columns** và **Values**, Egret hiện
tổng, tổng phụ và phần trăm. Con số do query engine tính trên **mọi dòng bạn được đọc**, không chỉ các dòng đã tải vào
lưới, và chạy với tư cách **chính bạn**: hai người mở cùng một workbook thấy tổng của các dòng của riêng mình, với mask cột
của riêng mình.

![Pivot của Amount theo tháng và region, hiển thị theo phần trăm của tổng chung, có dòng Grand totals; trình soạn pivot mở trong side panel bên phải](/img/platform/sheets/sheets-s3-pivot-light.png)

Bạn cần `sheet:write` để thêm hoặc sửa pivot và `sheet:read` để xem. Pivot chạy trên database **Trino**, giống data tab có
[cột tính toán](explore/sheets/formulas.md). Trên engine khác, pivot trả lời *Pivots and charts need a Trino connection.*

## Chèn pivot {#insert-a-pivot}

1. Mở workbook và chọn **data tab** cần tóm tắt.
2. Chọn **Insert → Pivot table** trên thanh menu, hoặc nhấn **Insert pivot table** trên thanh công cụ. Một tab mới,
   *Pivot 1*, mở cạnh data tab, với trình soạn pivot trong [side panel](explore/sheets/index.md#side-panel) bên phải.
3. Thêm field vào các vùng (xem bên dưới). Kết quả vẽ lại sau mỗi thay đổi.

**Insert** (hoặc các nút của nó trên thanh công cụ) là nơi duy nhất thêm pivot hoặc chart. Nút **+** ở đầu dải tab chỉ
thêm sheet tab hoặc data tab.

Bảng pivot chiếm cả tab; trình soạn nằm bên cạnh. Đóng panel (**×**) giữ nguyên pivot. Hàng phía trên kết quả hiện tên
pivot và, khi trình soạn đang đóng, nút **Edit**: nhấn nút đó, hoặc nhấp đúp vào hàng, để mở lại trình soạn.
**View → Pivot or chart editor** cũng làm vậy. Mở một tab pivot sẽ tự mở trình soạn của nó. Không có `sheet:write`
(xem [Vai trò](./roles.md)) thì hàng đó chỉ hiện tên: nút **Edit** bị ẩn và nhấp đúp không làm gì, vì người chỉ xem
không sửa được pivot.

![Pivot 1 khi trình soạn đã đóng: pivot chiếm cả tab, hàng phía trên có tên tab và nút Edit](/img/platform/sheets/sheets-pivot-result-header-light.png)

## Field và các vùng {#fields-and-zones}

Danh sách **Fields** ở đầu trình soạn là các cột của tab nguồn như bạn thấy, gồm cả cột tính toán, kèm biểu tượng kiểu. Ô **Search
fields…** lọc danh sách. Cột bị ẩn ở data tab vẫn có trong danh sách (ẩn chỉ là chuyện hiển thị).

| Vùng | Đặt gì vào | Tối đa |
|---|---|---|
| **Rows** | Field liệt kê dọc bên trái. Field đầu là nhóm ngoài cùng | 4 |
| **Columns** | Field trải ngang phía trên | 3 |
| **Values** | Thứ cần tính trong mỗi ô | 10 |
| **Filters** | Field giới hạn các dòng pivot đọc | 10 |

Kéo field từ danh sách vào vùng, kéo chip để đổi thứ tự (thứ tự là thứ tự lồng nhau), nhấn **×** trên chip để bỏ. Một field
nằm ở Rows hoặc Columns, không cả hai.

![Một field đang được kéo vào vùng Values, vùng này được làm nổi](/img/platform/sheets/sheets-s3-pivot-drag-light.png)

**Bàn phím.** Mỗi field có menu **⋯** với **Add to Rows**, **Add to Columns**, **Add to Values** và **Add to Filters**. Trên
chip, Delete bỏ nó khỏi vùng. Không việc nào bắt buộc dùng chuột.

### Values: hàm tổng hợp {#values-aggregates}

Phép tính phụ thuộc kiểu field:

| Kiểu field | Hàm được đưa ra |
|---|---|
| Số | Sum, Average, Min, Max, Count, Count distinct |
| Chữ, có/không | Count, Count distinct |
| Ngày, timestamp | Count, Count distinct, Min, Max |

**Count of rows** luôn có. Một giá trị đọc như *Sum of Amount* hay *Count of rows*. Mở menu của chip giá trị để đổi hàm.

![Menu giá trị mở trên Sum of Amount, với lựa chọn hàm tổng hợp và Show as](/img/platform/sheets/sheets-s3-pivot-value-menu-open-light.png)

### Show values as {#show-values-as}

Menu đó có thêm **Show … as**. Nó đổi cách đọc con số, không đổi thứ được tính:

| Lựa chọn | Mỗi ô hiện |
|---|---|
| **Value** | Chính con số (mặc định) |
| **% of grand total** | Ô chia cho tổng chung |
| **% of row total** | Ô chia cho tổng của dòng |
| **% of column total** | Ô chia cho tổng của cột |

Phần trăm có một chữ số thập phân. Khi tổng dùng để chia bằng không hoặc trống, ô hiện **—**. Lựa chọn này cũng có trong
[Pivot Table](explore/charts/pivot-table.md#show-values-as) của Explore.

### Nhóm theo ngày {#group-dates}

Field ngày hoặc timestamp trong Rows hay Columns có menu cạnh tên: **Day**, **Week**, **Month** (mặc định), **Quarter**
hoặc **Year**. Nhãn đọc như người ta nói (*January 2026*, *Q1 2026*). Tuần bắt đầu từ thứ Hai, quý bắt đầu vào tháng 1, 4, 7
và 10. Các nhóm được cắt theo **UTC** (xem [giới hạn đã biết](known-limitations.md#egret-sheets-pivots-and-charts)).

### Filters {#filters}

Field trong **Filters** giới hạn các dòng pivot đọc, với cùng toán tử như bộ lọc cột của lưới. Pivot **không** theo bộ lọc
hay sắp xếp của data tab nó đọc: nó luôn bắt đầu từ mọi dòng bạn được đọc rồi áp Filters của riêng nó. Người lọc lưới không
bao giờ làm đổi pivot dùng chung.

## Tổng {#totals}

Nhấn **Totals** phía trên bảng để chọn **Show row totals** và **Show column totals**, và với từ hai field Rows trở lên, một
công tắc **Subtotals for** cho mỗi field Rows trừ field cuối. Một nhóm thu gọn bằng **–** cạnh tiêu đề, mở lại bằng **+**.

![Popover Totals với các công tắc Show row totals, Show column totals và Condense duplicate totals](/img/platform/sheets/sheets-s3-pivot-totals-light.png)

Tổng do database tính (`GROUPING SETS`), không phải cộng những gì đang hiện trên màn hình, nên chính xác, kể cả khi giá trị
là số thập phân.

## Mở các dòng đằng sau một ô (drill-through) {#drill-through}

Nhấp đúp vào một giá trị hoặc một tổng, hoặc focus vào nó và nhấn **Enter**. Egret thêm một **data tab** mới có đúng các dòng
tạo nên ô đó: cùng nguồn, cùng cột tính toán, bộ lọc của pivot cộng một bộ lọc cho mỗi nhóm dòng và cột của ô. Một nhóm ngày
trở thành khoảng (*từ ngày đầu, trước nhóm kế tiếp*). Số dòng của tab mới bằng **Count of rows** của ô. Một ô tổng drill theo
các nhóm nó giữ và bỏ qua các nhóm đã gộp. Nhóm **(blank)** của một cột nguồn drill bằng toán tử lọc `is_null`; nhóm **(blank)**
của một cột tính toán còn gồm cả các dòng mà công thức trả lỗi, nên drill bằng `is_blank` (trống **hoặc** lỗi), một toán tử của API Sheets.

Nếu data tab mà pivot hoặc biểu đồ đọc đã bị xóa, mở pivot hoặc biểu đồ đó trả `400 viz_source_missing` và tab báo như vậy;
chọn nguồn khác hoặc xóa nó.

Drill cần `sheet:write` vì nó thêm một tab. Nó được ghi vào audit log là `sheet.drill` kèm số field, không bao giờ kèm giá trị.

## Đang chạy, cảnh báo và lỗi {#running-warnings-and-errors}

- Pivot chạy quá một giây hiện thời gian đã chạy và nút **Cancel**. Kết quả cũ vẫn ở trên màn hình, mờ đi, cho đến khi kết quả
  mới về. Lần chạy quá **60 giây** dừng với *This pivot took more than 60 seconds. Add a filter or remove a field.*
- **Quá nặng.** Nếu engine cần nhiều bộ nhớ hơn mức cho phép (thường là count distinct trên bảng lớn), lần chạy dừng với *This pivot needs more memory than the engine allows. Remove a count distinct or add a filter.* API trả `422 viz_too_heavy`. Trên tab chart, câu thông báo là *This chart needs more memory than the engine allows. Remove a count distinct or add a filter.*
- Pivot giữ tối đa **10.000 dòng kết quả** (workspace có thể hạ xuống, xem [Cài đặt và giới hạn](explore/sheets/settings.md#limits)).
  Vượt mức đó bảng bị cắt và một thanh báo *This pivot has more than 10,000 rows. Add a filter or remove a field.*
- **Lỗi bị bỏ ra.** Nếu cột tính toán có ô lỗi, pivot bỏ các dòng đó khỏi phép tổng hợp và cho biết bao nhiêu dòng: *12 rows
  of Net have errors and are left out*.
- **Bị mask.** Khi policy mask một field với bạn, pivot nói một lần: *Some values are masked for you.* Dimension bị mask hiện
  nhãn đã mask.
- Field không còn trong nguồn: *This pivot uses Region, which is no longer in Sales. Remove it or pick another field.*
- Sum hoặc average trên field chữ: *Sum works on numbers; Region is text. Use Count or Count distinct.*
- Data tab nguồn đã bị xoá: *The data tab this chart uses was deleted.* Với pivot: *The data tab this pivot uses was
  deleted. Delete this pivot or pick another source.* Câu này cũng hiện trong side panel, chỗ trình soạn lẽ ra nằm.
- Không có quyền với nguồn: panel quen thuộc *You do not have access to …* với liên kết tới [Access requests](workspace-settings/access-requests.md).
- Mỗi người chạy được cùng lúc bốn pivot hoặc chart; cái thứ năm chờ với *Too many pivots are calculating at once. Try again
  in a moment.* Thẻ chart của Sheets trên dashboard dùng nhiều nhất ba trong bốn chỗ: các thẻ còn lại đợi tới lượt, nên
  luôn còn một chỗ cho pivot hoặc chart bạn đang sửa.

> **Chờ lưu.** Pivot hoặc chart chạy trên workbook đã lưu. Khi tab của nó chưa nằm trong workbook đã lưu (autosave
> chậm hoặc lỗi), khung hiện *Waiting for the workbook to save…* thay vì để trống.

## Độ tươi của dữ liệu và Reload {#data-freshness-and-reload}

Pivot dùng **session** của data tab nó đọc, nên lưới, pivot và mọi chart trên nó cùng thấy một ảnh chụp (chip **Data as of**).
**Reload** đọc lại nguồn và vẽ lại pivot cùng các chart phụ thuộc vào nó. Nó chỉ mở lại data tab mà những thứ đó dùng, không
mở mọi tab của workbook.

Xoá một data tab mà pivot hoặc chart đang dùng sẽ hỏi *Also delete Revenue by region and Revenue chart?* và xoá chúng cùng
nhau trong một bước hoàn tác. Nếu chart nằm trên dashboard, hộp thoại nói rõ. Undo, Redo và **Version history** bao cả pivot và chart
như mọi chỉnh sửa khác.

## Điện thoại và màn hình hẹp {#phone-and-narrow-screens}

Ở 768 px trở xuống, side panel là bottom sheet: trình soạn chiếm phần dưới màn hình (tối đa 45% chiều cao) và kết quả vẫn hiện phía trên. Ở 390 px pivot **đọc được**: bạn cuộn kết quả và mở các dòng của một ô. Danh sách field và các vùng được bố trí cho màn hình rộng hơn, nhưng ở độ rộng này không có gì tắt việc sửa: pivot là view only với bạn thường khi bạn không có `sheet:write` (xem [Roles](./roles.md)), hoặc khi server từ chối một lần lưu.

![Pivot ở 768 px: bảng với hàng tiêu đề và dải tab ở trên, trình soạn pivot với Fields và Rows trong bottom sheet bên dưới](/img/platform/sheets/sheets-s3-pivot-768.png)

Ở 390 px, hàng tiêu đề kết quả và vài dòng đầu hiện phía trên sheet; đóng nó bằng **×**, hoặc cuộn, để đọc thêm. Bảng cuộn
ngang trong khung của nó; bản thân trang không cuộn ngang.

![Tab pivot ở 390 px: Pivot 1 và các dòng đầu ở trên, trình soạn pivot trong bottom sheet bên dưới](/img/platform/sheets/sheets-s3-pivot-result-390.png)

Trình soạn chart cũng là bottom sheet như vậy, biểu đồ nằm phía trên, và thẻ trên dashboard vừa với cột hẹp:

![Biểu đồ Sheets ở 390 px: Chart 1 với Save to dashboard và phần trên của các cột ở trên, trình soạn chart trong bottom sheet bên dưới](/img/platform/sheets/sheets-s3-chart-390.png)
![Thẻ biểu đồ Sheets trên dashboard ở 390 px](/img/platform/sheets/sheets-s3-dashboard-tile-390.png)

## Giới hạn {#limits}

Xem [Giới hạn đã biết](known-limitations.md#egret-sheets-pivots-and-charts).

## Đọc thêm {#further-reading}

- [Chart trong Sheets](explore/sheets/charts.md)
- [Pivot Table trong Explore](explore/charts/pivot-table.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
- [Pivot và chart theo vai trò](explore/sheets/roles.md)
