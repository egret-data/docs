---
sidebar_position: 9
---

# Cài đặt và giới hạn

Hai thứ điều khiển Egret Sheets trong một workspace: công tắc module **Egret Sheets**, bật hoặc tắt tính năng, và một số
**giới hạn và công tắc** lưu theo từng workspace. Trang này dành cho admin nền tảng và admin workspace.

## Bật hoặc tắt Egret Sheets

Egret Sheets là một module của workspace giống Dashboards hay Data Apps, **mặc định bật**.

1. Vào **Control Plane → Infrastructure → Workspaces** và mở workspace.
2. Ở tab **Features**, bật hoặc tắt **Egret Sheets** rồi nhấn **Save**.

Xem [Workspace details](control-plane/workspaces/workspace-detail.md#features). Qua API đây là khoá `sheets` của
`PUT /api/admin/workspaces/{id}/features` (admin nền tảng):

```bash
curl -X PUT "$BASE/api/admin/workspaces/$WS_ID/features" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"features": {"sheets": false}}'
```

Khi module tắt:

- **Sheets** biến mất khỏi sidebar Explore và các nút **Open in Sheets** bị ẩn.
- Mọi request `/api/v1/ws/{ws}/sheets…`, kể cả phần cài đặt bên dưới, trả về `503` với mã `sheets_not_enabled`
  (người gọi chưa có session vẫn nhận `401`).
- Không có gì bị xoá. Workbook, version và share quay lại như cũ khi bạn bật lại module.

## Giới hạn {#limits}

Giới hạn áp dụng cho mọi workbook trong workspace. Workspace chưa từng đặt giới hạn thì dùng giá trị mặc định. Chỉ đọc và
đổi được giới hạn khi Egret Sheets đang bật cho workspace.

| Khoá | Giới hạn gì | Mặc định | Giá trị cho phép |
|---|---|---|---|
| `max_tabs` | Số tab (data tab và sheet tab cộng lại) một workbook được chứa. Lần lưu có nhiều tab hơn bị từ chối | 20 | 1 – 20 |
| `window_max_rows` | Số dòng một request window được lấy (lưới lấy dòng theo window khi bạn cuộn). `POST …/window` có `limit` lớn hơn bị từ chối với `400`, `details.field` = `limit`. Lưới đọc giá trị này và chia window theo nó (không bao giờ quá 500), nên giá trị nhỏ hơn nghĩa là nhiều request nhỏ hơn, không phải request lỗi | 500 | 1 – 500 |
| `copy_max_cells` | Số ô một lần copy từ lưới được mang theo. API trả về giá trị này, nhưng lưới chưa đọc nó và dùng mức cố định 100.000 ([KI-464](known-issues.md#egret-sheets)) | 100.000 | 1 – 1.000.000 |
| `max_cells` | Số ô có dữ liệu một workbook được chứa, cộng mọi sheet tab. Thay đổi hoặc lần lưu vượt mức bị từ chối với `413 sheet_too_large` | 200.000 | 1 – 200.000 |
| `max_calc_columns` | Số cột tính toán một data tab được chứa. Lần lưu có nhiều hơn bị từ chối với `400`, `details.field` = `tabs[i].calculated`. Tab đã vượt giới hạn vừa hạ vẫn lưu được khi giữ nguyên hoặc bớt cột tính toán (xem [Công thức](explore/sheets/formulas.md#add-a-calculated-column)) | 50 | 1 – 50 |
| `max_sheet_rows` | Số dòng một sheet tab được dùng. Thay đổi ghi vào dòng vượt mức bị từ chối với `400 invalid_op` (*Row … is past this workspace's limit of … rows per sheet tab*). Tab đã có dòng vượt mức vừa hạ vẫn sửa, di chuyển, xoá nội dung và thu nhỏ được, nhưng không thêm được ô mới vượt mức (*This tab is already past this workspace's limit of … rows per sheet tab: existing cells there can be edited or cleared, but no new ones added*) | 100.000 | 1 – 100.000 |
| `paste_from_data` | Có cho dán ô copy từ data tab vào sheet tab không. `allow` ghi giá trị và ghi `sheet.paste` vào audit log; `block` từ chối lần dán với `403 paste_blocked` và không ghi gì. Cài đặt này cũng áp dụng cho việc copy bảng thành ô, trên màn hình và qua API (`403 extract_blocked`, [Copy bảng thành ô](explore/sheets/connected-tables.md#extract)). Xem [Sheet tab → Copy, cắt và dán](explore/sheets/sheet-tabs.md#copy-cut-and-paste) | `allow` | `allow`, `block` |
| `viz_max_rows` | Số dòng tối đa một kết quả pivot hoặc chart được giữ. Vượt mức đó kết quả bị cắt và có cảnh báo ([Pivot table](explore/sheets/pivots.md#running-warnings-and-errors)). Chỉ hạ thấp được mức có sẵn | 10.000 | 100 – 10.000 |
| `export_max_rows` | Số dòng tối đa một lần export được ghi. Vượt mức đó file bị cắt và hộp Downloads báo *Only the first … rows were exported (workspace limit).* File Excel còn dừng ở 1.048.575 dòng. Xem [Import và export](explore/sheets/import-export.md#progress-and-cancel) | 1.000.000 | 1 – 1.000.000 |
| `import_max_mb` | Dung lượng tối đa của một file import, tính bằng MB. Upload lớn hơn bị từ chối với `413 import_too_large` (*This file is … MB; the limit is … MB.*) | 100 | 1 – 100 |

`max_tabs`, `max_cells`, `max_calc_columns` và `max_sheet_rows` chỉ có thể siết chặt giới hạn sẵn có: giá trị lớn nhất được
phép chính là mặc định. Thay đổi có hiệu lực từ request kế tiếp; workbook đang mở không cần tải lại.

**Duplicate** và khôi phục một **version** cũng kiểm tra giới hạn hiện tại, nên không thể lách giới hạn vừa hạ bằng cách
copy workbook hay version cũ. Khi bị từ chối thì không ghi gì: `413 sheet_too_large` cho `max_cells`, hoặc
`400 invalid_input` với `details.field` = `tabs` (`max_tabs`), `tabs[i].calculated` (`max_calc_columns`) hoặc
`tabs[i].content` (*this sheet tab uses row …, past this workspace's limit of … rows per sheet tab*). Bản duplicate là
workbook mới, nên mỗi data tab phải nằm trong `max_calc_columns`. Version khôi phục vượt giới hạn được chấp nhận khi mỗi tab
như vậy có cùng các cột tính toán với version hiện tại, hoặc ít hơn.

Lưu workbook cũng theo cách đó. Khi vượt `max_cells` vừa hạ, lần lưu không thêm ô có dữ liệu (ví dụ đổi tên) vẫn qua; lần
lưu thêm ô có dữ liệu bị từ chối với `413 sheet_too_large`. Sheet tab đã lưu có thể giữ dòng vượt `max_sheet_rows` vừa hạ,
nhưng sheet tab mới copy nội dung của tab khác phải nằm trong giới hạn này, nếu không bị từ chối với `400 invalid_input`,
`details.field` = `tabs[i].content`.

Mọi khoá luôn có mặt và không bao giờ là `null`: một lần đọc trả về tất cả, và lần cập nhật gửi `null` bị từ chối. Các khoá
số là số nguyên (từ 1 trở lên, và từ 100 trở lên với `viz_max_rows`); `paste_from_data` là chuỗi `allow` hoặc `block`. Hai giới hạn khác cố định trong code và không
đổi được: 500 cột mỗi tab và 1 MiB mỗi tài liệu workbook.

`paste_from_data` = `block` là **hướng dẫn, không phải biện pháp bảo mật**. Trình duyệt báo cho server rằng ô đến từ data
tab, nên công tắc này chặn lần dán trong lưới Egret nhưng không chặn người gõ hoặc copy giá trị theo cách khác, hay gọi API
không kèm cờ đó. Ai đọc được data tab vẫn có thể đưa những gì họ thấy vào sheet tab. Để giữ dữ liệu khỏi ai đó, hãy dùng
[quyền truy cập dữ liệu](data-governance/overview.md) và chỉ chia sẻ workbook với người được xem.

Ba giới hạn import, export và lịch được đặt trên [màn hình cài đặt](#settings-screen); các giới hạn còn lại chỉ đặt qua API.

### Giới hạn cố định cho công thức và sheet tab

Các giới hạn sau cố định trong code ở bản này, không phải cài đặt của workspace:

| Giới hạn | Giá trị |
|---|---|
| Độ dài, độ lồng, số thành phần của công thức | 8.192 ký tự, 64 mức, 2.000 thành phần |
| Số cột mỗi sheet tab | 702 (A–ZZ) |
| Số ô một lần thay đổi được chạm tới | 100.000 (`413 sheet_too_large`) |
| Thời gian tính mỗi lần thay đổi | 5 giây, kể cả thời gian chờ server (`503 sheet_eval_timeout`) |
| Copy hoặc dán trong sheet tab | 100.000 ô |

`max_tabs` đếm cả data tab lẫn sheet tab. Xem [Sheet tab → Giới hạn](explore/sheets/sheet-tabs.md#limits).

### Cài đặt server {#server-setting}

Sheet tab giữ một mô hình tính toán cho mỗi người xem trong bộ nhớ của server. `EGRET_SHEETS__MODEL_CACHE_MB` (`[sheets]
model_cache_mb`) giới hạn bộ nhớ đệm đó cho toàn server: mặc định 512 MB, từ 16 tới 65.536. `EGRET_SHEETS__VIZ_CACHE_MB` (`[sheets] viz_cache_mb`) giới hạn cache kết quả pivot và chart (theo từng người xem, 60 giây, không chia sẻ giữa người với người): mặc định 64 MB, từ 1 tới 16.384. Đây là cài đặt triển khai, không
phải cài đặt workspace; xem [Configuration keys](reference/configuration-keys.md#sheets).

`EGRET_SHEETS__MAX_STREAMS` (`[sheets] max_streams`) giới hạn số [stream trực tiếp của workbook](explore/sheets/collaboration-api.md#live-stream)
mà một tiến trình API server phục vụ cùng lúc: mặc định 1.000, từ 0 tới 20.000. `0` là tắt stream.

`window_max_rows` thấp hơn giảm tải mỗi lần cuộn lên engine, đổi lại là nhiều request hơn. Lưới đọc nó khi tab tải những dòng
đầu tiên. Nếu bạn hạ giá trị trong lúc người khác đang mở workbook, lưới của họ nhận một `400` ở request lớn kế tiếp, đọc
lại giới hạn và thử lại với window nhỏ hơn. Chỉ khi cách đó cũng lỗi thì màn hình mới báo *The rows could not be read: this
workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, kèm **Retry**.

### Đọc giới hạn

`GET /api/v1/ws/{ws}/sheets/settings` trả về giới hạn đang hiệu lực. Endpoint cần `sheet:read`, nên mọi người đọc đều xem được.

```json
{"max_tabs": 20, "window_max_rows": 500, "copy_max_cells": 100000, "max_cells": 200000,
 "max_calc_columns": 50, "max_sheet_rows": 100000, "paste_from_data": "allow", "viz_max_rows": 10000,
 "export_max_rows": 1000000, "import_max_mb": 100}
```

### Đổi giới hạn

`PUT /api/v1/ws/{ws}/sheets/settings` cần `workspace:manage_members` (admin workspace). Chỉ gửi các khoá bạn đổi; các khoá
còn lại giữ nguyên giá trị. Phản hồi là toàn bộ giới hạn đang hiệu lực sau khi đổi.

```bash
curl -X PUT "$BASE/api/v1/ws/sales/sheets/settings" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"copy_max_cells": 50000, "paste_from_data": "block"}'
```

Chỉ cần một khoá lạ hoặc một giá trị ngoài khoảng là cả request bị từ chối với `400`, và `details.field` của lỗi nêu tên
khoá, ví dụ *copy_max_cells must be between 1 and 1000000 (got 0)* hoặc *paste_from_data must be one of allow, block*. Mỗi thay đổi được ghi vào audit log dưới tên
`sheet.settings_update` kèm giới hạn trước và sau; request không thay đổi gì thì không ghi sự kiện.

## Màn hình cài đặt {#settings-screen}

Admin workspace có quyền `sheet:manage` đặt giới hạn nhập, xuất, lịch và edit-together trên một màn hình: vào
**Manage → Workspace settings → Egret Sheets**. Mục này chỉ hiện khi module Egret Sheets đang bật cho workspace.
Người không có `sheet:manage` mở trang sẽ chỉ thấy dòng *Only a workspace admin can change the Egret Sheets settings.*

![Workspace settings → Egret Sheets với ba giới hạn và danh sách lịch](/img/platform/sheets/sheets-admin-settings-light.png)

### Import, export và lịch

Đổi giá trị rồi bấm **Save limits**. Nút bị tắt, kèm lý do bên cạnh, khi chưa có gì thay đổi hoặc một giá trị không hợp lệ.

| Trường | Tác dụng | Giá trị cho phép |
|---|---|---|
| **Largest import (MB)** | Tệp `.xlsx`, `.csv` hoặc `.tsv` lớn nhất một người được tải lên workbook. Tệp lớn hơn bị từ chối trước khi đọc | Số nguyên từ 1 đến 100. Chỉ hạ thấp được từ mặc định 100 |
| **Most rows in one export** | Một lần xuất dừng ở số dòng này và báo là đã bị cắt. Bộ lọc dòng và mask vẫn áp dụng cho mọi dòng được ghi | Số nguyên từ 1 đến 1.000.000. Chỉ hạ thấp được từ mặc định 1.000.000 |
| **Refresh schedules** | **Allowed** cho phép owner hẹn lịch làm mới workbook. **Blocked** từ chối lịch mới; lịch đã có vẫn chạy | **Allowed** (mặc định) hoặc **Blocked** |
| **Edit together** | **Off**: mỗi lúc một người sửa workbook. **On**: tối đa 20 người sửa cùng lúc, và mọi thay đổi được gửi ngay khi nhập. Xem [Edit together](explore/sheets/edit-together.md) | **Off** (mặc định) hoặc **On** |

Giá trị có dấu thập phân, dấu trừ hoặc nằm ngoài khoảng sẽ hiện *Enter a whole number from … to …* dưới trường và không
lưu được. Owner vẫn tạm dừng hoặc xóa được lịch của mình khi lịch bị chặn.

Lưu **Edit together** cần `workspace:manage_members`. Server từ chối **On** khi còn giữ tài liệu workbook ở format 1
(`sheets.doc_schema = 1`): trang hiện thông báo của server *invalid input: Editing together needs document schema 2
(sheets.doc_schema)* và giữ lựa chọn của bạn. Giữ **Off** đến khi mọi API server chạy phiên bản biết cài đặt này, rồi đặt
**On**; xem [thứ tự khi nâng cấp](explore/sheets/edit-together.md#upgrade-order).

:::note
Lưu các giới hạn này và **Edit together** cần phần server đi kèm bản Egret Sheets 4. Chúng được phát hành cùng bản đó.
:::

### Schedules

Danh sách **Schedules** liệt kê mọi workbook trong workspace có lịch làm mới: workbook, owner, lịch và múi giờ, lần chạy
tới và kết quả lần chạy gần nhất.

- Bấm **Pause** ở một dòng để dừng lịch đó; dòng chuyển sang **Paused**. Admin chỉ tạm dừng được: lịch giữ nguyên cài đặt,
  owner bật lại từ phần cài đặt làm mới của workbook.
- Lịch tự tạm dừng vì owner mất quyền cũng hiện **Paused**. Danh sách không nói lý do; banner trong workbook có nói: owner
  bị xoá hoặc vô hiệu hoá, bị hạ xuống viewer, hoặc bị cấm trên workbook hay thư mục chứa nó. Khôi phục quyền cho
  owner, rồi owner bật lại lịch; người có quyền ghi trên workbook có thể nhân bản workbook và đặt lịch cho bản sao.
- Khi chưa có lịch nào, danh sách hiện *No schedules yet*.
- Người mở được trang nhưng không đọc được danh sách (server trả `403`) thấy *Only a workspace admin can see the
  schedules.* thay cho danh sách. Các giới hạn phía trên vẫn dùng được.

:::note Lịch chạy ở đâu
Lịch làm mới chạy khi `automation.enabled` là true (mặc định). Thiết lập workflow worker và scheduler không ảnh hưởng tới chúng.
Xem [Lịch làm mới theo hẹn](./refresh.md).
:::

## Sự kiện audit {#audit-events}

Egret Sheets ghi các sự kiện sau vào [audit log](control-plane/audit-log.md), mỗi sự kiện kèm id và version của
workbook: `sheet.create`, `sheet.update`, `sheet.duplicate`, `sheet.trash`, `sheet.restore`, `sheet.delete`,
`sheet.version_restore`, `sheet.open`, `sheet.refresh`, `sheet.paste`, `sheet.extract`, `sheet.extract_update`, `sheet.explode`, `sheet.drill` (drill-through của pivot: số field, không có giá trị) và `sheet.dashboard_add` (chart được lưu vào dashboard), cùng `sheet.settings_update` cho cài đặt và `sheet.refresh_paused` khi lịch tạm dừng vì owner mất quyền (`code`: `owner_no_access`). Không sự
kiện nào mang giá trị ô hay tài liệu:

| Sự kiện | Chi tiết |
|---|---|
| `sheet.update` khi lưu tài liệu | Version |
| `sheet.update` khi sửa ô trên sheet tab | `tab`, `ops` (số thay đổi trong request) và `cells_touched` |
| `sheet.paste` | `tab` (nơi nhận giá trị), `from_data_tab` và `cells` (số ô) |
| `sheet.extract`, `sheet.extract_update`, `sheet.explode` | `tab`, `object` (bảng), `rows`, `columns` và `cells` đã ghi, `skipped` (số cột bỏ qua), `unknown` (số cột được ghi dù Egret không biết có mask hay không) và `linked` |
| `sheet.refresh_paused` | `code`: `owner_no_access` (lịch làm mới tạm dừng vì owner mất quyền ghi) |

[API chỉnh sửa và comment](explore/sheets/collaboration-api.md) còn ghi `sheet.edit_start`, `sheet.edit_take_over`, `sheet.comment_create`, `sheet.comment_update`, `sheet.comment_delete`,
`sheet.comment_resolve` và `sheet.comment_reopen`. Các sự kiện
này mang id và số đếm, không bao giờ có nội dung comment, địa chỉ ô hay người được nhắc tới. Khi chọn khoá dòng của bảng kết nối,
Egret ghi `sheet.row_key` với id của bảng trong workbook và số cột, không bao giờ có tên cột.

Thay đổi share được ghi bởi audit chung của object grant với kind `sheet`.

## Đọc thêm

- [Egret Sheets](explore/sheets/index.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Pivot table](explore/sheets/pivots.md) và [Chart](explore/sheets/charts.md)
- [Workspace details → Features](control-plane/workspaces/workspace-detail.md#features)
- [Egret Sheets API](reference/rest-api/sheets.md)
