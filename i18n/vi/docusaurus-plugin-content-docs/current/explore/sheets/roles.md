---
sidebar_position: 8
---

# Pivot và chart theo vai trò {#pivots-and-charts-by-role}

Pivot, chart và ô dashboard có ý nghĩa gì với từng loại người dùng. Mỗi phần ngắn; các bước đầy đủ ở
[Pivot table](explore/sheets/pivots.md) và [Chart](explore/sheets/charts.md).

## Người dùng nghiệp vụ {#business-user}

- Mở workbook được chia sẻ với bạn. Pivot hoặc chart tab hiện **số của bạn**: tổng theo các dòng bạn được thấy, nên có thể
  khác của đồng nghiệp. Đó là chủ ý.
- Chỉ có quyền đọc thì bạn xem được pivot, còn nhấp đúp để drill không có, vì drill thêm một tab. Workbook ghi **View only**.
- Chart trên dashboard là một ô bình thường. **Open in Sheets** đưa bạn tới workbook nếu bạn được đọc. Nếu không, ô vẫn vẽ, với
  tiêu đề trung tính (*Chart from Sheets*) và không có liên kết.
- Bộ lọc dashboard **không** đổi ô sheet (menu của ô ghi *Not linked to dashboard filters*).

## Data analyst {#data-analyst}

- Dựng pivot bằng **Insert → Pivot table**, thêm chart lên trên bằng **Insert → Chart**, rồi **Save to dashboard** để công bố.
  Dùng cột tính toán trên data tab cho mọi số đo tuỳ chỉnh: pivot không có công thức riêng.
- Kiểm một con số bằng cách nhấp đúp: data tab mới chứa các dòng đằng sau nó.
- Pivot đọc mọi dòng bạn được đọc; dùng vùng **Filters** để thu hẹp. Nó bỏ qua bộ lọc của lưới.
- Lưu ý các [giới hạn đã biết](known-limitations.md#egret-sheets-pivots-and-charts): 10.000 dòng kết quả, nhóm ngày theo UTC,
  dòng lỗi bị bỏ ra.

## Data governance {#data-governance}

- Mọi lần đọc chạy qua engine với tư cách người xem, nên **row filter và mask cột áp dụng theo từng người** cho pivot, chart và
  ô dashboard. Field bị mask hiện nhãn đã mask cùng dòng *masked for you*.
- Tài liệu workbook chỉ lưu **định nghĩa** pivot hoặc chart, không bao giờ lưu kết quả. Kết quả được cache trong bộ nhớ 60
  giây cho từng người xem và không chia sẻ giữa người với người (xem giới hạn về thay đổi policy).
- Ô dashboard đọc với tư cách người đang xem dashboard, không phải tác giả chart. Người có quyền dashboard nhưng không đọc được
  workbook thấy chart vẽ từ các dòng của chính họ, không có tên workbook và liên kết. Chart **vùng** cần quyền đọc workbook:
  với người khác, ô báo họ không có quyền.
- Sự kiện audit: `sheet.open` (cả khi ô dashboard chạy, kèm dashboard), `sheet.dashboard_add`, `sheet.drill`.

## Admin workspace {#workspace-admin}

- Giới hạn workspace `viz_max_rows` (100 đến 10.000, mặc định 10.000) chặn kích thước kết quả pivot hoặc chart. Xem
  [Cài đặt và giới hạn](explore/sheets/settings.md#limits).
- `EGRET_SHEETS__VIZ_CACHE_MB` (mặc định 64) đặt cỡ cache kết quả của server; xem
  [Khoá cấu hình](reference/configuration-keys.md#sheets).
- Pivot và chart cần Trino. Tắt Egret Sheets cho workspace thì pivot, chart và ô của chúng trả `sheets_not_enabled`.
- Các endpoint nằm ở [Egret Sheets API](reference/rest-api/sheets.md) và [Dashboards API](reference/rest-api/dashboards.md).
