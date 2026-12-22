---
sidebar_position: 6
---

# Dashboard đầu tiên của bạn

Hướng dẫn này đưa bạn từ một database connection tới dashboard với hai chart. Bạn sẽ kết nối tới query engine, chạy truy vấn, lưu nó thành dataset, thêm metric, dựng bar chart và đặt nó lên dashboard. Mất khoảng 15 phút.

Theo nhanh nhất là [demo stack](get-started/run-the-demo-stack.md): sau `just demo-up`, đăng nhập bằng `admin@egret.local` và mọi bước bên dưới chạy đúng như viết, trong workspace **Default**, trên connection Trino đi kèm `trino-demo` với catalog mẫu `tpch`. Các screenshot lấy từ stack đó.

Trên bản cài khác, bạn cần một workspace nơi bạn tạo được nội dung (vai trò `ws_editor` trở lên) và một engine Trino hoặc StarRocks bạn truy cập được. Bảng nào cũng được; các bước sẽ nêu chỗ bạn thay bằng thứ của riêng bạn.

## 1. Kết nối database

Trên demo stack, connection `trino-demo` đã có sẵn: bỏ qua tới [bước 2](#2-run-a-query). Trên bản cài khác, bỏ qua bước này nếu workspace của bạn đã liệt kê connection trong **Manage → Workspace settings → Connections**.

1. Đi tới **Manage → Workspace settings → Connections**.

   ![Workspace settings → Connections: trino-demo, Engine trino, Healthy, Secret Not set, nút OK, Test, Add connection](/img/platform/ops/get-started/engines-page.png)

2. Nhấn **Add connection**.
3. Điền **Name** (ví dụ `analytics-trino`), **Engine** (**Trino** hoặc **StarRocks**), **Host** và **Port**. Với Trino bạn cũng có thể đặt **User**, **HTTP scheme** (`http` hoặc `https`), **Catalog** và **Schema**. **Add connection** vẫn bị vô hiệu hoá, kèm gợi ý *Fill in name, host, port*, cho tới khi ba trường đó được đặt.
4. Để **Run queries as the logged-in user**, **Per-user delegation** và **Governed data** tắt lúc này. Chúng được đề cập trong [Connections](workspace-settings/databases.md).
5. Nếu engine cần mật khẩu, chọn nó ở **Secret**. Lưu secret cần `EGRET_SECRETS__MASTER_KEY` được đặt trên server.
6. Nhấn **Add connection**. Ngay sau khi lưu, Egret kiểm tra connection mới: dòng của nó hiện **OK** và **Healthy**, hoặc lý do kiểm tra thất bại. **Test** trên dòng connection lặp lại kiểm tra bất cứ lúc nào, và **Status** theo kết quả ngay.

![Hộp thoại Add connection](/img/platform/ops/get-started/add-connection.png)

:::warning Lỗi HTTP 406 hoặc 502 khi lưu hoặc kiểm tra
Một Trino trả lời *406 Not Acceptable* cần `http-server.process-forwarded=true`. Xem [Engine 406 and 502 errors](deploy-operate/troubleshooting/engine-406-502.md).
:::

## 2. Chạy truy vấn {#2-run-a-query}

1. Đi tới **Explore → SQL Lab**. Panel bên trái liệt kê catalog của connection; chọn connection ở trên cây nếu bạn có nhiều cái.
2. Nhập một truy vấn vào editor. Truy vấn này nhóm các đơn hàng mẫu TPC-H theo priority:

   ```sql
   SELECT orderpriority,
          count(*) AS orders,
          round(sum(totalprice), 2) AS revenue
   FROM tpch.tiny.orders
   GROUP BY 1
   ORDER BY 3 DESC
   ```

3. Nhấn **Run**. Kết quả hiện dưới **Results**, sắp theo revenue, với thời gian chạy và số dòng trên toolbar.

![SQL Lab với kết quả truy vấn](/img/platform/ops/get-started/sql-lab-run.png)

## 3. Lưu truy vấn thành dataset

Dataset khiến truy vấn dùng lại được: chart được dựng trên dataset, không phải trên truy vấn rời.

1. Nhấn **Save as dataset** trên toolbar.
2. Nhập **Name**, ở đây là `Order priority summary`, và **Description** tuỳ chọn.
3. Nhấn **Create dataset**. Egret mở dataset mới, với ba cột (`orderpriority`, `orders`, `revenue`).

![Hộp thoại Save as dataset](/img/platform/ops/get-started/save-as-dataset.png)

## 4. Thêm metric {#4-add-a-metric}

Bar chart cần một measure cho trục y, và dataset SQL mới không có: editor chart báo *Nothing available for y-axis* cho tới khi bạn thêm một metric.

1. Trên trang dataset mở tab **Metrics** và nhấn **+ Metric**.
2. Nhập **Metric name** `total_revenue`, **Expression** `SUM(revenue)` và **Display name** `Total revenue`.
3. Nhấn **Save**.

![Hộp thoại Add metric](/img/platform/ops/get-started/add-metric.png)

## 5. Dựng chart

1. Trên trang dataset nhấn **Create chart**.
2. Ở **Choose a visualization**, chọn **Bar**. Editor mở ra với dataset của bạn đã được chọn.
3. Trên tab **Data**, đặt **X-axis** thành `orderpriority`, nhấn **add y-axis** và chọn **Total revenue**. Khi **Auto** bật, chart cập nhật trong lúc bạn thao tác.
4. Nhấn **Save**. Nhập **Name** (`Revenue per order priority`) và **Description** tuỳ chọn, rồi nhấn **Save**.

![Editor bar chart](/img/platform/ops/get-started/bar-chart.png)

Tên chart là duy nhất trong một workspace; tên trùng bị từ chối với *conflict: a chart with that name already exists*. Các tab khác (**Display**, **Axes**) được đề cập trong [Charts](explore/charts/index.md).

## 6. Dựng dashboard

1. Đi tới **Explore → Dashboards** và nhấn **+ Dashboard**.
2. Trong **New dashboard**, nhập tên (`My first dashboard`) và **Description** tuỳ chọn, rồi nhấn **Create**. Dashboard trống mở ra.
3. Nhấn **Edit**, rồi dấu **+** trên toolbar (**add chart**). Panel **Add cards** liệt kê chart của workspace; gõ vào **search charts** để thu hẹp.
4. Chọn `Revenue per order priority`, rồi một chart khác (bản demo có **Orders by priority**). Mỗi lần chọn thêm một card.
5. Kéo hoặc thay đổi kích thước card, rồi nhấn **Save**. Bạn có thể đóng panel (**×**) trước để xem dashboard như người xem.

![Editor dashboard với panel Add cards đang mở](/img/platform/ops/get-started/dashboard-add-chart.png)

Dashboard giờ hiển thị cả hai chart:

![Dashboard hoàn chỉnh](/img/platform/ops/get-started/dashboard-done.png)

## Những gì bạn đã dựng

| Đối tượng | Nằm ở đâu | Dùng lại bằng cách |
|---|---|---|
| Connection | **Manage → Workspace settings → Connections** | Chọn nó trong SQL Lab, dataset và endpoint Data API |
| Dataset có metric | **Explore → Datasets** | Dựng thêm chart trên đó |
| Chart | **Explore → Charts** | Thêm vào bất kỳ dashboard nào |
| Dashboard | **Explore → Dashboards** | Chia sẻ nó, lên lịch thành report |

## Tiếp theo

- Thêm filter và tab: [Dashboards](explore/dashboards/index.md)
- Gửi dashboard qua email theo lịch: [Alerts and reports](explore/alerts-and-reports/index.md). Trên demo stack, email đến Mailpit tại `http://localhost:8025`.
- Kiểm soát ai thấy nó: [Shared objects](workspace-settings/shared-objects.md)
